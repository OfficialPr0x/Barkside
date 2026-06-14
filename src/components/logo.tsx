import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
  withWordmark?: boolean;
  image?: boolean;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 132 44"
      className={className}
      role="img"
      aria-label="Barkside Pets logo mark"
    >
      {/* Tile 1 — green with white dog */}
      <g>
        <rect x="0" y="0" width="42" height="44" rx="7" fill="var(--color-moss)" />
        <path
          d="M14 32c-1-5 0-9 2-12-2-1-3-3-3-5 2 1 4 1 5 2 1-2 3-3 5-3 3 0 5 2 6 5 2 0 4 1 5 3-2 1-4 1-5 1 1 3 1 7 0 11 0 1-1 1-2 1h-2c-1 0-1-1-1-2v-4h-4v4c0 1 0 2-1 2h-2c-1 0-2-1-3-3z"
          fill="#fff"
        />
        <circle cx="22" cy="17" r="1.3" fill="var(--color-moss)" />
      </g>
      {/* Tile 2 — sky with mountains */}
      <g>
        <rect x="45" y="0" width="42" height="44" rx="7" fill="var(--color-sky)" />
        <path d="M48 33l9-15 6 9 4-6 9 12z" fill="#fff" />
        <path d="M55 24l2-3 5 9h-4z" fill="var(--color-sky-deep)" opacity="0.55" />
        <circle cx="78" cy="12" r="4" fill="#fff" opacity="0.85" />
      </g>
      {/* Tile 3 — amber with sitting dog */}
      <g>
        <rect x="90" y="0" width="42" height="44" rx="7" fill="var(--color-amber)" />
        <path
          d="M104 34c-1-4-1-8 0-12-1-1-2-3-1-5 1 1 3 2 4 3 1-2 3-3 5-3s4 1 5 3c2 3 3 8 2 13 0 1-1 1-2 1-1 0-2-1-2-2 0-2 0-4-1-6-1 3-1 6-1 8 0 1-1 1-2 1h-5c-1 0-1-1-2-1z"
          fill="var(--color-pine)"
        />
      </g>
    </svg>
  );
}

export function Logo({
  className,
  variant = "dark",
  withWordmark = true,
  image = false,
}: LogoProps) {
  const wordColor = variant === "light" ? "text-cream" : "text-pine";
  const subColor = variant === "light" ? "text-sage" : "text-moss";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className ?? ""}`}
      aria-label="Barkside Pets — home"
    >
      {image ? (
        <span className="relative block h-10 w-[4.5rem] shrink-0 overflow-hidden rounded-sm">
          <Image
            src="/images/logo.png"
            alt=""
            width={160}
            height={180}
            priority
            aria-hidden
            className="h-[3.5rem] w-auto max-w-none object-left object-top transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </span>
      ) : (
        <LogoMark className="h-10 w-auto shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
      )}
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[1.45rem] font-semibold tracking-tight ${wordColor}`}
          >
            Barkside
          </span>
          <span
            className={`text-[0.62rem] font-semibold uppercase tracking-[0.32em] ${subColor}`}
          >
            Fernie · BC
          </span>
        </span>
      )}
    </Link>
  );
}
