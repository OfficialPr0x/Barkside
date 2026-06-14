import type { Metadata } from "next";
import { ButtonAnchor } from "@/components/button-link";
import { MapEmbed } from "@/components/map-embed";
import { Eyebrow } from "@/components/bits";
import { MountainScene } from "@/components/scenery";
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
  FacebookIcon,
  ArrowRightIcon,
} from "@/components/icons";
import { site, hours } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find Us",
  description:
    "Barkside Pets is located at 791A 2nd Avenue, Fernie, BC V0B 1M0. Open seven days a week. Get directions, hours and contact details.",
};

const mapLink = `https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`;

export default function FindUsPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <MountainScene className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/45 to-paper" />
        <div className="container-page relative py-16 md:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Find us</Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-semibold text-pine md:text-6xl">
              Right downtown on 2nd Avenue.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              We&apos;re easy to find in the heart of Fernie. Drop in seven days
              a week — your four-legged friends are always welcome.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          {/* Info */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-line bg-cream p-8 shadow-card">
              <h2 className="text-2xl font-semibold text-pine">
                Visit the store
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moss/15 text-forest">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-pine">Address</p>
                    <p className="text-muted">
                      {site.address.street}
                      <br />
                      {site.address.city}, {site.address.region}{" "}
                      {site.address.postal}
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moss/15 text-forest">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-pine">Phone</p>
                    <a
                      href={site.phoneHref}
                      className="text-muted transition-colors hover:text-amber-deep"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moss/15 text-forest">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-pine">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-muted transition-colors hover:text-amber-deep"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moss/15 text-forest">
                    <FacebookIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-pine">Facebook</p>
                    <a
                      href={site.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-amber-deep"
                    >
                      @{site.facebook.handle}
                    </a>
                  </div>
                </li>
              </ul>
              <ButtonAnchor
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 w-full"
              >
                Get directions
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonAnchor>
            </div>

            <div className="rounded-3xl bg-pine p-8 text-cream shadow-card">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-cream">
                <ClockIcon className="h-5 w-5 text-amber" />
                Hours
              </h2>
              <ul className="mt-5 space-y-2 text-sm">
                {hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between border-b border-white/10 pb-2 last:border-0"
                  >
                    <span className="text-sage">{h.day}</span>
                    <span className="font-medium text-cream">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-3xl border border-line bg-cream shadow-card">
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}
