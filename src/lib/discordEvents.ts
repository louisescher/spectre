// Pulls upcoming events from the Events tab of the club's Discord server and
// adds them to the site's events, next to the ones written in src/content/events/.
//
// It runs during `npm run build` (and `npm run dev`) and only when the
// DISCORD_BOT_TOKEN environment variable is set. Without it, the site builds
// normally with just the Markdown events. See "Discord events" in README.md.
//
// If Discord can't be reached, the build prints a warning and carries on
// without the Discord events, so a Discord outage never breaks the site.
import type { Loader, LoaderContext } from "astro/loaders";
import { SITE } from "../config";

const API = "https://discord.com/api/v10";
const TIME_ZONE = "America/Denver";

/** The parts of a Discord scheduled event this file uses. */
export interface DiscordEvent {
  id: string;
  guild_id: string;
  name: string;
  description?: string | null;
  scheduled_start_time: string;
  scheduled_end_time?: string | null;
  /** 1 = scheduled, 2 = happening now, 3 = finished, 4 = canceled */
  status: number;
  /** 1 = stage channel, 2 = voice channel, 3 = somewhere else (has a location) */
  entity_type: number;
  entity_metadata?: { location?: string } | null;
  /** Set when the event repeats (e.g. every week); null for a one-time event. */
  recurrence_rule?: unknown | null;
}

/** Wraps the Markdown events loader so Discord events are added after the files are read. */
export function withDiscordEvents(files: Loader): Loader {
  return {
    name: "events-with-discord",
    load: async (context) => {
      await files.load(context);
      await addDiscordEvents(context);
    },
  };
}

async function addDiscordEvents(context: LoaderContext): Promise<void> {
  const { logger } = context;
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) {
    logger.info("DISCORD_BOT_TOKEN not set, so Discord events were skipped.");
    return;
  }

  let events: DiscordEvent[];
  try {
    const serverId = SITE.discordServerId || (await serverIdFromInvite(SITE.links.discord));
    events = await discordGet<DiscordEvent[]>(`/guilds/${serverId}/scheduled-events`, token);
  } catch (error) {
    logger.warn(`Couldn't load Discord events, so they were skipped: ${(error as Error).message}`);
    return;
  }

  let added = 0;
  let skipped = 0;
  for (const event of events) {
    if (event.status !== 1 && event.status !== 2) continue; // skip finished and canceled
    // Skip repeating events (weekly meetings and the like); the "Weekly meetings"
    // card covers the regular schedule, and they'd crowd out one-time events.
    if (event.recurrence_rule) {
      skipped++;
      continue;
    }
    // One event the site can't use is left out with a warning, instead of
    // stopping the whole build (and with it every update to the site).
    try {
      const entry = toEventEntry(event);
      let id = entry.id;
      // Don't replace a Markdown event that happens to have the same date and title.
      if (context.store.has(id)) id = `${id}-discord`;
      const data = await context.parseData({ id, data: entry.data });
      await context.store.set({
        id,
        data,
        body: entry.body,
        rendered: await context.renderMarkdown(entry.body),
        digest: context.generateDigest({ data, body: entry.body }),
      });
      added++;
    } catch (error) {
      const reason = String((error as Error)?.message ?? error).replace(/\s+/g, " ");
      logger.warn(`Skipped Discord event ${event.id}: ${reason.slice(0, 300)}`);
    }
  }
  logger.info(
    `Added ${added} event${added === 1 ? "" : "s"} from Discord` +
      (skipped ? ` (skipped ${skipped} recurring).` : "."),
  );
}

/** Turns a Discord event into the same fields a Markdown event has. */
export function toEventEntry(event: DiscordEvent) {
  const start = new Date(event.scheduled_start_time);
  const end = event.scheduled_end_time ? new Date(event.scheduled_end_time) : undefined;
  const day = provoDate(start);

  const text = (event.description ?? "").trim();
  const [firstParagraph = "", ...rest] = text.split(/\n\s*\n/);
  const summary = shorten(firstParagraph.replace(/\s+/g, " ").trim(), 200);
  // The page shows the summary at the top, so the body holds the rest
  // (or the whole text if the summary had to be cut short).
  const body = withoutHtml(summary.endsWith("…") ? text : rest.join("\n\n").trim());

  return {
    id: `${day}-${slugify(event.name) || "event"}`,
    body,
    data: {
      title: event.name,
      // Same form as a Markdown date: the Provo calendar day at midnight UTC.
      date: new Date(`${day}T00:00:00Z`),
      time: timeRange(start, end),
      location:
        event.entity_type === 3
          ? event.entity_metadata?.location?.trim() || "TBA"
          : "On Discord (voice channel)",
      description: summary || "Details on Discord.",
      link: `https://discord.com/events/${event.guild_id}/${event.id}`,
    },
  };
}

/** "2027-01-14": the day of `date` in Provo. */
function provoDate(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(date);
}

/** "7:00–8:30 PM", "11:30 AM–1:00 PM" or just "7:00 PM" when there's no end time. */
export function timeRange(start: Date, end?: Date): string {
  const parts = (d: Date) => {
    const p = new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      hour: "numeric",
      minute: "2-digit",
    }).formatToParts(d);
    const get = (type: string) => p.find((x) => x.type === type)?.value ?? "";
    return { clock: `${get("hour")}:${get("minute")}`, period: get("dayPeriod") };
  };
  const s = parts(start);
  if (!end || provoDate(end) !== provoDate(start)) return `${s.clock} ${s.period}`;
  const e = parts(end);
  return s.period === e.period
    ? `${s.clock}–${e.clock} ${e.period}`
    : `${s.clock} ${s.period}–${e.clock} ${e.period}`;
}

/** "Intro to CTF!" → "intro-to-ctf" (same as slugify in utils.ts, which can't be imported here). */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Anyone who can create a Discord event writes its description, so it must never
 * reach the page as HTML. Markdown (**bold**, lists, > quotes, [links](https://…))
 * still works.
 * - A "<" that could start HTML (followed by a letter, "/", "!" or "?") becomes
 *   "&lt;", which still shows as "<", so tags like <script>, <style> or <meta>
 *   appear as plain text. "a < b", "<3" and links written <https://like.this>
 *   are left alone. (Such a "<" inside `code` shows as "&lt;": a small price.)
 * - A "---" or "+++" at the very start is escaped, so Astro doesn't read what
 *   follows as frontmatter: bad YAML there would stop the build.
 */
export function withoutHtml(markdown: string): string {
  return markdown
    .replace(/<(?=[a-z/!?])(?!(?:https?|mailto):[^\s<>]*>)/gi, "&lt;")
    .replace(/^(\s*)(---|\+\+\+)/, "$1\\$2");
}

function shorten(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

/** Finds the server's ID from an invite link like https://discord.gg/abc123. */
async function serverIdFromInvite(invite: string): Promise<string> {
  const code = invite.trim().replace(/\/+$/, "").split("/").pop();
  if (!code) throw new Error("links.discord in src/config.ts isn't an invite link");
  const result = await discordGet<{ guild?: { id: string } }>(`/invites/${code}`);
  if (!result.guild?.id) throw new Error(`invite ${code} didn't name a server`);
  return result.guild.id;
}

async function discordGet<T>(path: string, token?: string): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    headers: token ? { Authorization: `Bot ${token}` } : {},
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const hint =
      response.status === 401
        ? " (the bot token is wrong)"
        : response.status === 403 || response.status === 404
          ? " (is the bot in the server, and is discordServerId right?)"
          : "";
    throw new Error(`Discord answered ${response.status} for ${path}${hint}`);
  }
  return (await response.json()) as T;
}
