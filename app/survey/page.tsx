import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SurveyForm from "@/components/SurveyForm";
import { OG_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Will AI Take My Job? Free 2-Minute AI Risk Assessment" },
  description:
    "Will AI take your job? Answer 7 quick questions (or upload your resume) and get a free personal AI risk score for your role. No sign-up required.",
  alternates: {
    canonical: "/survey",
  },
  openGraph: {
    ...OG_BASE,
    title: "Will AI Take My Job? Free 2-Minute AI Risk Assessment",
    description:
      "Answer 7 quick questions and get your personal AI risk score. Free, no sign-up required.",
    url: "/survey",
  },
};

export default function SurveyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-brand-black tracking-tight">
            Will AI take my job? Free AI job risk assessment
          </h1>
          <p className="text-brand-gray text-sm mt-3 leading-relaxed">
            Answer 7 quick questions or upload your resume. In about 2 minutes you&apos;ll get a
            personal AI risk score, the tasks most exposed to automation and the ones that
            protect you.
          </p>
        </div>
        <SurveyForm />
      </main>
      <Footer />
    </>
  );
}
