/**
 * ============================================================
 *  SITE SETTINGS: most of what officers need to change is here.
 * ============================================================
 *
 * How to edit:
 *  - Only change the text inside the quotes "like this".
 *  - Keep the commas at the end of each line.
 *  - Anything marked TODO is a placeholder. Search the project for
 *    "TODO" before launch; `npm run build` also lists the TODOs left
 *    in this file.
 *
 * Colors live in src/styles/theme.css.
 * Events, blog posts and officers live in src/content/.
 */

export const SITE = {
  /**
   * Club checkups service. Set to true to show the /checkups/ page and every
   * link to it (header menu, home page section and card, footer).
   * Set to false to hide them all; the page text in
   * src/content/pages/checkups.md is kept either way.
   * When turning it back on, you may also want to mention checkups in the
   * "Does it cost anything?" answer in src/content/pages/faq.md.
   */
  showCheckups: false,

  /** Full club name. Used in page titles and search results. Keep "BYU" and "Cybersecurity" in it for SEO. */
  name: "BYU Cybersecurity Student Association",

  /** Short name shown in the header. */
  shortName: "BYU CSA",

  /** One-line mission statement shown at the top of the home page. */
  mission:
    "Hands-on, multi-disciplinary opportunities for BYU students to build practical skills, make friends, and prepare for careers in cybersecurity.",

  /** Default description for search engines and link previews (about 150 characters). */
  description:
    "BYU Cybersecurity Student Association (BYU CSA) is the BYU cybersecurity club. Free workshops, CTF practice and talks, open to every major.",

  /**
   * The public address of the site, with no slash at the end.
   * The GitHub Actions deploy fills this in automatically; this value is used
   * for local builds. Change it if you move to a custom domain.
   */
  url: "https://byu-csa.github.io",

  /**
   * Regular weekly meetings shown on the Home and Join pages.
   * Add, remove or reorder meetings by copying a { ... } block. Keep the commas.
   */
  meetings: [
    { name: "Emphasis Meetings", day: "Tuesdays", time: "7:00–8:30 PM", room: "CTB 365" },
    { name: "Cyber Kickstart", day: "Fridays", time: "5:00–6:00 PM", room: "CTB 365" },
  ],

  /** Shown under the meetings. Set to "" to hide. */
  meetingNote: "During fall and winter semesters. Everyone is welcome; no experience needed.",

  /**
   * Club logo. Replace /public/logo-placeholder.svg with your logo and update `src`.
   * Do NOT use BYU's logo, wordmark or cougar marks. Check BYU's rules for
   * student organizations before adding any BYU mark.
   */
  logo: {
    src: "/logo-placeholder.svg",
    alt: "BYU CSA logo",
  },

  /** Image shown when a page is shared on Discord, Slack, iMessage etc. 1200×630 PNG in /public. */
  ogImage: "/og-default.png",

  /**
   * Discord server ID, used to show events from the server's Events tab.
   * Leave "" to look it up from links.discord. Only needed if that invite
   * stops working. See "Discord events" in README.md.
   */
  discordServerId: "",

  /** Main contact email. */
  email: "cybersec_assoc@byu.edu",

  /** Links used across the site. */
  links: {
    discord: "https://discord.gg/QNtYkyHUKR",
    instagram: "https://www.instagram.com/byucsa/",
    github: "https://github.com/BYU-CSA",
    /** The club's official page on BYU Clubs, where members sign up. Used on the Join page and in the footer. */
    byuClubPage: "https://clubs.byu.edu/link/club/18295873486205398",
    /** Optional public calendar. Set to "" to hide the link. */
    calendar: "",
    /**
     * Where clubs request a security checkup: a form link (Google Form,
     * Qualtrics, Microsoft Form) or a mailto: link.
     */
    checkupRequest:
      "mailto:cybersec_assoc@byu.edu?subject=Security%20checkup%20request",
  },

  /** "What we do" cards on the home page. Add, remove or reword freely. */
  highlights: [
    {
      title: "Hands-on workshops",
      text: "Beginner-friendly sessions on networking, Linux, web security and more. Bring a laptop if you have one.",
    },
    {
      title: "Capture the Flag (CTF)",
      text: "Practice puzzles together and compete as a team in student CTF competitions.",
    },
    {
      title: "Talks and careers",
      text: "Hear from security professionals and alumni about internships, certifications and jobs.",
    },
    {
      title: "Service to BYU clubs",
      /** Only shown when showCheckups is true. */
      checkups: true,
      text: "Free 30-minute security checkups that help other student clubs lock down their accounts.",
    },
  ],
};

/** Header navigation. `href` must start and end with "/". */
export const NAV = [
  { label: "Events", href: "/events/" },
  { label: "Blog", href: "/blog/" },
  { label: "Officers", href: "/officers/" },
  // Only shown when showCheckups is true.
  { label: "Checkups", href: "/checkups/", checkups: true },
].filter((item) => SITE.showCheckups || !item.checkups);
