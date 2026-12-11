import type { Metadata } from "next";
import Script from "next/script";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME, OG_BASE, absoluteUrl } from "@/lib/site";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "What Jobs Will AI Replace? See 20+ Careers & Check Yours",
    template: `%s — ${SITE_NAME}`,
  },
  description:
    "What jobs will AI replace? See AI risk scores for 20 careers, then take a free 2-minute assessment to find out if AI will take your job.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: absoluteUrl("/about") }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    ...OG_BASE,
    title: "What Jobs Will AI Replace? See 20+ Careers & Check Yours",
    description:
      "See AI risk scores for 20 careers, then take a free 2-minute assessment to find out if AI will take your job.",
  },
  twitter: {
    card: "summary_large_image",
    title: "What Jobs Will AI Replace? See 20+ Careers & Check Yours",
    description:
      "See AI risk scores for 20 careers, then take a free 2-minute assessment to find out if AI will take your job.",
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TPYM9FXJD1"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TPYM9FXJD1');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-inter-tight), system-ui, sans-serif" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  description:
                    "Which jobs will AI replace? Job-by-job AI risk scores, a free personal AI risk assessment and a plan to future-proof your career.",
                  publisher: { "@id": `${SITE_URL}/#organization` },
                },
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  logo: absoluteUrl("/logo.png"),
                  email: "hello@jobsaiwillreplace.com",
                },
              ],
            }),
          }}
        />
        {children}
        {/* Ad delivery (apitiny). `afterInteractive` injects the tag at the
            end of <body> after hydration — equivalent to the vendor's
            "just before </body>" placement guidance, with proper handling
            of client-side navigations. */}
        <Script
          src="https://cdn.apitiny.net/scripts/v2.0/main.js"
          strategy="afterInteractive"
          data-site-id="6a05fe3a8fb01223cef121a4"
          data-test-mode="false"
        />
      </body>
    </html>
  );
}
