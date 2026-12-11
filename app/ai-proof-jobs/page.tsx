import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Byline } from "@/components/RelatedContent";
import { AI_PROOF_GROUPS, AI_PROOF_TRAITS, aiProofJobCount } from "@/lib/ai-proof";
import { getAllJobs } from "@/lib/jobs";
import { getPostBySlug, type BlogPost } from "@/lib/blog";
import { absoluteUrl, authorJsonLd, publisherJsonLd, OG_BASE, PAGE_UPDATED } from "@/lib/site";

const COUNT = aiProofJobCount();
const TITLE = `AI-Proof Jobs: ${COUNT} Jobs AI Can't Replace (and Why)`;
const DESCRIPTION = `Looking for AI-proof jobs? See ${COUNT} jobs AI can't replace, from electricians to nurses, why they're safe, what AI will still change, and how to get into them.`;
const PUBLISHED = "2026-12-11";
const UPDATED = PAGE_UPDATED["/ai-proof-jobs"];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/ai-proof-jobs" },
  openGraph: {
    ...OG_BASE,
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    url: "/ai-proof-jobs",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/api/og"],
  },
};

const FAQ = [
  {
    q: "What jobs can't AI replace?",
    a: "The jobs AI is least able to replace combine hands-on physical work in unpredictable places, human care and trust, legal accountability, and fast judgment in messy situations. Examples include electricians, plumbers, HVAC technicians, nurses, physical therapists, paramedics, mental health counselors, teachers of young children, social workers, firefighters and veterinarians.",
  },
  {
    q: "Are any jobs completely AI-proof?",
    a: "No job is completely untouched. AI will change paperwork, scheduling, diagnostics and planning in almost every role, including the ones on this list. What makes a job AI-proof is that its core, the part people actually pay for, still needs a human.",
  },
  {
    q: "Are trade jobs safe from AI?",
    a: "Skilled trades are among the safest jobs from AI. Electricians, plumbers, HVAC technicians and field welders work in a different, often cramped space every day, which is extremely hard for robots. Licensing and safety sign-off also keep a person responsible for the work.",
  },
  {
    q: "What is the most AI-proof job?",
    a: "There's no single answer, but in our job-by-job analysis electricians (12% risk), nurses (18%) and teachers (20%) have the lowest AI risk scores. All three combine physical or in-person work with judgment and human trust.",
  },
  {
    q: "How can I tell if my own job is AI-proof?",
    a: "Look at how much of your week is spent on repetitive computer tasks versus hands-on, in-person or judgment-heavy work. For a personal answer, our free 2-minute assessment scores your specific role and tasks and shows which parts are most exposed.",
  },
];

const FURTHER_READING = [
  "blue-collar-jobs-safer-than-white-collar",
  "ai-proof-career-moves-2026",
  "careers-that-thrive-because-of-ai",
  "how-to-become-irreplaceable-age-of-ai",
  "new-jobs-ai-creating-didnt-exist",
  "side-hustles-ai-cant-touch",
];

