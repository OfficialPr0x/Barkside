import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/bits";
import { MountainScene, RidgeDivider } from "@/components/scenery";
import { ExternalIcon, ArrowRightIcon } from "@/components/icons";
import { gearPartners } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Adventure Gear",
  description:
    "Harnesses, kennels, coats, beds and therapeutic gear for active mountain dogs. Shop Ruffwear, Ruff Land, Chilly Dogs, Bowsers and Back On Track at Barkside Pets in Fernie, BC.",
};

export default function AdventureGearPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <MountainScene className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/45 to-paper" />
        <div className="container-page relative py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Gear up</Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-semibold text-pine md:text-6xl">
              Built for the backcountry.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              From summit hikes to powder days, our adventure gear is sourced
              from specialist manufacturers who build for the conditions we live
              in. Need something specific? Ask about a special order.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <Eyebrow tone="moss">Our brand partners</Eyebrow>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {gearPartners.map((g, i) => (
            <a
              key={g.name}
              href={g.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-cream p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-pine">{g.name}</h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-moss">
                    {g.domain}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pine/5 text-pine transition-colors group-hover:bg-amber group-hover:text-white">
                  <ExternalIcon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                {g.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-deep">
                Visit {g.domain}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="relative bg-bone py-20">
        <RidgeDivider className="absolute -top-[1px] left-0 w-full text-bone" flip />
        <div className="container-page">
          <div className="overflow-hidden rounded-3xl border border-line bg-pine text-cream shadow-lift">
            <div className="grid gap-0 md:grid-cols-[1fr_0.8fr]">
              <div className="p-9 md:p-12">
                <Eyebrow tone="cream">Can&apos;t find it?</Eyebrow>
                <h2 className="mt-4 text-3xl font-semibold text-cream md:text-4xl">
                  We&apos;ll track it down for you.
                </h2>
                <p className="mt-4 max-w-md text-sage">
                  If a preferred brand or product isn&apos;t in stock,
                  we&apos;re always happy to place a special order. Tell us what
                  your adventures demand and we&apos;ll do the legwork.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/contact" variant="primary">
                    Request a special order
                  </ButtonLink>
                  <ButtonLink href="/find-us" variant="light">
                    Visit the shop
                  </ButtonLink>
                </div>
              </div>
              <div className="relative min-h-56 border-t border-white/10 md:border-l md:border-t-0">
                <MountainScene className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-pine/60 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
