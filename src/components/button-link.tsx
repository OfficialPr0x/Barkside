import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-amber text-white shadow-soft hover:bg-amber-deep hover:shadow-card",
  secondary:
    "bg-pine text-cream hover:bg-forest shadow-soft",
  ghost:
    "bg-transparent text-pine ring-1 ring-inset ring-pine/20 hover:bg-pine/5",
  light:
    "bg-cream/95 text-pine ring-1 ring-inset ring-white/40 hover:bg-white shadow-soft",
};

type BaseProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

const cls = (variant: Variant, className?: string) =>
  `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${styles[variant]} ${className ?? ""}`;

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  ...rest
}: BaseProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={cls(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  href,
  variant = "primary",
  className,
  children,
  ...rest
}: BaseProps & ComponentProps<"a">) {
  return (
    <a href={href} className={cls(variant, className)} {...rest}>
      {children}
    </a>
  );
}
