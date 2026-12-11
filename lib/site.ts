/**
 * Single source of truth for the site's public address and brand.
 *
 * The site is served from the www host (the bare domain redirects to it on
 * Vercel), so every canonical URL, sitemap entry, og:url and structured-data
 * URL must use www as well. If the primary domain is ever changed in
 * Vercel → Project → Settings → Domains, change it here and nowhere else.
 */
export const SITE_URL = "https://www.jobsaiwillreplace.com";
export const SITE_NAME = "Jobs AI Will Replace";
export const CONTACT_EMAIL = "hello@jobsaiwillreplace.com";

/** Build an absolute URL on the site from a path such as "/jobs/nurses". */
export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Who the articles are credited to.
 *
 * To show a named person as the author (recommended for trust), set
 * `person` to their real name and add a short bio on the /about page under
 * the matching anchor. Until then, articles are credited to the editorial
 * team and link to /about.
 */
export const AUTHOR: { person: string | null; teamName: string; url: string } = {
  person: null,
  teamName: "The Jobs AI Will Replace editorial team",
  url: absoluteUrl("/about#editorial-team"),
};

export function authorJsonLd() {
  return AUTHOR.person
    ? { "@type": "Person", name: AUTHOR.person, url: AUTHOR.url }
    : { "@type": "Organization", name: SITE_NAME, url: AUTHOR.url };
}

export function publisherJsonLd() {
  return {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
  };
}

/**
 * The date each fixed page's content last really changed. The sitemap's
 * `lastmod` uses these, so update the date when you edit a page's content
 * (not on every deploy).
 */
export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-11",
  "/survey": "2026-12-11",
  "/jobs": "2026-12-11",
  "/faq": "2026-04-16",
  "/ai-proof-jobs": "2026-12-11",
  "/about": "2026-12-11",
  "/privacy": "2026-12-11",
  "/terms": "2026-12-11",
};

/** Sources for the statistics quoted on the homepage and elsewhere. */
export const RESEARCH = {
  goldman: {
    name: "Goldman Sachs",
    title: "Generative AI could raise global GDP by 7%",
    url: "https://www.goldmansachs.com/insights/articles/generative-ai-could-raise-global-gdp-by-7-percent",
  },
  accenture: {
    name: "Accenture",
    title: "A New Era of Generative AI for Everyone",
    url: "https://www.accenture.com/content/dam/accenture/final/accenture-com/document/Accenture-A-New-Era-of-Generative-AI-for-Everyone.pdf",
  },
  mckinsey: {
    name: "McKinsey Global Institute",
    title: "Generative AI and the future of work in America",
    url: "https://www.mckinsey.com/mgi/our-research/generative-ai-and-the-future-of-work-in-america",
  },
  openai: {
    name: "OpenAI / University of Pennsylvania",
    title: "GPTs are GPTs: An Early Look at the Labor Market Impact Potential of Large Language Models",
    url: "https://arxiv.org/abs/2303.10130",
  },
} as const;

const TITLE_SUFFIX = ` — ${SITE_NAME}`;
const MAX_TITLE_LENGTH = 60;

/**
 * Page title for search results. The layout adds " — Jobs AI Will Replace"
 * to every title; when that would push the title past ~60 characters
 * (where Google cuts it off), the suffix is dropped.
 */
export function seoTitle(title: string): string | { absolute: string } {
  return title.length + TITLE_SUFFIX.length <= MAX_TITLE_LENGTH ? title : { absolute: title };
}

/** Shared Open Graph defaults so every page gets the social image. */
export const OG_IMAGE = {
  url: "/api/og",
  width: 1200,
  height: 630,
  alt: "Jobs AI Will Replace — what jobs will AI replace, and is yours one of them?",
};

export const OG_BASE = {
  siteName: SITE_NAME,
  locale: "en_US",
  type: "website" as const,
  images: [OG_IMAGE],
};
