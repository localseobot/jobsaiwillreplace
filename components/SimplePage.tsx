import Header from "./Header";
import Footer from "./Footer";

/** Plain text page layout used by About, Privacy and Terms. */
export default function SimplePage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <article className="max-w-3xl mx-auto px-4">
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-black tracking-tight leading-tight">{title}</h1>
            {intro && <p className="text-brand-gray text-lg mt-4 leading-relaxed">{intro}</p>}
            {updated && (
              <p className="text-xs text-brand-light-gray mt-4">
                Last updated{" "}
                <time dateTime={updated}>
                  {new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </p>
            )}
            <div className="section-divider mt-8" />
          </header>
          <div
            className="prose max-w-none
              prose-headings:text-brand-black prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-p:text-brand-gray prose-p:leading-relaxed
              prose-a:text-brand-red prose-a:no-underline hover:prose-a:underline
              prose-strong:text-brand-black prose-ul:text-brand-gray prose-li:mb-1"
          >
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
