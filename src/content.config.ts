// Defines the fields each kind of content file must have.
// If a required field is missing or misspelled, `npm run build` stops and
// tells you which file and which field. Files whose names start with "_"
// (like _TEMPLATE.md) are ignored, so they are safe to copy from.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { withDiscordEvents } from "./lib/discordEvents";

// Friendlier error than the default when a date is written wrong.
const dateField = () => z.coerce.date({ error: "Write the date as YYYY-MM-DD, e.g. 2027-02-04" });

const markdownFiles = (folder: string) =>
  glob({ base: `src/content/${folder}`, pattern: "**/[^_]*.md" });

// Events come from the Markdown files in src/content/events/ plus, when a bot
// token is set, the Events tab of the club's Discord server (src/lib/discordEvents.ts).
const events = defineCollection({
  loader: withDiscordEvents(markdownFiles("events")),
  schema: z.object({
    title: z.string(),
    /** YYYY-MM-DD */
    date: dateField(),
    /** Free text, e.g. "7:00–8:30 PM" */
    time: z.string().optional(),
    location: z.string(),
    description: z.string(),
    /** Optional workshop series name, e.g. "Intro to Security" */
    series: z.string().optional(),
    /** Optional links for the meeting archive */
    slides: z.url().optional(),
    recording: z.url().optional(),
    /** Optional sign-up or competition link */
    link: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: markdownFiles("blog"),
  schema: z.object({
    title: z.string(),
    /** YYYY-MM-DD */
    date: dateField(),
    description: z.string(),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const officers = defineCollection({
  loader: markdownFiles("officers"),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      /** Lower numbers show first (president = 1). */
      order: z.number().default(99),
      major: z.string().optional(),
      email: z.email().optional(),
      linkedin: z.url().optional(),
      github: z.url().optional(),
      /** Path to a photo next to this file, e.g. ./photos/jane.jpg */
      photo: image().optional(),
      photoAlt: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: markdownFiles("pages"),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { events, blog, officers, pages };
