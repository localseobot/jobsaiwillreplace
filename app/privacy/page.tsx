import type { Metadata } from "next";
import Link from "next/link";
import SimplePage from "@/components/SimplePage";
import { CONTACT_EMAIL, OG_BASE, PAGE_UPDATED, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Jobs AI Will Replace collects, uses and protects your information when you take the assessment, buy a report or subscribe to emails.",
  alternates: { canonical: "/privacy" },
  openGraph: { ...OG_BASE, title: `Privacy Policy — ${SITE_NAME}`, url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <SimplePage
      title="Privacy policy"
      intro={`This policy explains what information ${SITE_NAME} ("we", "us") collects, why, who we share it with, and the choices you have.`}
      updated={PAGE_UPDATED["/privacy"]}
    >
      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Assessment answers.</strong> Your job title, industry, years of experience, main
          tasks, how repetitive your work is, whether you use AI tools, and your education level.
        </li>
        <li>
          <strong>Resume content.</strong> If you choose to upload a resume, we extract its text to
          fill in the assessment and personalize your report.
        </li>
        <li>
          <strong>Email address.</strong> When you give it at the end of the assessment (to receive
          your report) or subscribe to our newsletter.
        </li>
        <li>
          <strong>Payment information.</strong> If you buy a premium report, payment is handled by
          Stripe. We do not see or store your full card number.
        </li>
        <li>
          <strong>Usage data.</strong> Pages visited, device and browser type, approximate location
          and similar information, collected through cookies and similar technologies (see below).
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To generate your AI risk score and report, and to deliver it to you.</li>
        <li>To process payments for premium reports.</li>
        <li>To send the newsletter, if you subscribed. You can unsubscribe at any time.</li>
        <li>To show anonymous benchmarks, such as how your score compares with others.</li>
        <li>To understand how the site is used and improve it.</li>
        <li>To show advertising that helps keep the free assessment free.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Who we share it with</h2>
      <p>We use trusted service providers to run the site. They process data on our behalf:</p>
      <ul>
        <li><strong>Vercel</strong>: website hosting.</li>
        <li><strong>Supabase</strong>: database storage for assessment submissions and reports.</li>
        <li><strong>OpenAI</strong>: processes your assessment answers and resume text to generate your report.</li>
        <li><strong>Stripe</strong>: payment processing.</li>
        <li><strong>Google Analytics</strong>: site usage statistics.</li>
        <li><strong>Our advertising partner</strong>: serves ads on some pages and may use cookies to do so.</li>
      </ul>
      <p>We may also disclose information if required by law or to protect our rights and users.</p>

      <h2>Shared report links</h2>
      <p>
        When a report is saved, it gets a unique link so you can share it. Anyone with that link can
        view the report, including your job title, industry and assessment answers. It does not
        include your email address. Only share the link with people you want to see it.
      </p>

      <h2>Cookies</h2>
      <p>
        We and our partners use cookies and similar technologies for analytics and advertising. You
        can block or delete cookies in your browser settings, and you can opt out of Google
        Analytics with Google&apos;s{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          opt-out browser add-on
        </a>
        .
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep assessment data and reports for as long as needed to provide the service and shared
        links, and newsletter addresses until you unsubscribe. You can ask us to delete your data at
        any time.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask to access, correct or delete your personal information, or object to how we use
        it, by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Depending on where
        you live (for example California, the EU or the UK), you may have additional rights under
        local law, and we will honor them.
      </p>

      <h2>Security</h2>
      <p>
        We use reputable providers and encrypted connections (HTTPS) to protect your information. No
        online service is perfectly secure, so please avoid putting sensitive details you don&apos;t
        need to share into your resume or answers.
      </p>

      <h2>Children</h2>
      <p>The site is not intended for children under 16, and we do not knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>
        We may update this policy. We&apos;ll change the &ldquo;last updated&rdquo; date above when we do.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our{" "}
        <Link href="/terms">terms of use</Link>.
      </p>
    </SimplePage>
  );
}
