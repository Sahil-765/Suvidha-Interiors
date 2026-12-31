import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/site-data";
import { BrandMark } from "./BrandMark";
import { FacebookLogo, InstagramLogo } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="bg-ink text-white pb-20 md:pb-0">
      <div className="h-2 w-full fluted-rule" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sandstone">
              Home interiors, modular kitchens, custom furniture, and turnkey execution in Thane, Mulund, and Mumbai.
            </p>
            <p className="mt-3 text-xs text-sandstone/80">
              Rated {BUSINESS_INFO.rating} / 5 across {BUSINESS_INFO.reviewCount} Google reviews
            </p>
            <div className="mt-4 flex items-center gap-3 text-sm">
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suvidha Interiors on Instagram"
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/15 px-3.5 text-sandstone transition-colors hover:border-brass hover:text-white"
              >
                <InstagramLogo className="h-4 w-4 text-brass" />
                <span>Instagram</span>
              </a>
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suvidha Interiors on Facebook"
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/15 px-3.5 text-sandstone transition-colors hover:border-brass hover:text-white"
              >
                <FacebookLogo className="h-4 w-4 text-brass" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-heading text-base text-white">Explore</h2>
            <ul className="mt-4 space-y-1 text-sm text-sandstone">
              <li>
                <Link href="/portfolio" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/services" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex min-h-[44px] items-center hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-base text-white">Studio</h2>
            <address className="mt-4 not-italic text-sm leading-relaxed text-sandstone">
              <span className="font-medium text-white">{BUSINESS_INFO.address.studioLabel}</span>
              <br />
              {BUSINESS_INFO.address.line1}
              <br />
              {BUSINESS_INFO.address.line2}
              <br />
              {BUSINESS_INFO.address.city}
            </address>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-base text-white">Contact &amp; hours</h2>
            <div className="mt-4 flex flex-col gap-1.5 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-white hover:text-brass"
              >
                <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-sandstone hover:text-white"
              >
                <Mail className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sandstone hover:text-white"
              >
                <MapPin className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
            <p className="mt-2 text-xs text-sandstone/80">
              {BUSINESS_INFO.hoursSummary}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-sandstone/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-white">
              Privacy policy
            </Link>
            <Link href="/admin" className="inline-flex min-h-[44px] items-center hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
