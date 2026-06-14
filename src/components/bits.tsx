import type { ReactNode } from "react";
import { LeafIcon } from "./scenery";

export function Eyebrow({
  children,
  className,
  tone = "moss",
}: {
  children: ReactNode;
  className?: string;
  tone?: "moss" | "amber" | "sky" | "cream";
}) {
  const tones = {
    moss: "text-moss",
    amber: "text-amber-deep",
    sky: "text-sky-deep",
    cream: "text-sage",
  };
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${tones[tone]} ${className ?? ""}`}
    >
      <LeafIcon className="h-4 w-4" />
      {children}
    </span>
  );
}

export function BrandPills({ brands }: { brands: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {brands.map((b) => (
        <li
          key={b}
          className="rounded-full border border-line bg-cream px-4 py-2 text-sm font-medium text-pine shadow-soft transition-colors hover:border-moss hover:text-forest"
        >
          {b}
        </li>
      ))}
    </ul>
  );
}
