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
  /** Full club name. Used in page titles and search results. Keep "BYU" and "Cybersecurity" in it for SEO. */
  name: "BYU Cybersecurity Student Association",

  /** Short name shown in the header. */
  shortName: "BYU CSA",

  /** One-line mission statement shown at the top of the home page. */
  mission:
    "TODO: One-line mission. Example: We help BYU students of every major learn to protect systems, people and data.",

  /** Default description for search engines and link previews (about 150 characters). */
  description:
    "BYU Cybersecurity Student Association (BYU CSA) is the BYU cybersecurity club. Free workshops, CTF practice and talks, open to every major.",

  /**
   * The public address of the site, with no slash at the end.
   * The GitHub Actions deploy fills this in automatically; this value is used
   * for local builds. Change it if you move to a custom domain.
   */
  url: "https://byu-csa.github.io",

  /** Regular meeting details shown on the Home and Join pages. */
  meeting: {
    day: "TODO: Day (e.g. Thursdays)",
    time: "TODO: Time (e.g. 7:00–8:00 PM)",
    room: "TODO: Room (e.g. TMCB 1170)",
    note: "During fall and winter semesters. Everyone is welcome; no experience needed.",
  },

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

  /** Main contact email. */
  email: "TODO-csa@example.com",

  /** Links used across the site. */
  links: {
    discord: "https://discord.gg/QNtYkyHUKR",
    mailingList: "https://example.com/TODO-mailing-list-signup",
    instagram: "https://www.instagram.com/TODO-handle/",
    github: "https://github.com/BYU-CSA",
    /** The club's official page on BYU's site (Brightspot). */
    byuClubPage: "https://example.com/TODO-byu-club-page",
    /** Optional public calendar. Set to "" to hide the link. */
    calendar:
      "https://outlook.office365.com/owa/calendar/d9d0a06cc39c4e2f9eac7e25a153a9e0@byu.edu/45a4cd717203455aa2ecc08e999b0d9b14049975366267294534/calendar.html",
    /**
     * Where clubs request a security checkup: a form link (Google Form,
     * Qualtrics, Microsoft Form) or a mailto: link.
     */
    checkupRequest:
      "mailto:TODO-csa@example.com?subject=Security%20checkup%20request",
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
      text: "Free 30-minute security checkups that help other student clubs lock down their accounts.",
    },
  ],
};

/** Header navigation. `href` must start and end with "/". */
export const NAV = [
  { label: "Events", href: "/events/" },
  { label: "Blog", href: "/blog/" },
  { label: "Officers", href: "/officers/" },
  { label: "Checkups", href: "/checkups/" },
];
