import Link from "next/link";
import type { JobPage } from "@/lib/jobs";
import type { BlogPost } from "@/lib/blog";

function riskColor(score: number) {
  if (score < 30) return "text-emerald-600 bg-emerald-50 border-emerald-200";
  if (score <= 60) return "text-amber-600 bg-amber-50 border-amber-200";
  return "text-brand-red bg-red-50 border-red-200";
}

export function RelatedJobs({ jobs, heading }: { jobs: JobPage[]; heading: string }) {
  if (jobs.length === 0) return null;
  return (
    <section className="mb-10" aria-labelledby="related-jobs">
      <h2 id="related-jobs" className="text-xl font-bold text-brand-black tracking-tight mb-4">
        {heading}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {jobs.map((job) => (
          <li key={job.slug}>
            <Link
              href={`/jobs/${job.slug}`}
              className="flex items-center justify-between gap-3 p-4 rounded-lg border border-brand-border bg-white hover:border-brand-red/30 transition-colors group"
            >
              <span className="text-sm font-semibold text-brand-black group-hover:text-brand-red transition-colors">
                {job.title}
              </span>
              <span
                className={`shrink-0 px-2 py-0.5 rounded-full border text-xs font-semibold ${riskColor(job.riskScore)}`}
                style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
              >
                {job.riskScore}%
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <Link href="/jobs" className="text-brand-red hover:underline">
          See all jobs AI will replace &rarr;
        </Link>
      </p>
    </section>
  );
}

export function RelatedPosts({ posts, heading }: { posts: BlogPost[]; heading: string }) {
  if (posts.length === 0) return null;
  return (
    <section className="mb-10" aria-labelledby="related-posts">
      <h2 id="related-posts" className="text-xl font-bold text-brand-black tracking-tight mb-4">
        {heading}
      </h2>
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="block p-4 rounded-lg border border-brand-border bg-white hover:border-brand-red/30 transition-colors group"
            >
              <span className="block text-sm font-semibold text-brand-black group-hover:text-brand-red transition-colors">
                {post.title}
              </span>
              <span className="block text-xs text-brand-gray mt-1 leading-relaxed">{post.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Visible byline + dates, matching the Article structured data. */
export function Byline({ published, updated }: { published: string; updated: string }) {
  const fmt = (d: string) =>
    new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  return (
    <p className="text-xs text-brand-gray mt-4">
      By{" "}
      <Link href="/about#editorial-team" className="text-brand-black font-medium hover:text-brand-red" rel="author">
        the Jobs AI Will Replace editorial team
      </Link>
      {" · "}
      Published <time dateTime={published}>{fmt(published)}</time>
      {updated !== published && (
        <>
          {" · "}Updated <time dateTime={updated}>{fmt(updated)}</time>
        </>
      )}
    </p>
  );
}
