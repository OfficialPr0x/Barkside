import Link from "next/link";
import { Logo } from "./logo";
import { site, hours } from "@/lib/site";
import { categories } from "@/lib/catalog";
import { RidgeDivider } from "./scenery";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  ArrowRightIcon,
} from "./icons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 text-cream">
      <RidgeDivider className="absolute -top-[1px] left-0 w-full text-pine" />
      <div className="bg-pine pt-16">
        <div className="container-page">
          <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="max-w-xs">
              <Logo variant="light" />
              <p className="mt-5 text-sm leading-relaxed text-sage">
                {site.description}
              </p>
              <a
                href={site.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-white/20"
              >
                <FacebookIcon className="h-4 w-4" />@{site.facebook.handle}
              </a>
            </div>

            <div>
              <h3 className="text-cream text-sm font-bold uppercase tracking-[0.18em]">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/eat/${c.slug}`}
                      className="group inline-flex items-center gap-1.5 text-sage transition-colors hover:text-amber"
                    >
                      <ArrowRightIcon className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      {c.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/adventure-gear"
                    className="group inline-flex items-center gap-1.5 text-sage transition-colors hover:text-amber"
                  >
                    <ArrowRightIcon className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    Adventure Gear
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-cream text-sm font-bold uppercase tracking-[0.18em]">
                Hours
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm text-sage">
                {hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-cream/90">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-cream text-sm font-bold uppercase tracking-[0.18em]">
                Visit & Contact
              </h3>
              <ul className="mt-4 space-y-4 text-sm text-sage">
                <li className="flex gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                  <span>
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region}{" "}
                    {site.address.postal}
                  </span>
                </li>
                <li>
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-amber"
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0 text-moss" />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-amber"
                  >
                    <MailIcon className="h-4 w-4 shrink-0 text-moss" />
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-sage sm:flex-row">
            <p>
              © {year} {site.name}. Fernie&apos;s pet supply store since{" "}
              {site.established}.
            </p>
            <p className="text-sage/80">
              Natural &amp; holistic nutrition · raw · adventure gear
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
