import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Suvidha Kitchen & Interiors collects and uses enquiry information.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">Legal</p>
      <h1 className="mt-2 font-heading text-4xl text-ink">Privacy notice</h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-ink/85">
        <section>
          <h2 className="font-heading text-2xl text-ink">What we collect</h2>
          <p className="mt-2">
            When you submit an enquiry on this website, we collect your name, phone number, optional email address, selected service, and project notes.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-ink">Why we collect it</h2>
          <p className="mt-2">
            We use these details solely to respond to your interior design or modular kitchen enquiry, schedule studio or site visits, and prepare project estimates. We do not sell or share your contact information with third-party marketers.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-ink">Retention &amp; deletion</h2>
          <p className="mt-2">
            Enquiry records are retained only as long as needed for client follow-up and project records ([PLACEHOLDER: confirm retention period with studio owner]). To request deletion of your enquiry details, call us on{" "}
            <a href={BUSINESS_INFO.phoneHref} className="underline hover:text-deep-brass">
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
