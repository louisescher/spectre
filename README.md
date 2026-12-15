# BYU Cybersecurity Student Association website

The website for the BYU Cybersecurity Student Association (BYU CSA), the BYU cybersecurity club.

- **Live site:** https://byu-csa.github.io
- **Built with:** [Astro](https://astro.build) (a static site generator). No server, no database.
- **Hosted on:** GitHub Pages, published automatically by GitHub Actions.
- **Owned by:** the club's GitHub organization ([BYU-CSA](https://github.com/BYU-CSA)), not any one student, so it survives graduations.

You don't need to know how to code to update this site. Events, blog posts and officers are plain
text files. Change a file, save it to the `main` branch, and the live site updates in about a minute.

---

## Contents

1. [Before launch: fill these in](#before-launch-fill-these-in)
2. [Where everything lives](#where-everything-lives)
3. [Two ways to edit](#two-ways-to-edit)
4. [Add an event](#add-an-event)
   - [Events from Discord](#events-from-discord)
5. [Add a blog post](#add-a-blog-post)
6. [Change the officers](#change-the-officers)
7. [Change meeting info, links and page text](#change-meeting-info-links-and-page-text)
8. [Change colors, logo and images](#change-colors-logo-and-images)
9. [How publishing works](#how-publishing-works)
10. [Get found on Google](#get-found-on-google)
11. [Security and privacy](#security-and-privacy)
12. [Hand the site to next year's officers](#hand-the-site-to-next-years-officers)
13. [Keeping the site up to date](#keeping-the-site-up-to-date)
14. [Troubleshooting](#troubleshooting)

---

## Before launch: fill these in

Everything below is a placeholder. Search the project for `TODO` to find them all; `npm run build`
also prints the ones left in `src/config.ts`.

**In `src/config.ts`:**

- [x] `mission`: one-line mission statement
- [x] `meetings`: name, day, time and room of each weekly meeting
- [x] `email`: a club-owned contact address (not a personal one)
- [x] `links.instagram`: Instagram profile link
- [x] `links.byuClubPage`: the club's official BYU Clubs page (also the Join page sign-up)
- [x] `links.checkupRequest`: a form link, or keep the `mailto:` link with the real email
- [ ] Check that `links.discord` is a **non-expiring** invite

**Images (in `public/`):**

- [ ] Club logo: replace `logo-placeholder.svg` (see [logo rules](#logo-and-byu-branding))
- [ ] Browser tab icon: replace `favicon.svg`
- [ ] Link preview image: replace `og-default.png` (1200 × 630 PNG)

**Content:**

- [x] Delete or replace the sample files (their names start with `sample-` or contain `-sample-`)
  in `src/content/events/`, `src/content/blog/` and `src/content/officers/`
- [ ] Answer "How do I become an officer?" in `src/content/pages/faq.md`
- [ ] Optional: change the colors in `src/styles/theme.css`

**GitHub settings:**

- [ ] Settings → Pages → Source: **GitHub Actions** ([details](#first-time-setup))
- [ ] Optional: rename the default branch from `master` to `main` (Settings → General → Default
      branch). The workflow publishes from either ([details](#how-publishing-works))
- [ ] Organization: require two-factor authentication, and have at least two owners ([details](#hand-the-site-to-next-years-officers))

**After launch:**

- [ ] Set up Google Search Console and submit the sitemap ([details](#get-found-on-google))
- [ ] Ask BYU pages to link to the site ([details](#ask-byu-pages-to-link-to-you))

---

## Where everything lives

| To change…                                         | Edit this                                  |
| -------------------------------------------------- | ------------------------------------------ |
| Meeting time/room, links, email, mission, nav menu | `src/config.ts`                            |
| Events                                             | `src/content/events/` (one file per event) |
| Blog posts                                         | `src/content/blog/` (one file per post)    |
| Officers                                           | `src/content/officers/` (one file per officer) |
| Club checkups page text                            | `src/content/pages/checkups.md`            |
| FAQ on the Join page                               | `src/content/pages/faq.md`                 |
| Colors                                             | `src/styles/theme.css`                     |
| Logo, favicon, link preview image                  | `public/`                                  |
| Page layouts (needs some HTML)                     | `src/pages/`, `src/components/`, `src/layouts/` |

Files that end in `.md` are [Markdown](https://www.markdownguide.org/basic-syntax/): plain text where
`## Heading` makes a heading, `**bold**` makes bold, and `- item` makes a list. The part between the
two `---` lines at the top (the "frontmatter") holds fields like the title and date.

---

## Two ways to edit

### A. In your browser (no installs, good for small changes)

1. Open the file on GitHub, e.g. `src/content/events/`.
2. To change a file, click the pencil icon. To add a file, click **Add file → Create new file**.
3. Click **Commit changes**. Commit to `main` to publish, or choose "Create a new branch and start a
   pull request" if you want someone to review first.
4. Watch the **Actions** tab. A green check means the site is live about a minute later.

Tip: press `.` on any GitHub repo page to open a full editor (github.dev) in your browser.

### B. On your computer (good for bigger changes; lets you preview)

One-time setup: install [Node.js](https://nodejs.org) version 22 or newer, and
[Git](https://git-scm.com/downloads) (or [GitHub Desktop](https://desktop.github.com)).

```bash
git clone https://github.com/BYU-CSA/byu-csa.github.io.git
```

```bash
cd byu-csa.github.io
```

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. The page reloads as you save files. Press `Ctrl+C` in the terminal to stop.

Before you push, check that the site builds:

```bash
npm run build
```

Then commit and push to `main` (with GitHub Desktop: **Commit to main**, then **Push origin**).

Optional: Astro asks to collect anonymous usage data on your computer. To turn it off once:

```bash
npx astro telemetry disable
```

---

## Add an event

1. Go to `src/content/events/`.
2. Copy `_TEMPLATE.md` (or any existing event) to a new file. Name it with the date first, then a
   short name with dashes: `2027-02-04-web-security-workshop.md`.
   The name becomes the page address: `/events/2027-02-04-web-security-workshop/`.
3. Fill in the fields:

```markdown
---
title: "Intro to Web Security"
date: 2027-02-04
time: "7:00–8:00 PM"
location: "TMCB 1170"
description: "How websites get hacked, and how to stop it. Bring a laptop if you have one."
series: "Beginner Series"    # optional
slides: "https://..."        # optional, shows on past events
---

Optional longer details for the event's own page.
```

4. Save/commit. Done.

**How upcoming vs. past works:** the site compares each event's `date` with today's date in Provo.
Events today or later appear under **Upcoming** (and the next three on the Home page); older ones move
to **Past events**. The site rebuilds itself every 3 hours so this stays correct even if nobody edits
anything. After the event, add `slides:` or `recording:` links to build a meeting archive.

**Rules that trip people up:**

- Dates are `YYYY-MM-DD` (e.g. `2027-02-04`).
- Put text in "double quotes", especially if it contains a colon (`:`).
- Files whose names start with `_` are ignored. That's how the template stays hidden.
- To hide an event without deleting it, add `draft: true`.

---

## Events from Discord

Events you create in the **Events** tab of the club Discord show up on the site automatically, next to
the Markdown events above. Nothing to copy over: make the event in Discord and the site picks it up
within about 3 hours (or right away if you run the workflow by hand: **Actions → Deploy to GitHub
Pages → Run workflow**).

What the site shows for each Discord event:

- **Title, date and time** (in Provo time). A Discord event with no end time shows just the start.
- **Location:** for a "Somewhere else" event, the location you typed; for a voice or stage channel
  event, "On Discord (voice channel)".
- **Description:** the first paragraph on the event card; the full description on the event's page
  (Discord formatting such as **bold** and lists carries over).
- A **View on Discord** button that opens the event, so people can click "Interested".

Discord only lists events that haven't finished, so a Discord event drops off the site once it's over.
For a meeting archive with slides and recordings, use a Markdown event instead. Canceled events are
hidden.

**Recurring events are hidden too.** Anything set to repeat in Discord (Emphasis Meetings, Cyber
Kickstart, Snack and Study, ...) is left off the site so it doesn't crowd out one-time events; the
"Weekly meetings" card covers the regular schedule (`meetings` in `src/config.ts`). A one-time
special session, made as its own non-repeating event, shows up as normal. Events posted by partner
clubs on the same server (WiCyS, the network engineering club) show up like any other event.

### One-time setup: the Discord bot

Discord only shares a server's events with a bot that's in the server, so the site uses a small
read-only bot. A server admin does this once:

1. Go to <https://discord.com/developers/applications> → **New Application**. Name it e.g.
   "BYU CSA Website".
2. **Bot** tab → **Reset Token** → copy the token. Treat it like a password: never paste it into a
   file in this repo, a chat or a Discord channel.
3. **OAuth2** tab → **OAuth2 URL Generator** → tick **bot** only. Leave every permission unticked.
   Open the generated link and add the bot to the club server. It needs no role, can't post, and
   only sees channels that `@everyone` can see.
4. On GitHub: repo **Settings → Secrets and variables → Actions → New repository secret**.
   Name: `DISCORD_BOT_TOKEN`. Value: the token from step 2.
5. **Actions → Deploy to GitHub Pages → Run workflow**. In the run's "Build the site" step you should
   see `Added N events from Discord.`

The site finds the server through the invite in `links.discord` in `src/config.ts`. If that invite
ever stops working, also set `discordServerId` there (Discord: Settings → Advanced → Developer Mode,
then right-click the server icon → **Copy Server ID**).

**If the token leaks** (pasted somewhere public by mistake): Developer Portal → Bot → **Reset Token**,
then update the GitHub secret. The bot can only read, but reset it anyway.

**To see Discord events while previewing on your computer** (optional), start the preview like this
in PowerShell, with the real token in place of `paste-token-here`:

```powershell
$env:DISCORD_BOT_TOKEN = "paste-token-here"; npm run dev
```

Without the token, the preview just shows the Markdown events. If Discord is down or the token is
wrong, the site still builds and publishes; the build log shows a warning saying why.

---

## Add a blog post

Same idea as events, in `src/content/blog/`:

1. Copy `_TEMPLATE.md` to a new file, e.g. `picoctf-2027-writeup.md` (becomes `/blog/picoctf-2027-writeup/`).
2. Fill in `title`, `date`, `description`, `author` and `tags`.
3. Write the post below the second `---` in Markdown.

````markdown
---
title: "picoCTF 2027: What We Learned"
date: 2027-03-20
description: "Our team's writeups for five beginner challenges."
author: "Jane Doe"
tags: ["ctf", "writeup"]
---

## Challenge 1

Text, **bold**, [links](https://example.com) and code blocks:

```python
print("hello")
```
````

- **Tags** make a page per tag (e.g. `/blog/tags/ctf/`). Use lowercase and reuse existing tags.
- **Images:** put the image next to the post and write `![What the image shows](./my-image.png)`.
  The text in brackets is alt text for screen readers; always describe the image.
- **Links to other pages on this site:** write them like `/events/` (start and end with `/`).
- **Writeups:** don't post flags or solutions for a competition that is still running.

---

## Change the officers

One file per officer in `src/content/officers/`.

1. Copy `_TEMPLATE.md` to e.g. `jane-doe.md` and fill it in:

```markdown
---
name: "Jane Doe"
role: "President"
order: 1                     # lower numbers show first
major: "Information Systems, 2028"
email: "jane@example.com"    # optional; only add what the officer wants public
linkedin: "https://www.linkedin.com/in/janedoe/"   # optional
github: "https://github.com/janedoe"               # optional
photo: "./photos/jane-doe.jpg"                     # optional
---

One or two sentences about Jane.
```

2. **Photo (optional):** put a square photo in `src/content/officers/photos/` and set `photo:`.
   The site shrinks and crops it automatically. Without a photo, the officer's initials show instead.
3. When an officer leaves, delete their file.

Ask each officer before posting their photo, email or other details.

---

## Change meeting info, links and page text

- **Meeting day/time/room, email, social links, mission, home page "What we do" cards:**
  `src/config.ts`. Change only the text inside the quotes and keep the commas.
- **Header menu:** `NAV` at the bottom of `src/config.ts`.
- **Club checkups page:** `src/content/pages/checkups.md`. The "Request a checkup" buttons use
  `links.checkupRequest` in `src/config.ts`. The page and every link to it are hidden while
  `showCheckups` at the top of `src/config.ts` is `false`; set it to `true` to bring them back.
- **FAQ on the Join page:** `src/content/pages/faq.md`. Each question starts with `### `.

---

## Change colors, logo and images

### Colors

All colors are CSS variables in `src/styles/theme.css`, set once for light mode and once for dark
mode (the site follows each visitor's device setting). Change the hex codes, e.g.
`--color-primary: #3445c9;`. Keep text readable: check each text/background pair with the
[WebAIM contrast checker](https://webaim.org/resources/contrastchecker/) and aim for 4.5:1 or better.

### Logo and BYU branding

The logo in the header is a placeholder (`public/logo-placeholder.svg`). To use the club's logo:

1. Add the file to `public/`, e.g. `public/logo.svg` (SVG or PNG, square works best).
2. In `src/config.ts`, set `logo.src` to `"/logo.svg"`.
3. Replace `public/favicon.svg` (the browser tab icon) with a square version.

**Do not use BYU's logo, wordmark, cougar or other official marks** (including in the club logo)
unless BYU's rules for student organizations allow it. Check with BYU Student Life / the club
advisor before adding any BYU mark. Plain text like "BYU Cybersecurity Student Association" is fine.

### Link preview image

`public/og-default.png` is the image Discord, iMessage, Slack, LinkedIn etc. show when someone shares
a link. Replace it with your own 1200 × 630 PNG (Canva and Figma have templates), keeping the same name.

---

## How publishing works

1. You push a change to `main`.
2. GitHub Actions (`.github/workflows/deploy.yml`) installs Astro, builds the site into plain HTML and
   CSS, and publishes it with the official `actions/deploy-pages` action.
3. About a minute later the live site updates. Progress shows on the repo's **Actions** tab.

It also runs every 3 hours (to pick up Discord events and move past events) and on every pull request (to check the build, without
publishing). You can run it by hand: **Actions → Deploy to GitHub Pages → Run workflow**.

> This repo's default branch is currently `master`. The workflow publishes from either `main` or
> `master`, so it works either way. To rename it: Settings → General → Default branch.

### First-time setup

1. The repository must belong to the club's GitHub organization (it does: `BYU-CSA`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push to `main` (or run the workflow by hand). The address appears on the Settings → Pages screen.

A repo named `<org>.github.io` is served at `https://<org>.github.io/`. Any other repo name is served
at `https://<org>.github.io/<repo-name>/`; the workflow handles that automatically.

### Custom domain (optional)

If the club gets a domain (e.g. `byucsa.org`): add it under Settings → Pages → Custom domain, follow
GitHub's DNS instructions, tick **Enforce HTTPS**, and change `url` in `src/config.ts` to match.
Someone has to renew the domain every year, so put it on the officer handoff list.

---

## Get found on Google

The site already does the technical work: every page has a title and description using the words
people search ("BYU Cybersecurity Student Association", "BYU cybersecurity club"), link-preview tags
(Open Graph and Twitter cards), a `sitemap.xml` and a `robots.txt`, and structured data that tells
Google it's a club with events.

### Set up Google Search Console

Do this once, signed in with a **club** Google account, not a personal one.

1. Go to [Google Search Console](https://search.google.com/search-console) → **Add property**.
2. Choose **URL prefix** and enter the site address, e.g. `https://byu-csa.github.io/`.
3. Pick the **HTML file** verification method and download the file Google gives you
   (named like `google1234abcd.html`).
4. Put that file in the `public/` folder and push. Wait for the deploy, then click **Verify**.
   Leave the file there; removing it un-verifies the site.
5. In Search Console, open **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
6. Optional: do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (it can import
   from Search Console). Bing also feeds DuckDuckGo.

Google can take a few days to a few weeks to list the site. Use **URL Inspection → Request indexing**
on the home page to speed it up.

### Ask BYU pages to link to you

Links from trusted sites (especially `byu.edu` pages) are the biggest boost to search ranking. Ask:

- The club's official **BYU club page (Brightspot)**: add the website link to the club profile.
- The **cybersecurity program** and related departments (IT & Cybersecurity, Information Systems,
  Computer Science): ask for a link on their student clubs or resources page.
- **Professors** who teach security courses: a link on their course page or syllabus.
- Department newsletters, career center pages and the BYU clubs directory.
- Your own Discord, Instagram bio and LinkedIn page.

A short message works:

> Hi! I'm the [role] of the BYU Cybersecurity Student Association. We have a new website with our
> meeting times, events and a free security checkup service for BYU clubs: https://byu-csa.github.io.
> Would you be willing to add a link to it on [page]? Thank you!

---

## Security and privacy

This is a security club's site, so it is built to have almost nothing to attack:

- **No JavaScript** is sent to visitors. Light/dark mode, the menu and the FAQ all work with HTML and CSS only.
- **No trackers, analytics, cookies, web fonts or third-party files.** Icons are built in.
- **Content Security Policy:** every page tells the browser to block all scripts and to load files
  (other than images) only from this site. It's in `src/layouts/BaseLayout.astro`.
- **One dependency:** Astro. Fewer packages means fewer supply-chain risks.
- **Static files only:** there's no server, login or database to break into.

### Adding a script or embed

Don't, unless the club agrees it's worth it. If you must (e.g. a YouTube embed or analytics), the
Content Security Policy will block it until you allow it: edit the `csp` list in
`src/layouts/BaseLayout.astro` (e.g. add `frame-src https://www.youtube-nocookie.com` for YouTube
embeds). Prefer privacy-friendly options, and mention the change in the pull request so others can review it.

---

## Hand the site to next year's officers

The site belongs to the **BYU-CSA GitHub organization**, so nothing has to move when officers change.
Only who has access changes. Each year:

- [ ] New officers create GitHub accounts (with two-factor authentication on).
- [ ] An outgoing owner invites them: **github.com/BYU-CSA → People → Invite member**. Make at least
      **two** current officers organization **Owners** so the club is never locked out.
- [ ] Remove graduating officers, or change them from Owner to Member.
- [ ] Organization Settings → Authentication security → **Require two-factor authentication**.
- [ ] Update `src/content/officers/`: delete old officer files, add new ones.
- [ ] Update `src/config.ts`: meeting time/room, emails, and any links that changed.
- [ ] Hand over the club Google account used for Search Console (and the domain, if you have one).
- [ ] Walk the new webmaster through this README and make one practice edit together.

Tip: this is the same advice the club gives in its checkups. See the handoff checklist on the
[Club checkups page](https://byu-csa.github.io/checkups/).

---

## Keeping the site up to date

**Dependabot** (`.github/dependabot.yml`) opens a pull request once a month when Astro or a GitHub
Action has an update. To also get security fixes right away, turn on Settings → Code security →
**Dependabot security updates**. If a pull request shows a green check (the build passed), merge it.
If it's red, leave it for someone comfortable with code, or close it.

A new **major** Astro version (e.g. 7 → 8) can need small code changes. If that pull request fails,
follow Astro's upgrade guide at https://docs.astro.build when someone has time; the site keeps working meanwhile.

---

## Troubleshooting

**The site didn't update.** Open the **Actions** tab. A yellow dot means it's still running; wait a
minute and refresh the site (Ctrl+Shift+R / Cmd+Shift+R).

**The build failed (red X).** Click the failed run, then the red step, and read the error. It usually
names the file and the problem:

- `Write the date as YYYY-MM-DD`: fix the `date:` line, e.g. `date: 2027-02-04`.
- `title: Required` (or another field): a required field is missing or misspelled.
- `Invalid URL`: links must start with `https://`.
- YAML errors: usually a missing quote, or a colon inside text without quotes around it.

Fix the file and push again. The live site keeps the last good version until a build succeeds.

**An event is in the wrong section.** Check its `date`. Past/upcoming is decided when the site is
built: it rebuilds every 3 hours, or run the workflow by hand.

**"Branch is not allowed to deploy to github-pages due to environment protection rules."** Settings →
Environments → **github-pages** → Deployment branches: add the branch you publish from (`main` or `master`).
This often happens right after renaming the default branch.

**The scheduled rebuild stopped.** GitHub pauses scheduled workflows after 60 days with no commits
(e.g. over the summer). Re-enable it on the Actions tab, or just push any change.

---

## Project structure

```text
.github/workflows/deploy.yml   Build and publish to GitHub Pages
.github/dependabot.yml         Monthly update pull requests
integrations/                  Build helpers: sitemap.xml, TODO warnings (no need to edit)
public/                        Files served as-is: logo, favicon, link preview image
src/config.ts                  Site settings (start here)
src/content/                   Events, blog posts, officers, page text (Markdown)
src/content.config.ts          The fields each content file must have
src/styles/theme.css           Colors
src/styles/global.css          Layout and typography
src/layouts/BaseLayout.astro   Shared page wrapper: SEO tags, header, footer, security policy
src/components/                Header, footer, cards, icons
src/pages/                     One file per page; folder names become web addresses
astro.config.mjs               Astro settings
```

Icons: brand icons from [Simple Icons](https://simpleicons.org) (CC0), others from
[Lucide](https://lucide.dev) (ISC license).
