import type { Metadata } from "next";
import { Eyebrow } from "@/components/bits";
import { MountainScene } from "@/components/scenery";
import { ContactForm } from "@/components/contact-form";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  FacebookIcon,
} from "@/components/icons";
import { site, hoursSummary } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Barkside Pets in Fernie, BC. Ask about nutrition, special orders or adventure gear — by form, phone, email or Facebook.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <MountainScene className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/45 to-paper" />
        <div className="container-page relative py-16 md:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Contact us</Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-semibold text-pine md:text-6xl">
              Let&apos;s talk pets.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Questions about nutrition, a special order, or gear for your next
              adventure? Send us a note and we&apos;ll get back to you — or just
              call the shop.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Quick contacts */}
          <div className="space-y-4">
            <ContactCard
              icon={<PhoneIcon className="h-5 w-5" />}
              label="Call us"
              value={site.phoneDisplay}
              href={site.phoneHref}
            />
            <ContactCard
              icon={<MailIcon className="h-5 w-5" />}
              label="Email"
              value={site.email}
              href={`mailto:${site.email}`}
            />
            <ContactCard
              icon={<MapPinIcon className="h-5 w-5" />}
              label="Visit"
              value={`${site.address.street}, ${site.address.city}, ${site.address.region}`}
              href="/find-us"
            />
            <ContactCard
              icon={<FacebookIcon className="h-5 w-5" />}
              label="Facebook"
              value={`@${site.facebook.handle}`}
              href={site.facebook.url}
              external
            />

            <div className="rounded-2xl bg-pine p-6 text-cream shadow-card">
              <h3 className="flex items-center gap-2 text-base font-semibold text-cream">
                <ClockIcon className="h-4 w-4 text-amber" />
                Shop hours
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm">
                {hoursSummary.map((h) => (
                  <li key={h.label} className="flex justify-between">
                    <span className="text-sage">{h.label}</span>
                    <span className="font-medium text-cream">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group flex items-center gap-4 rounded-2xl border border-line bg-cream p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-moss/15 text-forest transition-colors group-hover:bg-amber group-hover:text-white">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-widest text-moss">
          {label}
        </span>
        <span className="block truncate text-base font-semibold text-pine">
          {value}
        </span>
      </span>
    </a>
  );
}
