import { ButtonLink } from "@/components/button-link";
import { MountainScene, PawIcon } from "@/components/scenery";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <MountainScene className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/55 to-paper" />
      <div className="container-page relative flex flex-col items-center gap-6 py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber text-white shadow-card">
          <PawIcon className="h-8 w-8" />
        </span>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-moss">
          404 — off the trail
        </p>
        <h1 className="max-w-xl text-4xl font-semibold text-pine md:text-5xl">
          Looks like this page wandered off.
        </h1>
        <p className="max-w-md text-muted">
          The page you&apos;re after isn&apos;t here. Let&apos;s get you back on
          the path.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
          <ButtonLink href="/eat" variant="ghost">
            Browse the food
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
