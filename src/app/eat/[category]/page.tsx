import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow, BrandPills } from "@/components/bits";
import { MountainScene, RidgeDivider } from "@/components/scenery";
import { ArrowRightIcon, CheckIcon, SparkIcon } from "@/components/icons";
import { categories, getCategory } from "@/lib/catalog";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Not found" };
  return {
    title: `${cat.title} — ${cat.pet} ${cat.kind}`,
    description: `${cat.short} Shop ${cat.title.toLowerCase()} brands at Barkside Pets in Fernie, BC.`,
  };
}

const accent: Record<string, { bar: string; soft: string; text: string }> = {
  forest: { bar: "bg-forest", soft: "bg-forest/10", text: "text-forest" },
  sky: { bar: "bg-sky", soft: "bg-sky/10", text: "text-sky-deep" },
  amber: { bar: "bg-amber", soft: "bg-amber/10", text: "text-amber-deep" },
};

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const a = accent[cat.accent];
  const related = categories.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <section className="relative overflow-hidden">
        <MountainScene className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/45 to-paper" />
        <div className="container-page relative py-16 md:py-24">
          <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-muted">
            <Link href="/eat" className="hover:text-amber-deep">
              Eat
            </Link>
            <span className="text-line">/</span>
            <span className="text-pine">{cat.title}</span>
          </nav>
          <div className="max-w-2xl">
            <Eyebrow tone={cat.accent === "sky" ? "sky" : cat.accent === "amber" ? "amber" : "moss"}>
              {cat.pet} · {cat.kind}
            </Eyebrow>
            <h1 className="mt-5 text-balance text-5xl font-semibold text-pine md:text-6xl">
              {cat.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {cat.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            {/* Featured */}
            <Eyebrow tone="moss">Featured on our shelves</Eyebrow>
            <div className="mt-6 space-y-5">
              {cat.featured.map((f) => (
                <article
                  key={f.name}
                  className="relative overflow-hidden rounded-2xl border border-line bg-cream p-7 shadow-soft"
                >
                  <span className={`absolute left-0 top-0 h-full w-1.5 ${a.bar}`} />
                  <div className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${a.soft} ${a.text}`}>
                      <SparkIcon className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-semibold text-pine">
                      {f.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {f.blurb}
                  </p>
                </article>
              ))}
            </div>

            {/* Brands */}
            <div className="mt-12">
              <Eyebrow tone="moss">
                {cat.kind === "Supplies" ? "What we carry" : "Brands we stock"}
              </Eyebrow>
              <p className="mt-3 max-w-2xl text-muted">{cat.philosophy}</p>
              <div className="mt-6">
                <BrandPills brands={cat.brands} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-line bg-cream p-7 shadow-soft">
              <h3 className="text-lg font-semibold text-pine">
                Need a hand choosing?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our team helps you match nutrition to your pet&apos;s age,
                activity and any sensitivities. We&apos;re happy to walk you
                through transitions and rotations.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-pine">
                {[
                  "Personalised, no-pressure advice",
                  "Special orders for missing brands",
                  "Guidance on raw transitions",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-2.5">
                <ButtonLink href="/contact" className="w-full">
                  Ask a question
                </ButtonLink>
                <ButtonLink href="/find-us" variant="ghost" className="w-full">
                  Visit the store
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-2xl bg-pine p-7 text-cream shadow-card">
              <h3 className="text-lg font-semibold text-cream">
                Explore more food
              </h3>
              <ul className="mt-4 space-y-1">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/eat/${r.slug}`}
                      className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-sage transition-colors hover:bg-white/5 hover:text-cream"
                    >
                      {r.title}
                      <ArrowRightIcon className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative bg-bone py-20">
        <RidgeDivider className="absolute -top-[1px] left-0 w-full text-bone" flip />
        <div className="container-page flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-xl text-3xl font-semibold text-pine md:text-4xl">
            Come talk {cat.pet.toLowerCase()} nutrition with us
          </h2>
          <p className="max-w-lg text-muted">
            Pop into the shop on 2nd Avenue or give us a call — we love geeking
            out about whole-food diets.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            <ButtonLink href="/eat" variant="ghost">
              All food categories
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
