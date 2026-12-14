import Link from "next/link";
import { clsx } from "clsx";
import { BRAND } from "@/lib/brand";

/** Snowflake-and-flame mark: heating and cooling in one glyph. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className={className}>
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a} 20 20)`}>
            <path d="M20 3v34" />
            <path d="M15.5 6.5 20 10l4.5-3.5M15.5 33.5 20 30l4.5 3.5" />
          </g>
        ))}
      </g>
      <circle cx="20" cy="20" r="4.2" fill="var(--color-brand-500)" />
    </svg>
  );
}

/** `tone="light"` is for the navy header and footer; `dark` is for light surfaces. */
export function Logo({ href = "/", compact = false, tone = "dark", sub = false, small = false }: { href?: string; compact?: boolean; tone?: "light" | "dark"; sub?: boolean; small?: boolean }) {
  return (
    <Link href={href} className={clsx("focus-ring flex items-center gap-2.5 rounded-lg", tone === "light" ? "text-white" : "text-navy-900")} aria-label={BRAND.name}>
      <LogoMark className={small ? "" : "h-8 w-8 sm:h-9 sm:w-9"} />
      <span className={clsx("leading-none", compact && "hidden sm:inline")}>
        <span className={clsx("block whitespace-nowrap font-display font-extrabold tracking-tight", small ? "text-lg" : "text-lg sm:text-[22px]")}>{BRAND.name}</span>
        {sub && <span className={clsx("mt-1 hidden text-xs font-semibold sm:block", tone === "light" ? "text-brand-100" : "text-subtle")}>Online HVAC training</span>}
      </span>
    </Link>
  );
}
