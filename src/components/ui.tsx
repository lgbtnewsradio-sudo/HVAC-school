import NextLink from "next/link";
import { clsx } from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success" | "heat";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
  secondary: "bg-surface text-fg hover:bg-surface-2 border border-line-strong",
  ghost: "text-fg-2 hover:text-fg hover:bg-surface-2",
  danger: "bg-bad-500 text-white hover:bg-bad-700",
  success: "bg-ok-500 text-white hover:bg-ok-700",
  heat: "bg-heat-500 text-white hover:bg-heat-700",
};
const SIZES = { sm: "h-9 px-3 text-sm", md: "h-11 px-5 text-[15px]", lg: "h-14 px-7 text-base" };

export function buttonClass(variant: Variant = "primary", size: keyof typeof SIZES = "md", extra?: string) {
  return clsx(
    "focus-ring inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-[background-color,color,border-color,transform] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none",
    VARIANTS[variant],
    SIZES[size],
    extra,
  );
}

export function Button({ variant = "primary", size = "md", className, ...p }: ComponentProps<"button"> & { variant?: Variant; size?: keyof typeof SIZES }) {
  return <button {...p} className={buttonClass(variant, size, className)} />;
}

export function LinkButton({ variant = "primary", size = "md", className, ...p }: ComponentProps<typeof NextLink> & { variant?: Variant; size?: keyof typeof SIZES }) {
  return <NextLink {...p} className={buttonClass(variant, size, className)} />;
}

export function Card({ className, children, ...p }: ComponentProps<"div">) {
  return (
    <div {...p} className={clsx("glass rounded-2xl p-5", className)}>
      {children}
    </div>
  );
}

export function Pill({ children, tone = "slate", className }: { children: ReactNode; tone?: "slate" | "cool" | "heat" | "ok" | "bad" | "volt" | "pro"; className?: string }) {
  const tones = {
    slate: "bg-surface-2 text-fg-2 border-line",
    cool: "bg-brand-50 text-brand-700 border-brand-200",
    heat: "bg-heat-50 text-heat-700 border-heat-200",
    ok: "bg-ok-50 text-ok-700 border-ok-200",
    bad: "bg-bad-50 text-bad-700 border-bad-200",
    volt: "bg-volt-50 text-volt-700 border-volt-200",
    pro: "bg-navy-900 text-white border-navy-900",
  };
  return <span className={clsx("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}

export function Progress({ value, className, color = "bg-brand-500", label }: { value: number; className?: string; color?: string; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={clsx("h-2.5 w-full overflow-hidden rounded-full bg-surface-3", className)} role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={clsx("h-full w-full rounded-full origin-left transition-transform duration-700", color)} style={{ transform: `scaleX(${v / 100})` }} />
    </div>
  );
}

export function Ring({ value, size = 64, stroke = 7, color = "var(--color-brand-500)", children }: { value: number; size?: number; stroke?: number; color?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--color-surface-3)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * v) / 100} style={{ transition: "stroke-dashoffset 0.8s" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-sm font-bold">{children}</div>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, children, className }: { eyebrow?: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={clsx("mb-6", className)}>
      {eyebrow && <div className="mb-1 text-sm font-semibold text-brand-700">{eyebrow}</div>}
      <h1 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">{title}</h1>
      {children && <p className="mt-2 max-w-2xl text-muted">{children}</p>}
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong p-8 text-center">
      <div className="font-semibold text-fg">{title}</div>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </div>
  );
}

export function Notice({ tone = "cool", title, children }: { tone?: "cool" | "heat" | "bad" | "ok" | "volt"; title?: string; children: ReactNode }) {
  const tones = {
    cool: "border-brand-200 bg-brand-50 text-brand-700",
    heat: "border-heat-200 bg-heat-50 text-heat-800",
    bad: "border-bad-200 bg-bad-50 text-bad-800",
    ok: "border-ok-200 bg-ok-50 text-ok-800",
    volt: "border-volt-200 bg-volt-50 text-volt-800",
  };
  return (
    <div className={clsx("rounded-xl border p-4 text-sm leading-relaxed", tones[tone])} role={tone === "bad" ? "alert" : undefined}>
      {title && <div className="mb-1 font-bold">{title}</div>}
      {children}
    </div>
  );
}
