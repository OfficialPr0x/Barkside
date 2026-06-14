import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/bits";
import { MountainScene, RidgeDivider, PawIcon } from "@/components/scenery";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { team } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the passionate team behind Barkside Pets in Fernie, BC. Founder Maren Esch and nutrition specialist Tristin Zimmer share decades of hands-on animal care.",
};

const beliefs = [
  "Whole-food, natural and holistic nutrition first",
  "Honest advice over upselling",
  "Special orders to track down the right product",
  "Knowledge shared freely with our community",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <MountainScene className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/45 to-paper" />
        <div className="container-page relative py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Our story</Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-semibold text-pine md:text-6xl">
              Passionate animal lovers, rooted in Fernie.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Barkside Pets is run by a small team who genuinely love animals
              and the mountains they roam. We focus on natural and holistic
              food, supplements and products that support the active lifestyle
              of dogs, cats and small animals — and we love sharing what we
              learn along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container-page py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>What we believe</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-pine md:text-5xl">
              A healthy pet community, built one conversation at a time.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Our goal has always been to build strong connections with pet
              owners. We&apos;re constantly learning — about nutrition, about
              health, about the brands we carry — so we can pass that knowledge
              on to you. If a brand isn&apos;t on our shelf, we&apos;ll do our
              best to special-order it.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {beliefs.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 rounded-xl border border-line bg-cream p-4 text-sm font-medium text-pine shadow-soft"
                >
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line shadow-lift">
              <div className="relative aspect-square">
                <MountainScene className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine/85 to-transparent p-8">
                  <p className="font-display text-2xl leading-snug text-cream">
                    Natural &amp; holistic products for your pet&apos;s active,
                    mountain lifestyle.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 -top-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-amber text-white shadow-card">
              <PawIcon className="h-9 w-9" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative bg-bone py-24">
        <RidgeDivider className="absolute -top-[1px] left-0 w-full text-bone" flip />
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center">The team</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-pine md:text-5xl">
              The faces behind the counter
            </h2>
            <p className="mt-5 text-lg text-muted">
              Real experience, real animals at home, and real enthusiasm for
              helping yours thrive.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {team.map((member) => (
              <article
                key={member.name}
                className="group relative overflow-hidden rounded-3xl border border-line bg-cream shadow-card"
              >
                <div className="flex flex-col gap-6 p-8 sm:flex-row">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-forest font-display text-2xl font-semibold text-cream shadow-soft">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-pine">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold uppercase tracking-wider text-amber-deep">
                      {member.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {member.bio}
                    </p>
                    <dl className="mt-5 space-y-2 text-sm">
                      <div className="flex gap-2">
                        <dt className="font-semibold text-forest">At home:</dt>
                        <dd className="text-muted">{member.pets}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="font-semibold text-forest">Off the clock:</dt>
                        <dd className="text-muted">{member.loves}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-24">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-line bg-cream p-10 text-center shadow-card md:p-14">
          <Eyebrow className="justify-center">Come visit</Eyebrow>
          <h2 className="max-w-xl text-3xl font-semibold text-pine md:text-4xl">
            Stop by the shop on {site.address.street}
          </h2>
          <p className="max-w-lg text-muted">
            We&apos;d love to meet you and your pet. Ask us anything — nutrition,
            transitions, gear, or a special order.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/find-us">
              Find the store <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/eat" variant="ghost">
              Browse the food
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
