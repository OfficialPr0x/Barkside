import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/bits";
import { MountainScene } from "@/components/scenery";
import { ArrowRightIcon, SparkIcon } from "@/components/icons";
import { categories } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Eat — Natural & Holistic Pet Food",
  description:
    "Raw, freeze-dried, dehydrated and kibble for dogs and cats, plus small-animal supplies. Explore the natural and holistic brands stocked at Barkside Pets in Fernie, BC.",
};

const accentBg: Record<string, string> = {
  forest: "bg-forest",
  sky: "bg-sky",
  amber: "bg-amber",
};

export default function EatPage() {
  const allBrands = Array.from(
    new Set(categories.flatMap((c) => c.brands))
  ).filter((b) => !b.toLowerCase().includes("food") && b !== "Bird supplies").length;

  return (
    <>
      <section className="relative overflow-hidden">
        <MountainScene className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/45 to-paper" />
        <div className="container-page relative py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Eat well, live wild</Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-semibold text-pine md:text-6xl">
              Whole-food nutrition for dogs, cats &amp; small animals.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Our food department centres on natural and holistic nutrition:
              raw, freeze-dried, dehydrated and premium kibble. Every brand is
              chosen for real ingredients — and our team is always happy to help
              you find the right fit.
            </p>
            <p className="mt-5 rounded-xl border border-amber/30 bg-amber/10 px-5 py-3 text-sm font-medium text-amber-deep">
              Don&apos;t see your brand? Ask us about a special order — we&apos;ll
              do our best to bring it in.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/eat/${c.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-cream p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-moss">
                    {c.pet} · {c.kind}
                  </span>
                  <h2 className="mt-2 text-3xl font-semibold text-pine">
                    {c.title}
                  </h2>
                </div>
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accentBg[c.accent]} text-white transition-transform group-hover:rotate-12`}
                >
                  <SparkIcon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                {c.short}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-medium text-muted/80">
                  {c.brands.length}+ brands
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-deep">
                  Explore{" "}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              {i === 0 && (
                <span className="absolute right-6 top-6 rounded-full bg-forest/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-forest">
                  Most popular
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 rounded-3xl bg-pine p-10 text-center text-cream shadow-card">
          <h2 className="text-3xl font-semibold text-cream">
            {allBrands}+ natural &amp; holistic brands under one roof
          </h2>
          <p className="max-w-xl text-sage">
            From raw and freeze-dried to gently cooked, we curate brands that
            put whole-food ingredients first. Come talk diet with us.
          </p>
          <ButtonLink href="/contact" variant="primary">
            Ask about a special order
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
