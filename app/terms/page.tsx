import type { Metadata } from "next";
import Link from "next/link";
import SimplePage from "@/components/SimplePage";
import { CONTACT_EMAIL, OG_BASE, PAGE_UPDATED, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms for using Jobs AI Will Replace, including the free AI risk assessment and premium reports.",
  alternates: { canonical: "/terms" },
  openGraph: { ...OG_BASE, title: `Terms of Use — ${SITE_NAME}`, url: "/terms" },
};

export default function TermsPage() {
  return (
    <SimplePage
      title="Terms of use"
      intro={`By using ${SITE_NAME} you agree to these terms. If you don't agree, please don't use the site.`}
      updated={PAGE_UPDATED["/terms"]}
    >
      <h2>Estimates, not advice</h2>
      <p>
        AI risk scores, timelines, job analyses, reports and articles on this site are estimates
        based on current AI capabilities and published research. They are for general information
        only and are not career, financial, legal or other professional advice. Nobody can predict
        exactly how AI will affect a specific job or employer. Make important decisions using your
        own judgment and, where appropriate, professional advice.
      </p>

      <h2>Using the assessment</h2>
      <p>
        Please give accurate information and only upload a resume that is yours or that you have
        permission to use. Reports are generated with the help of AI and may contain mistakes.
      </p>

      <h2>Premium reports</h2>
      <p>
        The premium AI-Proof Career Plan is a one-time purchase of a digital report, charged at the
        price shown at checkout. Payments are processed securely by Stripe. If something goes wrong
        with your report or payment, email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
        and we&apos;ll help.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don&apos;t misuse the site: for example, don&apos;t try to disrupt it, access data that
        isn&apos;t yours, scrape it in bulk, or use it for anything unlawful.
      </p>

      <h2>Our content</h2>
      <p>
        The site&apos;s articles, analyses, design and branding belong to {SITE_NAME}. You may share
        links and short quotes with attribution. You may share your own report however you like.
      </p>

      <h2>Third-party links and ads</h2>
      <p>
        We link to outside research and websites, and some pages show ads. We aren&apos;t responsible
        for third-party content, products or privacy practices.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The site is provided &ldquo;as is&rdquo;. To the extent the law allows, we are not liable for
        decisions you make based on its content or for indirect or consequential losses.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. Continuing to use the site after changes means you accept them.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </SimplePage>
  );
}
