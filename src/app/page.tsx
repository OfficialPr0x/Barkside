import Link from "next/link";
import Image from "next/image";
import { ButtonLink, ButtonAnchor } from "@/components/button-link";
import { Eyebrow } from "@/components/bits";
import { MapEmbed } from "@/components/map-embed";
import { RidgeDivider, PawIcon } from "@/components/scenery";
import {
  ArrowRightIcon,
  ClockIcon,
  PhoneIcon,
  CheckIcon,
  SparkIcon,
} from "@/components/icons";
import { categories } from "@/lib/catalog";
import { site, hoursSummary } from "@/lib/site";

const valueProps = [
  {
    title: "Natural & holistic",
    body: "Raw, freeze-dried, dehydrated and whole-food formulas chosen for ingredients we believe in.",
  },
  {
    title: "Expert-led advice",
    body: "Our team — including a former vet tech — helps you match nutrition to your pet's real life.",
  },
  {
    title: "Special orders welcome",
    body: "Brand not on the shelf? We'll do our best to bring it in. Just ask us.",
  },
  {
    title: "Built for the mountains",
    body: "Adventure gear for dogs that hike, ski, bike and explore Fernie alongside you.",
  },
];

const accentBar: Record<string, string> = {
  forest: "bg-forest",
  sky: "bg-sky",
  amber: "bg-amber",
};

export default function HomePage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative min-h-[32rem] overflow-hidden md:min-h-[40rem]">
        <Image
          src="/images/hero-storefront.png"
          alt="Barkside Pets storefront on 2nd Avenue in Fernie, BC"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_32%] md:object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/30 via-transparent to-paper/90" />
        <div className="container-page relative pb-28 pt-16 md:pb-40 md:pt-24">
          <div className="max-w-2xl">
            <span className="animate-rise animate-rise-1">
              <Eyebrow>Fernie · British Columbia</Eyebrow>
            </span>
            <h1 className="animate-rise animate-rise-2 mt-5 text-balance text-5xl font-semibold leading-[1.02] text-pine md:text-7xl">
              Fuel for the
              <span className="text-amber-deep"> wild </span>
              at heart.
            </h1>
            <p className="animate-rise animate-rise-3 mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Barkside Pets is an independent, community-driven pet store in the
              heart of the Rockies. We obsess over natural and holistic
              nutrition and adventure gear so your dogs, cats and small animals
              thrive in Fernie&apos;s big mountain lifestyle.
            </p>
            <div className="animate-rise animate-rise-4 mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/eat">
                Explore the food
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="/adventure-gear" variant="light">
                Adventure gear
              </ButtonLink>
            </div>

            <dl className="animate-rise animate-rise-4 mt-12 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-moss">
                  Open
                </dt>
                <dd className="text-sm font-medium text-pine">7 days a week</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-moss">
                  Serving Fernie since
                </dt>
                <dd className="text-sm font-medium text-pine">
                  {site.established}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-moss">
                  Find us
                </dt>
                <dd className="text-sm font-medium text-pine">
                  {site.address.street}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ───────────── Value props ───────────── */}
      <section className="container-page -mt-14 relative z-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-line bg-cream p-6 shadow-card"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-moss/15 text-forest">
                <CheckIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-pine">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── Intro / story ───────────── */}
      <section className="container-page py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Our shop</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-pine md:text-5xl">
              A pet store run by people who live the mountain life.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              We&apos;re a small team of passionate animal lovers working to
              build a strong, healthy pet community here in Fernie. We&apos;re
              always eager to learn and share what we know — and our goal is to
              build real connections with the pet owners we serve.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Everything we stock supports an active, holistic lifestyle: whole-
              food nutrition, smart supplements, and gear that&apos;s ready for
              the trail.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="secondary">
                Meet the team
              </ButtonLink>
              <ButtonLink href="/find-us" variant="ghost">
                Visit the store
              </ButtonLink>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line bg-pine shadow-lift">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/shop-meadow-dogs.png"
                  alt="Two German shepherds resting in a wildflower meadow below the Fernie mountains"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine/85 via-pine/40 to-transparent p-7">
                  <p className="font-display text-2xl text-cream">
                    “Build strong connections with pet owners — and always keep
                    learning.”
                  </p>
                  <p className="mt-2 text-sm font-medium text-sage">
                    — The Barkside ethos
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -left-5 -top-5 hidden h-20 w-20 items-center justify-center rounded-2xl bg-amber text-white shadow-card sm:flex">
              <PawIcon className="h-9 w-9" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Shop categories ───────────── */}
      <section className="relative bg-bone py-24">
        <RidgeDivider className="absolute -top-[1px] left-0 w-full text-bone" flip />
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <Eyebrow>Eat well</Eyebrow>
              <h2 className="mt-4 text-4xl font-semibold text-pine md:text-5xl">
                Nutrition for every member of the pack.
              </h2>
              <p className="mt-5 text-lg text-muted">
                Browse our shelves by category. Each one is hand-picked for
                whole-food quality — and backed by people happy to help you
                choose.
              </p>
            </div>
            <ButtonLink href="/eat" variant="ghost" className="shrink-0">
              View all food <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/eat/${c.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-cream p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span
                  className={`absolute left-0 top-0 h-1.5 w-full ${accentBar[c.accent]}`}
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-moss">
                    {c.pet}
                  </span>
                  <ArrowRightIcon className="h-5 w-5 text-muted transition-all group-hover:translate-x-1 group-hover:text-amber-deep" />
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-pine">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {c.short}
                </p>
                <p className="mt-5 text-xs font-medium text-muted/80">
                  {c.brands.length}+ trusted brands
                </p>
              </Link>
            ))}

            <Link
              href="/adventure-gear"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-pine p-7 text-cream shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <SparkIcon className="h-7 w-7 text-amber" />
              <div>
                <h3 className="mt-4 text-2xl font-semibold text-cream">
                  Adventure Gear
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">
                  Kennels, harnesses, coats and beds from specialist makers
                  built for the backcountry.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber">
                  Gear up <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Hours + visit CTA ───────────── */}
      <section className="container-page py-24">
        <div className="overflow-hidden rounded-3xl border border-line bg-pine text-cream shadow-lift">
          <div className="grid gap-0 md:grid-cols-2">
            <div className="p-9 md:p-12">
              <Eyebrow tone="cream">Come say hi</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold text-cream md:text-4xl">
                Open seven days a week.
              </h2>
              <p className="mt-4 max-w-md text-sage">
                Pop in for tailored advice, special orders, or just to let the
                dog say hello. We&apos;re right downtown on 2nd Avenue.
              </p>

              <div className="mt-8 space-y-4">
                {hoursSummary.map((h) => (
                  <div
                    key={h.label}
                    className="flex items-center justify-between border-b border-white/10 pb-3"
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-cream">
                      <ClockIcon className="h-4 w-4 text-amber" />
                      {h.label}
                    </span>
                    <span className="text-sm text-sage">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonAnchor href={site.phoneHref} variant="primary">
                  <PhoneIcon className="h-4 w-4" />
                  {site.phoneDisplay}
                </ButtonAnchor>
                <ButtonLink href="/contact" variant="light">
                  Contact us
                </ButtonLink>
              </div>
            </div>

            <div className="relative min-h-80 border-t border-white/10 md:min-h-full md:border-l md:border-t-0">
              <MapEmbed className="absolute inset-0 h-full min-h-80 w-full border-0" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
