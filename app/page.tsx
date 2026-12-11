import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import { getAllJobs, jobName, type JobPage } from "@/lib/jobs";
import { getAllPosts } from "@/lib/blog";
import { AI_PROOF_GROUPS, aiProofJobCount } from "@/lib/ai-proof";
import { absoluteUrl, OG_BASE, RESEARCH } from "@/lib/site";

const TITLE = "What Jobs Will AI Replace? See 20+ Careers & Check Yours";
const DESCRIPTION =
  "What jobs will AI replace? See AI risk scores for 20 careers, then take a free 2-minute assessment to find out if AI will take your job.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { ...OG_BASE, title: TITLE, description: DESCRIPTION, url: "/" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/api/og"] },
};

const ARROW = (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

function riskBar(score: number) {
  if (score < 30) return "bg-emerald-500";
  if (score < 60) return "bg-amber-500";
  return "bg-brand-red";
}

function JobRow({ job }: { job: JobPage }) {
  return (
    <li>
      <Link
        href={`/jobs/${job.slug}`}
        className="group flex items-center gap-3 py-2.5 border-b border-brand-border last:border-b-0"
      >
        <span className="flex-1 min-w-0">
          <span className="block text-sm font-medium text-brand-black group-hover:text-brand-red transition-colors truncate">
            {jobName(job)}
          </span>
          <span className="block h-1 mt-1.5 rounded-full bg-brand-border overflow-hidden" aria-hidden="true">
            <span className={`block h-full ${riskBar(job.riskScore)}`} style={{ width: `${job.riskScore}%` }} />
          </span>
        </span>
        <span
          className="shrink-0 w-11 text-right text-sm font-semibold text-brand-black"
          style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
        >
          {job.riskScore}%
        </span>
      </Link>
    </li>
  );
}

export default function Home() {
  const jobs = getAllJobs(); // sorted by risk, highest first
  const tiers = [
    { label: "High risk", note: "60% and above", jobs: jobs.filter((j) => j.riskScore >= 60) },
    { label: "Moderate risk", note: "40–59%", jobs: jobs.filter((j) => j.riskScore >= 40 && j.riskScore < 60) },
    { label: "Lower risk", note: "under 40%", jobs: jobs.filter((j) => j.riskScore < 40) },
  ];
  const latestPosts = getAllPosts().slice(0, 3);
  const aiProofPreview = AI_PROOF_GROUPS.flatMap((g) => g.jobs).slice(0, 6);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "What jobs will AI replace? AI risk by career",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: jobs.length,
    itemListElement: jobs.map((job, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${jobName(job)}: ${job.riskScore}% AI risk`,
      url: absoluteUrl(`/jobs/${job.slug}`),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <Header />
      <RevealOnScroll className="flex-1">
        {/* ───── Hero: the free assessment comes first ───── */}
        <section className="max-w-4xl mx-auto px-4 pt-16 md:pt-20 pb-14 text-center">
          <p
            className="text-[11px] font-semibold uppercase tracking-widest text-brand-red mb-4"
            style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
          >
            Free AI job risk assessment
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-brand-black tracking-tight leading-[1.05]">
            What jobs will AI replace?
            <span className="block text-brand-gray font-semibold text-2xl md:text-4xl mt-3">
              Find out if yours is one of them.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed mt-6">
            Answer 7 quick questions or upload your resume and get your personal AI risk score in 2
            minutes: which of your tasks AI will automate first, which ones protect you, and what to
            do next. Below, see the AI risk for 20+ careers.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/survey" className="btn-primary">
              Will AI take my job? Check free
              {ARROW}
            </Link>
            <a href="#jobs" className="text-sm font-medium text-brand-gray hover:text-brand-black underline underline-offset-4">
              Or browse jobs AI will replace
            </a>
          </div>
          <p className="mt-4 text-brand-light-gray text-sm">2 minutes. No sign-up required.</p>
        </section>

        {/* ───── What jobs will AI replace: the list ───── */}
        <section id="jobs" className="py-16 bg-brand-bg scroll-mt-14" aria-labelledby="jobs-heading">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-10">
              <div className="accent-line mx-auto mb-4" />
              <h2 id="jobs-heading" className="text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                Jobs AI will replace: risk by career
              </h2>
              <p className="text-brand-gray max-w-2xl mx-auto mt-4 leading-relaxed">
                The jobs most likely to be replaced by AI are built on repetitive screen work: entering
                data, answering routine questions, processing transactions and producing first drafts.
                Jobs that need hands-on work, human trust or accountability are far safer. Pick a job to
                see what AI can already do, what it can&apos;t, and how to adapt.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {tiers.map((tier) => (
                <div key={tier.label} className="bg-white rounded-lg border border-brand-border p-5">
                  <h3 className="text-sm font-semibold text-brand-black">
                    {tier.label} <span className="font-normal text-brand-light-gray">({tier.note})</span>
                  </h3>
                  <ul className="mt-2">
                    {tier.jobs.map((job) => (
                      <JobRow key={job.slug} job={job} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-3 text-sm">
              <Link href="/jobs" className="font-medium text-brand-red hover:underline">
                {`See all ${jobs.length} job analyses →`}
              </Link>
              <Link href="/ai-proof-jobs" className="font-medium text-brand-red hover:underline">
                Looking for safe careers? AI-proof jobs &rarr;
              </Link>
            </div>

            <div className="mt-10 max-w-2xl mx-auto bg-white rounded-lg border-2 border-brand-black p-6 text-center">
              <p className="text-base font-semibold text-brand-black">Don&apos;t see your job, or want a personal answer?</p>
              <p className="text-sm text-brand-gray mt-2">
                Job titles only tell part of the story. Your score depends on your actual tasks, industry and experience.
              </p>
              <Link href="/survey" className="btn-primary mt-5">
                Get my personal AI risk score
                {ARROW}
              </Link>
            </div>
          </div>
        </section>

        {/* ───── Data / Stats (each figure links to its source) ───── */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                The numbers are clear.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10 reveal-stagger">
              {[
                { value: "300M", label: "Full-time jobs worldwide exposed to automation by generative AI", pct: 75, source: RESEARCH.goldman },
                { value: "40%", label: "Of all working hours could be impacted by large language models", pct: 40, source: RESEARCH.accenture },
                { value: "30%", label: "Of hours worked in the US could be automated by 2030", pct: 30, source: RESEARCH.mckinsey },
              ].map((item) => (
                <div key={item.label} className="reveal text-center">
                  <div
                    className="text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight"
                    style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                  >
                    {item.value}
                  </div>
                  <div className="progress-bar mt-4 mx-auto max-w-[160px]">
                    <div className="progress-bar-fill" style={{ width: `${item.pct}%` }} />
                  </div>
                  <p className="mt-3 text-sm text-brand-gray leading-relaxed">{item.label}</p>
                  <p className="mt-1 text-xs">
                    <a
                      href={item.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-light-gray hover:text-brand-red underline underline-offset-2"
                    >
                      Source: {item.source.name}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>

        {/* ───── How we score AI risk ───── */}
        <section className="py-20" aria-labelledby="method-heading">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-8">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 id="method-heading" className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                How we score AI risk
              </h2>
            </div>
            <div className="reveal space-y-4 text-brand-gray leading-relaxed">
              <p>
                Your score runs from 0 (no realistic risk) to 100 (full replacement is close). It&apos;s
                based on what you tell us: your job title, industry, years of experience, main tasks,
                how much of your work is repetitive, whether you already use AI tools, and your
                education. If you upload a resume, we read those details from it instead.
              </p>
              <p>
                An AI model then compares each of your tasks with what current AI tools can actually do
                today, not what they might do someday. Repetitive, rules-based, screen-only tasks push
                the score up. Hands-on work, human relationships, judgment calls and accountability pull
                it down. The job-by-job scores above use the same approach for a typical person in each
                role, informed by research such as{" "}
                <a href={RESEARCH.openai.url} target="_blank" rel="noopener noreferrer" className="text-brand-red hover:underline">
                  OpenAI and the University of Pennsylvania&apos;s study of job exposure to language models
                </a>{" "}
                and{" "}
                <a href={RESEARCH.mckinsey.url} target="_blank" rel="noopener noreferrer" className="text-brand-red hover:underline">
                  McKinsey&apos;s research on automation of US work hours
                </a>
                .
              </p>
              <p className="text-sm">
                Scores are estimates, not predictions about any one person&apos;s employer.{" "}
                <Link href="/about" className="text-brand-red hover:underline">More about how we work</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>

        {/* ───── About / What We Track ───── */}
        <section className="py-20 bg-brand-bg">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                Know your risk before it&apos;s too late.
              </h2>
              <p className="reveal text-brand-gray max-w-xl mx-auto mt-4 leading-relaxed">
                Most people won&apos;t see it coming. We analyze your role against real AI capabilities — not hype — and tell you exactly where you stand.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 reveal-stagger">
              {[
                {
                  title: "Risk Score",
                  desc: "A precise 0–100 score showing how exposed your specific role and daily tasks are to AI replacement.",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    </svg>
                  ),
                },
                {
                  title: "Task Breakdown",
                  desc: "See exactly which parts of your job get automated first — and which ones still need a human for years to come.",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  ),
                },
                {
                  title: "Action Plan",
                  desc: "Don't just learn your risk. Get a personalized roadmap — skills to learn, tools to adopt, and moves to make now.",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="reveal card-accent bg-white p-6 rounded-lg"
                >
                  <div className="w-9 h-9 rounded-md bg-brand-red/10 text-brand-red flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-semibold text-brand-black">{item.title}</h3>
                  <p className="mt-2 text-sm text-brand-gray leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>

        {/* ───── How It Works ───── */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                How it works
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10 reveal-stagger">
              {[
                {
                  step: "01",
                  title: "Share your background",
                  desc: "Upload your resume or answer 7 quick questions about your role.",
                },
                {
                  step: "02",
                  title: "Get your risk score",
                  desc: "Our AI analyzes your role against current automation capabilities and real industry data.",
                },
                {
                  step: "03",
                  title: "Get your action plan",
                  desc: "See your full breakdown and unlock a personalized plan to future-proof your career.",
                },
              ].map((item) => (
                <div key={item.step} className="reveal">
                  <div
                    className="text-3xl font-bold text-brand-red/20 mb-2"
                    style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-base font-semibold text-brand-black">{item.title}</h3>
                  <p className="mt-2 text-sm text-brand-gray leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>

        {/* ───── Free vs Paid ───── */}
        <section className="py-20 bg-brand-bg">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                Free assessment. Premium plan.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 reveal-stagger">
              {/* Free */}
              <div className="reveal bg-white p-7 rounded-lg border border-brand-border">
                <div className="text-xs font-semibold text-brand-light-gray uppercase tracking-widest mb-5">
                  Free
                </div>
                <ul className="space-y-3">
                  {[
                    "AI risk score (0–100)",
                    "Timeline estimate",
                    "Impact summary",
                    "Top tasks at risk",
                    "Tasks that protect you",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-brand-gray">
                      <svg className="w-4 h-4 text-brand-light-gray mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Paid */}
              <div className="reveal bg-white p-7 rounded-lg border-2 border-brand-black relative">
                <div className="absolute -top-3 left-6 px-3 py-0.5 bg-brand-red text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
                <div className="text-xs font-semibold text-brand-black uppercase tracking-widest mb-5">
                  AI-Proof Career Plan
                </div>
                <ul className="space-y-3">
                  {[
                    "Everything in Free",
                    "Task-by-task risk breakdown",
                    "Personalized skill roadmap",
                    "AI tools for your role",
                    "Safer career pivots",
                    "30 & 90-day action plans",
                    "Salary & opportunity insights",
                    "Downloadable PDF report",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-brand-black">
                      <svg className="w-4 h-4 text-brand-red mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-brand-border text-sm text-brand-gray">
                  One-time payment — <span className="text-brand-black font-bold text-xl">$9</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>
        {/* ───── AI-proof jobs teaser ───── */}
        <section className="py-20" aria-labelledby="safe-heading">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-10">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 id="safe-heading" className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                And the jobs AI can&apos;t replace
              </h2>
              <p className="reveal text-brand-gray max-w-xl mx-auto mt-4 leading-relaxed">
                Jobs that need hands-on work, human trust or someone accountable are the most
                AI-proof. A few examples from our guide:
              </p>
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 reveal-stagger">
              {aiProofPreview.map((job) => (
                <li key={job.name} className="reveal bg-white p-4 rounded-lg border border-brand-border text-sm font-medium text-brand-black">
                  <span className="text-emerald-600 mr-2" aria-hidden="true">&#9632;</span>
                  {job.name}
                </li>
              ))}
            </ul>
            <p className="text-center mt-8">
              <Link href="/ai-proof-jobs" className="text-sm font-medium text-brand-red hover:underline">
                {`See all ${aiProofJobCount()} AI-proof jobs and why they’re safe →`}
              </Link>
            </p>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>

        {/* ───── Resources (linked to the original research) ───── */}
        <section className="py-20 bg-brand-bg">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                Understand the shift
              </h2>
              <p className="reveal text-brand-gray max-w-xl mx-auto mt-4 leading-relaxed">
                Key research and reports behind the data.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 reveal-stagger">
              {[
                {
                  title: "Goldman Sachs report",
                  desc: "Generative AI could expose the equivalent of 300 million full-time jobs to automation, with a breakdown of exposure by occupation.",
                  tag: "Research",
                  source: RESEARCH.goldman,
                },
                {
                  title: "McKinsey: the future of work in America",
                  desc: "Activities accounting for up to 30% of hours worked in the US could be automated by 2030, accelerated by generative AI.",
                  tag: "Report",
                  source: RESEARCH.mckinsey,
                },
                {
                  title: "OpenAI / UPenn study",
                  desc: "Around 80% of the US workforce could have at least 10% of their tasks affected by large language models.",
                  tag: "Study",
                  source: RESEARCH.openai,
                },
              ].map((item) => (
                <a
                  key={item.title}
                  href={item.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal block bg-white p-6 rounded-lg border border-brand-border hover:border-brand-red/30 transition-colors group"
                >
                  <span
                    className="inline-block text-[10px] font-semibold uppercase tracking-widest text-brand-red mb-3"
                    style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                  >
                    {item.tag}
                  </span>
                  <h3 className="text-base font-semibold text-brand-black group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-gray leading-relaxed">{item.desc}</p>
                  <span className="mt-3 inline-block text-xs text-brand-red">Read the original &rarr;</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ───── Latest articles ───── */}
        <section className="py-20" aria-labelledby="latest-heading">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-10">
              <div className="accent-line line-reveal mx-auto mb-4" />
              <h2 id="latest-heading" className="reveal text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
                Latest on AI and jobs
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block bg-white p-6 rounded-lg border border-brand-border hover:border-brand-red/30 transition-colors group"
                >
                  <h3 className="text-base font-semibold text-brand-black group-hover:text-brand-red transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-gray leading-relaxed line-clamp-3">{post.description}</p>
                </Link>
              ))}
            </div>
            <p className="text-center mt-8">
              <Link href="/blog" className="text-sm font-medium text-brand-red hover:underline">
                Read all articles &rarr;
              </Link>
            </p>
          </div>
        </section>

        {/* ───── Divider ───── */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-divider line-reveal" />
        </div>

        {/* ───── Final CTA ───── */}
        <section className="py-24">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="reveal text-3xl md:text-4xl font-bold text-brand-black tracking-tight leading-tight">
              Will AI take your job?<br />Find out before it does.
            </h2>
            <p className="reveal mt-5 text-brand-gray text-lg leading-relaxed">
              The job market is shifting faster than anyone predicted. Know where you stand, and what to do about it.
            </p>
            <div className="reveal mt-8">
              <Link href="/survey" className="btn-primary">
                Start My Free Assessment
                {ARROW}
              </Link>
            </div>
            <p className="reveal mt-4 text-brand-light-gray text-sm">
              2 minutes. No sign-up required.
            </p>
          </div>
        </section>
      </RevealOnScroll>
      <Footer />
    </>
  );
}
