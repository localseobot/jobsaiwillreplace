import { getAllJobs, type JobPage } from "./jobs";
import { getAllPosts, type BlogPost } from "./blog";

/**
 * Internal linking between job pages and blog posts.
 *
 * Search engines find and rank pages partly by how they are linked from the
 * rest of the site, so every job page links to related jobs and articles,
 * and every article links to related jobs and articles.
 */

/** Jobs in the same field are shown first as "related jobs". */
const JOB_GROUPS: Record<string, string> = {
  nurses: "healthcare",
  doctors: "healthcare",
  pharmacists: "healthcare",
  accountants: "finance",
  "bank-tellers": "finance",
  "financial-analysts": "finance",
  "graphic-designers": "creative",
  photographers: "creative",
  "writers-and-journalists": "creative",
  translators: "creative",
  "data-entry-clerks": "office",
  "customer-service-representatives": "office",
  "hr-managers": "office",
  lawyers: "professional",
  "real-estate-agents": "professional",
  "marketing-managers": "professional",
  "software-developers": "professional",
  teachers: "people",
  electricians: "hands-on",
  "truck-drivers": "hands-on",
};

/** Hand-picked articles that go deeper on each job. */
const JOB_POSTS: Record<string, string[]> = {
  accountants: ["ai-replacing-accountants-finance", "ai-takeover-healthcare-law-finance", "jobs-ai-will-replace-by-2030"],
  "bank-tellers": ["jobs-ai-will-replace-by-2030", "ai-job-displacement-happening-right-now", "ai-replacing-accountants-finance"],
  "customer-service-representatives": ["ai-job-displacement-happening-right-now", "jobs-ai-will-replace-by-2030", "remote-workers-first-replaced-by-ai"],
  "data-entry-clerks": ["jobs-ai-will-replace-by-2030", "chatgpt-made-entry-level-jobs-obsolete", "ai-job-displacement-happening-right-now"],
  doctors: ["healthcare-workers-ai-transformation", "ai-takeover-healthcare-law-finance"],
  electricians: ["blue-collar-jobs-safer-than-white-collar", "ai-proof-career-moves-2026", "side-hustles-ai-cant-touch"],
  "financial-analysts": ["ai-replacing-accountants-finance", "ai-takeover-healthcare-law-finance", "ai-coming-for-white-collar-jobs"],
  "graphic-designers": ["ai-replacing-graphic-designers-creatives", "freelancers-gig-economy-ai-disruption"],
  "hr-managers": ["ai-making-managers-obsolete", "middle-management-most-vulnerable-ai", "ai-job-interview-questions-2026"],
  lawyers: ["ai-replacing-lawyers-legal-industry", "ai-takeover-healthcare-law-finance"],
  "marketing-managers": ["ai-making-managers-obsolete", "ai-wont-replace-you-person-using-ai-will", "ai-coming-for-white-collar-jobs"],
  nurses: ["healthcare-workers-ai-transformation", "ai-takeover-healthcare-law-finance", "careers-that-thrive-because-of-ai"],
  pharmacists: ["healthcare-workers-ai-transformation", "ai-takeover-healthcare-law-finance"],
  photographers: ["ai-replacing-graphic-designers-creatives", "freelancers-gig-economy-ai-disruption", "side-hustles-ai-cant-touch"],
  "real-estate-agents": ["real-estate-agents-ai-disruption", "ai-wont-replace-you-person-using-ai-will"],
  "software-developers": ["ai-replacing-junior-developers", "learn-to-code-no-longer-safe", "chatgpt-made-entry-level-jobs-obsolete", "ai-coming-for-white-collar-jobs"],
  teachers: ["teachers-ai-replacing-education", "ai-wont-replace-you-person-using-ai-will"],
  translators: ["freelancers-gig-economy-ai-disruption", "jobs-ai-will-replace-by-2030", "ai-job-displacement-happening-right-now"],
  "truck-drivers": ["blue-collar-jobs-safer-than-white-collar", "jobs-ai-will-replace-by-2030"],
  "writers-and-journalists": ["freelancers-gig-economy-ai-disruption", "ai-replacing-graphic-designers-creatives", "chatgpt-made-entry-level-jobs-obsolete"],
};

/** Shown on articles that are not about any particular job. */
const DEFAULT_JOBS = ["software-developers", "nurses", "accountants", "customer-service-representatives"];

const STOP_WORDS = new Set([
  "ai", "a", "an", "the", "and", "or", "of", "to", "for", "in", "on", "by", "with",
  "is", "are", "will", "your", "you", "jobs", "job", "career", "careers", "how", "what",
  "why", "that", "it", "be", "can", "from", "at", "as", "this", "its", "it's", "now",
  "replace", "replacing", "replaced", "replacement", "artificial", "intelligence",
  "automation", "future", "work", "worker", "workers", "impact", "just", "every",
]);

function tokens(post: BlogPost): Set<string> {
  const text = `${post.title} ${post.keywords.join(" ")}`.toLowerCase();
  return new Set(
    text
      .split(/[^a-z0-9-]+/)
      .map((w) => w.replace(/s$/, ""))
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
  );
}

function jobsForPost(slug: string): string[] {
  return Object.entries(JOB_POSTS)
    .filter(([, posts]) => posts.includes(slug))
    .map(([job]) => job);
}

/** 4 related jobs: same field first, then the closest risk score. */
export function getRelatedJobs(job: JobPage, count = 4): JobPage[] {
  const group = JOB_GROUPS[job.slug];
  return getAllJobs()
    .filter((j) => j.slug !== job.slug)
    .map((j) => ({
      j,
      score: (JOB_GROUPS[j.slug] === group ? 1000 : 0) - Math.abs(j.riskScore - job.riskScore),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ j }) => j);
}

/** The hand-picked articles for a job page. */
export function getPostsForJob(job: JobPage): BlogPost[] {
  const wanted = JOB_POSTS[job.slug] ?? [];
  const posts = getAllPosts();
  return wanted
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));
}

/** Job pages an article should link to. */
export function getJobsForPost(post: BlogPost, count = 4): JobPage[] {
  const jobs = getAllJobs();
  const slugs = jobsForPost(post.slug);
  const picked = (slugs.length > 0 ? slugs : DEFAULT_JOBS).slice(0, count);
  return picked
    .map((slug) => jobs.find((j) => j.slug === slug))
    .filter((j): j is JobPage => Boolean(j));
}

/** 3 related articles, scored by shared jobs, shared topics and category. */
export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const mine = tokens(post);
  const myJobs = new Set(jobsForPost(post.slug));
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0;
      for (const t of tokens(p)) if (mine.has(t)) score += 1;
      for (const j of jobsForPost(p.slug)) if (myJobs.has(j)) score += 3;
      if (p.category === post.category) score += 0.5;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date))
    .slice(0, count)
    .map(({ p }) => p);
}