export default function AiProofJobsPage() {
  const jobsBySlug = new Map(getAllJobs().map((j) => [j.slug, j]));
  const highestRisk = getAllJobs().slice(0, 4);
  const reading = FURTHER_READING.map((s) => getPostBySlug(s)).filter((p): p is BlogPost => Boolean(p));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: authorJsonLd(),
    publisher: publisherJsonLd(),
    mainEntityOfPage: absoluteUrl("/ai-proof-jobs"),
    image: absoluteUrl("/api/og"),
  };

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Jobs AI can't replace",
    numberOfItems: COUNT,
    itemListElement: AI_PROOF_GROUPS.flatMap((g) => g.jobs).map((job, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: job.name,
      url: absoluteUrl(`/ai-proof-jobs#${slugify(job.name)}`),
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      {[articleJsonLd, listJsonLd, faqJsonLd].map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <Header />
      <main className="flex-1 py-12">
        <article className="max-w-3xl mx-auto px-4">
          <header className="mb-10">
            <span
              className="text-[10px] font-semibold uppercase tracking-widest text-emerald-600"
              style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
            >
              Safe careers guide
            </span>
            <h1 className="mt-3 text-3xl md:text-4xl font-bold text-brand-black tracking-tight leading-tight">
              {`AI-proof jobs: ${COUNT} jobs AI can’t replace (and why)`}
            </h1>
            <p className="text-brand-gray text-lg mt-4 leading-relaxed">
              AI is quickly taking over repetitive screen work: data entry, basic writing, customer
              support, bookkeeping. The jobs AI can&apos;t replace have something in common. They
              need hands, presence, trust or accountability. Here are {COUNT}{" "}of the most AI-proof
              jobs, why they&apos;re safe, what AI will still change, and how people get into them.
            </p>
            <Byline published={PUBLISHED} updated={UPDATED} />
            <div className="section-divider mt-8" />
          </header>

          <nav aria-label="On this page" className="mb-12 p-5 rounded-lg bg-brand-bg border border-brand-border">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-gray mb-3">On this page</p>
            <ol className="space-y-1.5 text-sm">
              <li><a className="text-brand-black hover:text-brand-red" href="#what-makes-a-job-ai-proof">What makes a job AI-proof?</a></li>
              {AI_PROOF_GROUPS.map((g) => (
                <li key={g.id}>
                  <a className="text-brand-black hover:text-brand-red" href={`#${g.id}`}>{g.heading}</a>
                </li>
              ))}
              <li><a className="text-brand-black hover:text-brand-red" href="#make-your-job-ai-proof">How to make your current job more AI-proof</a></li>
              <li><a className="text-brand-black hover:text-brand-red" href="#faq">FAQ</a></li>
            </ol>
          </nav>

          <section id="what-makes-a-job-ai-proof" className="mb-14 scroll-mt-20">
            <h2 className="text-2xl font-bold text-brand-black tracking-tight mb-4">What makes a job AI-proof?</h2>
            <p className="text-brand-gray leading-relaxed mb-6">
              No job is completely untouched by AI. But the jobs that are hardest to replace share
              at least one of these five traits. The more of them a job has, the safer it is.
            </p>
            <ol className="space-y-4">
              {AI_PROOF_TRAITS.map((t, i) => (
                <li key={t.title} className="flex gap-4">
                  <span
                    className="text-xl font-bold text-emerald-600/40 shrink-0 w-7"
                    style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold text-brand-black">{t.title}</h3>
                    <p className="text-sm text-brand-gray leading-relaxed mt-1">{t.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {AI_PROOF_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="mb-14 scroll-mt-20">
              <h2 className="text-2xl font-bold text-brand-black tracking-tight mb-3">{group.heading}</h2>
              <p className="text-brand-gray leading-relaxed mb-6">{group.intro}</p>
              <div className="space-y-5">
                {group.jobs.map((job) => {
                  const page = job.jobSlug ? jobsBySlug.get(job.jobSlug) : undefined;
                  return (
                    <div
                      key={job.name}
                      id={slugify(job.name)}
                      className="p-5 rounded-lg border border-brand-border bg-white scroll-mt-20"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-semibold text-brand-black">{job.name}</h3>
                        {page && (
                          <span
                            className="px-2 py-0.5 rounded-full border text-xs font-semibold text-emerald-600 bg-emerald-50 border-emerald-200"
                            style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                          >
                            {page.riskScore}% AI risk
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-brand-gray leading-relaxed mt-2">
                        <strong className="text-brand-black">Why AI can&apos;t replace it:</strong> {job.why}
                      </p>
                      <p className="text-sm text-brand-gray leading-relaxed mt-2">
                        <strong className="text-brand-black">What AI will change:</strong> {job.aiChanges}
                      </p>
                      <p className="text-sm text-brand-gray leading-relaxed mt-2">
                        <strong className="text-brand-black">How to get in:</strong> {job.pathIn}
                      </p>
                      {page && (
                        <p className="text-sm mt-3">
                          <Link href={`/jobs/${page.slug}`} className="text-brand-red hover:underline">
                            {`${page.title} Full analysis →`}
                          </Link>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          <div className="mb-14 p-8 rounded-lg bg-brand-bg border border-brand-border text-center">
            <h2 className="text-xl font-bold text-brand-black mb-3">Is your current job AI-proof?</h2>
            <p className="text-brand-gray mb-6">
              Find out in 2 minutes. Our free assessment scores your specific role and tasks, not just your job title.
            </p>
            <Link href="/survey" className="btn-primary">
              Check my AI risk, free
            </Link>
          </div>

          <section id="make-your-job-ai-proof" className="mb-14 scroll-mt-20">
            <h2 className="text-2xl font-bold text-brand-black tracking-tight mb-4">
              How to make your current job more AI-proof
            </h2>
            <p className="text-brand-gray leading-relaxed mb-4">
              You don&apos;t have to retrain as an electrician to be safer. Most jobs are a mix of
              tasks, and AI takes over the repetitive ones first. Shift your time toward the parts of
              your role that have the five traits above.
            </p>
            <ul className="space-y-3 text-brand-gray">
              {[
                "Take on the client-facing, relationship and in-person parts of your job.",
                "Own decisions and sign-offs. The person accountable for the outcome is harder to replace.",
                "Learn the AI tools for your field so you're the one directing them, not competing with them.",
                "Earn a license or certification where your field has one. It's a legal moat AI can't cross.",
                "Build skills in handling exceptions: the messy, unusual cases that don't fit a template.",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1 shrink-0">&#9632;</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <p className="text-brand-gray leading-relaxed mt-6">
              At the other end of the scale, the{" "}
              <Link href="/" className="text-brand-red hover:underline">jobs AI will replace</Link> first
              are the most repetitive, screen-based roles, such as{" "}
              {highestRisk.map((j, i) => (
                <span key={j.slug}>
                  <Link href={`/jobs/${j.slug}`} className="text-brand-red hover:underline">
                    {j.title.replace(/^Will AI Replace /, "").replace(/\?$/, "").toLowerCase()}
                  </Link>
                  {i < highestRisk.length - 2 ? ", " : i === highestRisk.length - 2 ? " and " : ""}
                </span>
              ))}
              . See the{" "}
              <Link href="/jobs" className="text-brand-red hover:underline">full job-by-job risk list</Link>.
            </p>
          </section>

          {reading.length > 0 && (
            <section className="mb-14">
              <h2 className="text-2xl font-bold text-brand-black tracking-tight mb-4">Further reading</h2>
              <ul className="space-y-3">
                {reading.map((post) => (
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
          )}

          <section id="faq" className="mb-10 scroll-mt-20">
            <h2 className="text-2xl font-bold text-brand-black tracking-tight mb-6">AI-proof jobs FAQ</h2>
            <div className="space-y-6">
              {FAQ.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-brand-black">{f.q}</h3>
                  <p className="text-brand-gray leading-relaxed mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
