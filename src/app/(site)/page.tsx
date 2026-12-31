import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Gamepad2,
  GitBranch,
  GraduationCap,
  MonitorPlay,
  RefreshCw,
  ShieldCheck,
  Trophy,
  Wrench,
} from "lucide-react";
import { LEVELS } from "@/content/levels";
import { BASE_CURRICULUM } from "@/content";
import { GAME_INFO } from "@/engine/games";
import { SCENARIOS } from "@/engine/sim/scenarios";
import { CERT_TRACKS } from "@/content/cert";
import { BADGES } from "@/engine/achievements";
import { LinkButton, Pill } from "@/components/ui";
import { Icon } from "@/components/icon";
import { CycleExplorer } from "@/components/widgets";
import { PHOTOS } from "@/components/site-chrome";

const PATHS = [
  { tag: "Beginner", tagClass: "bg-ok-500", title: "HVAC Fundamentals", text: "Build a solid foundation in heat, pressure, components and the refrigeration cycle.", levels: [1, 2, 3], photo: PHOTOS.condenser },
  { tag: "Intermediate", tagClass: "bg-brand-600", title: "System Service & Troubleshooting", text: "Electrical, airflow, heating and installation skills for real service work.", levels: [4, 5, 6, 7], photo: PHOTOS.lines },
  { tag: "Advanced", tagClass: "bg-[#6d3fd6]", title: "Advanced HVAC Systems", text: "Repair, advanced diagnostics and the habits of a professional technician.", levels: [8, 9, 10], photo: PHOTOS.board },
];

const FEATURES = [
  { icon: GraduationCap, label: "EPA 608 certification prep" },
  { icon: MonitorPlay, label: "HVAC troubleshooting simulator" },
  { icon: GitBranch, label: "Wiring diagrams & schematics" },
  { icon: RefreshCw, label: "Refrigeration cycle visualization" },
  { icon: ClipboardCheck, label: "Practice quizzes & exams" },
  { icon: Calculator, label: "PT chart calculator" },
];

function pathStats(levelNumbers: number[]) {
  const lessons = LEVELS.filter((l) => levelNumbers.includes(l.number)).flatMap((l) => BASE_CURRICULUM.lessonsByLevel.get(l.id) ?? []);
  const minutes = lessons.reduce((n, l) => n + (l.minutes ?? 0), 0);
  return { lessons: lessons.length, hours: Math.max(1, Math.round(minutes / 60)) };
}

export const metadata = { alternates: { canonical: "/" } };

