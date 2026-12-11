import type { Metadata } from "next";
import Link from "next/link";
import SimplePage from "@/components/SimplePage";
import { CONTACT_EMAIL, OG_BASE, PAGE_UPDATED, RESEARCH, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us and How We Score AI Job Risk",
  description:
    "Who runs Jobs AI Will Replace, how we score which jobs AI will replace, the research we rely on, and how to contact us.",
  alternates: { canonical: "/about" },
  openGraph: { ...OG_BASE, title: `About ${SITE_NAME}`, url: "/about" },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_NAME}`,
    url: absoluteUrl("/about"),
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <SimplePage
      title={`About ${SITE_NAME}`}
      intro="We help people understand which jobs AI will replace, how exposed their own work is, and what they can do about it."
      updated={PAGE_UPDATED["/about"]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h2>What we do</h2>
      <p>
        {SITE_NAME} tracks how artificial intelligence is changing work. We publish{" "}
        <Link href="/jobs">job-by-job AI risk analyses</Link>, a guide to{" "}
        <Link href="/ai-proof-jobs">AI-proof jobs</Link>, and <Link href="/blog">articles</Link> on
        the research and real-world changes behind the headlines. Our{" "}
        <Link href="/survey">free assessment</Link> gives anyone a personal AI risk score for their
        own role in about two minutes, with an optional paid report that turns the score into a
        detailed plan.
      </p>

      <h2>How we score AI risk</h2>
      <p>
        A risk score runs from 0 (no realistic risk) to 100 (full replacement is close). For the
        free assessment, we use your job title, industry, experience, main tasks, how repetitive
        your work is, whether you already use AI tools, and your education (or the same details
        read from your resume, if you upload one). An AI model compares each task with what current
        AI tools can do today. Repetitive, rules-based, screen-only work raises the score; hands-on
        work, relationships, judgment and accountability lower it.
      </p>
      <p>
        The scores on our job pages use the same approach for a typical person in each role. They
        are estimates to help you think about your career, not predictions about any particular
        employer, and not professional career, financial or legal advice.
      </p>

      <h2>The research we rely on</h2>
      <p>We build on published research, including:</p>
      <ul>
        {Object.values(RESEARCH).map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noopener noreferrer">
              {r.name}: {r.title}
            </a>
          </li>
        ))}
      </ul>

      <h2 id="editorial-team">Our editorial team</h2>
      <p>
        Articles and job analyses are published by the {SITE_NAME} editorial team. We cite the
        studies and news reports our articles rely on, show when each page was published and last
        updated, and revise pages as AI capabilities and the research change. If you spot an error,
        email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll look into it.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions, corrections, partnership or press enquiries:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        See also our <Link href="/privacy">privacy policy</Link> and{" "}
        <Link href="/terms">terms of use</Link>.
      </p>
    </SimplePage>
  );
}
