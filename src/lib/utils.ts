import { getCollection, type CollectionEntry } from "astro:content";

/** Club time zone, used to decide which events are "upcoming". */
const TIME_ZONE = "America/Denver";

/** Prefix an internal path with the site's base path (needed if the site lives in a sub-folder). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** True for links that leave the site (http, mailto, etc.). */
export function isExternal(href: string): boolean {
  return /^[a-z]+:/i.test(href);
}

/** "2027-01-14" for a date written as YYYY-MM-DD in a Markdown file. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** "Thursday, January 14, 2027" (or a shorter form). */
export function formatDate(date: Date, style: "long" | "medium" | "short" = "long"): string {
  const options: Record<typeof style, Intl.DateTimeFormatOptions> = {
    long: { weekday: "long", year: "numeric", month: "long", day: "numeric" },
    medium: { weekday: "short", year: "numeric", month: "short", day: "numeric" },
    short: { year: "numeric", month: "short", day: "numeric" },
  };
  // Dates in Markdown have no time of day, so read them as-is (UTC) to avoid shifting a day.
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options[style] }).format(date);
}

/** Today's date in Provo as YYYY-MM-DD, at build time. */
function todayInProvo(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type Event = CollectionEntry<"events">;
export type Post = CollectionEntry<"blog">;

/** Upcoming events (soonest first) and past events (newest first). */
export async function getEvents(): Promise<{ upcoming: Event[]; past: Event[] }> {
  const all = await getCollection("events", ({ data }) => !data.draft);
  const today = todayInProvo();
  const upcoming = all
    .filter((e) => isoDate(e.data.date) >= today)
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
  const past = all
    .filter((e) => isoDate(e.data.date) < today)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return { upcoming, past };
}

/** Published blog posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
