import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FacebookLogo, InstagramLogo } from "@/components/SocialIcons";
import { BUSINESS_INFO } from "@/data/site-data";
import { EnquiryForm } from "@/features/enquiry/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Suvidha Kitchen & Interiors in Khopat, Thane 400601. Call 8879486986 / 8070444222, email suvidhainterior01@gmail.com, or book a consultation.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">Contact</p>
        <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">
          Book a consultation or visit our studio
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
          Reach us by phone, WhatsApp, email, or the enquiry form below. Walk-ins are welcome during studio hours.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-hairline bg-linen/60 p-6">
            <h2 className="font-heading text-2xl text-ink">Direct contact</h2>
            <div className="mt-5 space-y-4 text-base">
              <div className="flex min-h-[44px] items-center gap-3 text-ink">
                <Phone className="h-5 w-5 shrink-0 text-deep-brass" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2">
                  <a href={BUSINESS_INFO.phoneHref} className="hover:text-deep-brass">
                    {BUSINESS_INFO.phones[0]}
                  </a>
                  <span>/</span>
                  <a href={BUSINESS_INFO.secondaryPhoneHref} className="hover:text-deep-brass">
                    {BUSINESS_INFO.phones[1]}
                  </a>
                </div>
              </div>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex min-h-[44px] items-center gap-3 text-ink hover:text-deep-brass"
              >
                <Mail className="h-5 w-5 shrink-0 text-deep-brass" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 text-ink hover:text-deep-brass"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-deep-brass" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BUSINESS_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-brass"
                >
                  <InstagramLogo className="h-4 w-4 text-deep-brass" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BUSINESS_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-brass"
                >
                  <FacebookLogo className="h-4 w-4 text-deep-brass" />
                  <span>Facebook</span>
                </a>
              </div>
              <div className="flex items-start gap-3 text-ink/85">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-deep-brass" aria-hidden="true" />
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-ink">{BUSINESS_INFO.address.studioLabel}</p>
                    <p className="text-sm leading-relaxed">
                      {BUSINESS_INFO.address.line1}
                      <br />
                      {BUSINESS_INFO.address.line2}
                      <br />
                      {BUSINESS_INFO.address.city}
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-deep-brass underline hover:text-ink"
                  >
                    Open directions in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-hairline bg-white p-6">
            <h2 className="flex items-center gap-2 font-heading text-2xl text-ink">
              <Clock className="h-5 w-5 text-deep-brass" aria-hidden="true" />
              <span>Working hours</span>
            </h2>
            <dl className="mt-4 divide-y divide-hairline text-sm">
              {BUSINESS_INFO.hours.map((row) => (
                <div key={row.day} className="flex justify-between py-2.5">
                  <dt className="text-ink/80">{row.day}</dt>
                  <dd className="font-medium text-ink">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div id="enquiry" className="border border-hairline bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-heading text-2xl text-ink sm:text-3xl">
            Send an enquiry
          </h2>
          <p className="mt-2 text-sm text-ink/75">
            Tell us a little about your space and we will call or WhatsApp you back.
          </p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>
      </div>

      {/* Embedded map */}
      <div className="mt-12 border border-hairline bg-linen">
        <iframe
          title="Häfele Studio Partner - Suvidha Kitchen & Interiors"
          src={BUSINESS_INFO.googleMapsEmbedUrl}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-[420px] w-full border-0"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-white px-4 py-3 text-sm">
          <span className="text-ink/80">{BUSINESS_INFO.address.full}</span>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center font-medium text-deep-brass underline hover:text-ink"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