export default function Landing() {
  const lessonCount = BASE_CURRICULUM.lessons.length;
  const questionCount = BASE_CURRICULUM.questions.size;
  const epaTracks = CERT_TRACKS.filter((t) => t.id.startsWith("epa"));
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-900">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]">
          <Image src={PHOTOS.rooftop.src} alt="Packaged HVAC units on a commercial roof" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/85 to-navy-900/60 lg:from-navy-900 lg:via-navy-900/30 lg:to-navy-900/0" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:pb-20 lg:pt-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-100">
              Online HVAC training <span className="h-0.5 w-12 bg-brand-500" aria-hidden />
            </div>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-[54px]">
              Learn HVAC. Build real skills. Get certified.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#dbe6f3]">
              Hands-on online training for new and working HVAC technicians, from the fundamentals to advanced troubleshooting and EPA 608 prep.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/register" size="lg" className="px-7">
                Start learning free <ArrowRight size={18} />
              </LinkButton>
              <Link href="#paths" className="focus-ring inline-flex h-14 items-center justify-center rounded-lg border-2 border-white/80 px-7 font-bold text-white transition-colors hover:bg-white/10">
                Browse learning paths
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-white">
              {["Self-paced lessons", "Real service-call simulator", "Certification prep"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={18} className="text-brand-200" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section aria-label="What's included" className="border-b border-line bg-surface">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 md:grid-cols-3 lg:grid-cols-6">
          {FEATURES.map(({ icon: I, label }, i) => (
            <li key={label} className={`flex items-center gap-3 py-5 lg:px-4 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
              <I size={34} strokeWidth={1.7} className="shrink-0 text-brand-700" aria-hidden />
              <span className="text-[15px] font-bold leading-snug text-fg">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Learning paths */}
      <section id="paths" className="scroll-mt-20 bg-canvas py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-[34px]">Structured learning paths</h2>
              <p className="mt-2 text-lg text-muted">Follow a clear, step-by-step path from beginner to professional technician.</p>
            </div>
            <Link href="/learn" className="focus-ring inline-flex items-center gap-1.5 rounded font-bold text-brand-700 hover:underline">
              View all {LEVELS.length} levels <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PATHS.map((p) => {
              const s = pathStats(p.levels);
              return (
                <Link key={p.title} href="/learn" className="glass focus-ring group relative flex min-h-[200px] flex-col overflow-hidden rounded-xl transition-shadow hover:shadow-lg">
                  <div className="absolute inset-y-0 right-0 w-1/2">
                    <Image src={p.photo.src} alt="" fill sizes="(min-width: 1024px) 18vw, 50vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent" />
                  </div>
                  <div className="relative flex-1 p-6 pr-[38%]">
                    <span className={`inline-block rounded px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white ${p.tagClass}`}>{p.tag}</span>
                    <h3 className="mt-3 font-display text-[22px] font-extrabold leading-tight tracking-tight text-fg">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-snug text-fg-2">{p.text}</p>
                  </div>
                  <div className="relative flex items-center gap-4 border-t border-line bg-surface px-6 py-3.5 text-sm font-semibold text-fg-2">
                    <span className="flex items-center gap-2"><BookOpen size={18} className="text-brand-700" aria-hidden /> Levels {p.levels[0]}–{p.levels[p.levels.length - 1]}</span>
                    <span className="h-4 w-px bg-line-strong" aria-hidden />
                    <span>{s.lessons} lessons</span>
                    <span className="h-4 w-px bg-line-strong" aria-hidden />
                    <span className="flex items-center gap-1.5"><Clock size={15} aria-hidden /> ~{s.hours} hr</span>
                    <span className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-navy-900 text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={16} aria-hidden />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Tools */}
          <div id="tools" className="mt-6 grid scroll-mt-20 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <ToolCard href="#certs" title="EPA 608 certification prep" text={`Practice exams for ${epaTracks.map((t) => t.title.replace(/^EPA Section 608 — /, "").replace(/ \(.*\)$/, "")).join(", ")}.`}>
              <div className="grid h-14 w-14 place-items-center rounded-full border-[3px] border-brand-700 bg-navy-900 text-center leading-none text-white">
                <div>
                  <div className="text-[9px] font-extrabold">EPA</div>
                  <div className="font-display text-lg font-extrabold">608</div>
                </div>
              </div>
            </ToolCard>
            <ToolCard href="#simulator" title="Troubleshooting simulator" text={`${SCENARIOS.length} real-world service calls that build your diagnostic skills.`} icon={MonitorPlay} />
            <ToolCard href="#cycle" title="Refrigeration cycle visualizer" text="See how the refrigeration cycle works, step by step, with live flow." icon={RefreshCw} />
            <ToolCard href="#games" title="Wiring diagrams & schematics" text="Read ladder diagrams, wire terminals and trace faults with a meter." icon={GitBranch} />
            <ToolCard href="#certs" title="Practice quizzes & exams" text={`${questionCount}+ questions with explanations, from lesson quizzes to timed finals.`} icon={ClipboardCheck} />
          </div>
        </div>
      </section>

      {/* Simulator */}
      <section id="simulator" className="scroll-mt-20 border-y border-line bg-surface py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-[34px]">Run real service calls before you touch real equipment</h2>
            <p className="mt-3 text-lg text-muted">Talk to the customer, inspect the thermostat, filter, air handler, condenser and panel, then pick your tools. Every reading comes from the simulated system&apos;s actual condition.</p>
            <ul className="mt-6 space-y-3">
              {[
                "Multimeter, clamp meter, manifold gauges, temperature probes, static pressure meter and leak detector",
                "Lockout/tagout, verifying zero voltage and discharging capacitors are part of the score",
                "Graded on your process (evidence before repairs), not just the final answer",
                "A debrief on why the fault is right and why the alternatives are less likely",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-fg-2">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-ok-500" size={20} aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <LinkButton href="/register" size="lg" className="mt-8">
              Take your first service call <ArrowRight size={18} />
            </LinkButton>
          </div>
          <div className="screen rounded-xl p-5 font-mono text-sm shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-sans font-bold text-fg">Service ticket #2187</span>
              <Pill tone="heat">in progress</Pill>
            </div>
            <div className="rounded-lg bg-surface-2 p-3 font-sans text-fg-2">&ldquo;My air conditioner runs all day, but my house never gets cool.&rdquo;</div>
            <div className="mt-3 space-y-2">
              {[
                ["Manometer: total external static", "1.05 in. w.c.", "text-bad-700"],
                ["Manometer: filter pressure drop", "0.62 in. w.c.", "text-bad-700"],
                ["Gauges: suction pressure", "92 psig (27.4 °F sat)", "text-brand-700"],
                ["Probe: suction line", "30 °F (SH ≈ 3 °F)", "text-brand-700"],
              ].map(([k, v, c]) => (
                <div key={k} className="flex flex-wrap items-center justify-between gap-x-3 rounded-md border border-line px-3 py-2">
                  <span className="text-muted">{k}</span>
                  <span className={`font-bold ${c}`}>{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-ok-200 bg-ok-50 p-3 font-sans text-sm text-ok-800">
              <b>Debrief:</b> low airflow froze the coil. Low superheat rules out undercharge. Replace filter, thaw, then verify charge.
            </div>
          </div>
        </div>
      </section>

      {/* Cycle explorer */}
      <section id="cycle" className="scroll-mt-20 bg-canvas py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-[34px]">Try it: the refrigeration cycle</h2>
            <p className="mt-3 text-lg text-muted">Tap a component to see what the refrigerant is doing there. Every lesson is built like this: one idea, a diagram you can touch, then practice.</p>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
              {[
                [String(lessonCount), "lessons"],
                [`${questionCount}+`, "practice questions"],
                [String(SCENARIOS.length), "field service calls"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-extrabold text-navy-900">{n}</dd>
                  <dd className="text-sm text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="glass rounded-xl p-4">
            <CycleExplorer />
          </div>
        </div>
      </section>

      {/* Games */}
      <section id="games" className="scroll-mt-20 border-y border-line bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Gamepad2 className="text-brand-700" size={30} aria-hidden />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-[34px]">{GAME_INFO.length} training games</h2>
          </div>
          <p className="mt-2 text-lg text-muted">Short, replayable drills for parts, wiring, gauges and diagnosis.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GAME_INFO.map((g) => (
              <li key={g.id} className="flex items-center gap-3 rounded-lg border border-line bg-canvas p-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name={g.icon} />
                </span>
                <span>
                  <span className="block font-bold text-fg">{g.title}</span>
                  <span className="block text-sm text-muted">{g.tagline}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certs, rewards, safety */}
      <section id="certs" className="mx-auto grid max-w-7xl scroll-mt-20 gap-6 px-4 py-16 sm:px-6 lg:grid-cols-3">
        <div className="glass rounded-xl p-6">
          <GraduationCap className="text-brand-700" size={30} aria-hidden />
          <h3 className="mt-3 font-display text-xl font-extrabold text-fg">Certification prep</h3>
          <p className="mt-2 text-muted">Timed practice exams with explanations for:</p>
          <ul className="mt-3 space-y-1.5 text-[15px] text-fg-2">
            {CERT_TRACKS.map((t) => (
              <li key={t.id} className="flex gap-2">
                <Check size={17} className="mt-0.5 shrink-0 text-brand-600" aria-hidden /> {t.title}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-subtle">Practice only, not an official certification. Not affiliated with any certifying body.</p>
        </div>
        <div className="glass rounded-xl p-6">
          <Trophy className="text-volt-700" size={30} aria-hidden />
          <h3 className="mt-3 font-display text-xl font-extrabold text-fg">Rewards for doing it right</h3>
          <p className="mt-2 text-muted">XP, ranks, streaks and {BADGES.length} badges. Guessing and unsafe shortcuts earn nothing; evidence-based diagnosis and safety earn the most.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {BADGES.slice(0, 6).map((b) => (
              <Pill key={b.id} tone="volt">{b.title}</Pill>
            ))}
          </div>
        </div>
        <div className="glass rounded-xl p-6">
          <ShieldCheck className="text-ok-500" size={30} aria-hidden />
          <h3 className="mt-3 font-display text-xl font-extrabold text-fg">Safety built in</h3>
          <p className="mt-2 text-muted">Shock and arc hazards, capacitor discharge, lockout/tagout, refrigerant handling and EPA rules, brazing fire prevention, carbon monoxide, PPE and ladder safety are taught and enforced in every simulation.</p>
          <p className="mt-3 text-sm text-subtle">This is training software, not authorization to perform hazardous work. Work on real equipment under qualified supervision.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-[34px]">Your first lesson takes 6 minutes.</h2>
            <p className="mt-2 text-lg text-brand-100">Start with Level 1 today. No experience, no tools, no credit card.</p>
          </div>
          <LinkButton href="/register" size="lg" className="shrink-0 px-8">
            Create your free account <ArrowRight size={18} />
          </LinkButton>
        </div>
      </section>
    </div>
  );
}

function ToolCard({ href, title, text, icon: I, children }: { href: string; title: string; text: string; icon?: typeof Wrench; children?: React.ReactNode }) {
  return (
    <Link href={href} className="glass focus-ring group flex gap-3 rounded-xl p-4 transition-shadow hover:shadow-lg">
      <div className="shrink-0">
        {children ?? (
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-700">
            {I && <I size={30} strokeWidth={1.7} aria-hidden />}
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-base font-extrabold leading-tight text-fg">{title}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-muted">{text}</p>
        <ArrowRight size={16} className="mt-auto self-end pt-1 text-fg transition-transform group-hover:translate-x-0.5" aria-hidden />
      </div>
    </Link>
  );
}
