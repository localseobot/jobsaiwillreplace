import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t border-brand-border py-10 mt-auto">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold text-brand-black mb-1">
            Stay ahead of the AI shift
          </p>
          <p className="text-xs text-brand-gray mb-4">
            Get weekly insights on AI job displacement — no spam.
          </p>
          <div className="flex justify-center">
            <NewsletterForm />
          </div>
          <p className="text-[11px] text-brand-light-gray mt-3">
            Unsubscribe anytime. See our{" "}
            <Link href="/privacy" className="underline hover:text-brand-black">
              privacy policy
            </Link>
            .
          </p>
        </div>

        <div className="border-t border-brand-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-light-gray text-xs">
            &copy; {new Date().getFullYear()} jobsaiwillreplace.com
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Footer">
            {[
              { href: "/survey", label: "Free Assessment" },
              { href: "/jobs", label: "Jobs AI Will Replace" },
              { href: "/ai-proof-jobs", label: "AI-Proof Jobs" },
              { href: "/blog", label: "Blog" },
              { href: "/faq", label: "FAQ" },
              { href: "/about", label: "About" },
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-brand-gray hover:text-brand-black transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a href="mailto:hello@jobsaiwillreplace.com" className="text-xs text-brand-gray hover:text-brand-black transition-colors">
              Contact
            </a>
          </nav>
        </div>
        <p className="mt-4 text-center text-brand-light-gray text-[11px]">
          Predictions are estimates based on current AI capabilities and trends. This is not career advice.
        </p>
      </div>
    </footer>
  );
}
