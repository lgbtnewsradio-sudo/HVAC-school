import Link from "next/link";
import { Logo } from "./logo";
import { LinkButton } from "./ui";
import { BRAND } from "@/lib/brand";

const NAV = [
  ["/#paths", "Learning paths"],
  ["/#tools", "Simulator & tools"],
  ["/#certs", "Certifications"],
  ["/pricing", "Pricing"],
] as const;

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy-900">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3.5 sm:px-6">
        <Logo tone="light" sub />
        <nav aria-label="Site" className="ml-auto hidden items-center gap-8 text-[15px] font-semibold text-brand-100 lg:flex">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className="focus-ring rounded whitespace-nowrap transition-colors hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2.5 lg:ml-8">
          {signedIn ? (
            <LinkButton href="/dashboard" size="sm" className="h-10 px-4">Go to dashboard</LinkButton>
          ) : (
            <>
              <Link href="/login" className="focus-ring inline-flex h-10 items-center whitespace-nowrap rounded-lg px-2 sm:border sm:border-white/70 sm:px-4 text-sm font-bold text-white transition-colors hover:bg-white/10">
                Log in
              </Link>
              <LinkButton href="/register" size="sm" className="h-10 whitespace-nowrap px-4">Get started</LinkButton>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 py-12 text-sm text-brand-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr_1.6fr]">
        <div>
          <Logo tone="light" sub />
          <p className="mt-4 max-w-xs text-[#b9c9de]">{BRAND.tagline}</p>
        </div>
        <div className="flex flex-col gap-2.5">
          <Link href="/pricing" className="focus-ring w-fit rounded hover:text-white">Pricing</Link>
          <Link href="/safety" className="focus-ring w-fit rounded hover:text-white">Safety & disclaimer</Link>
          <Link href="/privacy" className="focus-ring w-fit rounded hover:text-white">Privacy</Link>
          <Link href="/terms" className="focus-ring w-fit rounded hover:text-white">Terms</Link>
        </div>
        <div className="space-y-3 text-xs leading-relaxed text-[#9fb3cc]">
          <p>
            {BRAND.name} is educational software and is not affiliated with or endorsed by the EPA, NATE, HVAC Excellence, ACCA, ASHRAE, ESCO Group, or OSHA. Practice exams are not official certifications. Always follow manufacturer instructions, applicable codes and your employer&apos;s safety procedures.
          </p>
          <p>
            Photographs from Wikimedia Commons: <PhotoCredits />
          </p>
        </div>
      </div>
    </footer>
  );
}

export const PHOTOS = {
  rooftop: { src: "/photos/rooftop-units.jpg", page: "https://commons.wikimedia.org/wiki/File:Rooftop_Packaged_Units.JPG", credit: "P199", license: "public domain" },
  condenser: { src: "/photos/condenser.jpg", page: "https://commons.wikimedia.org/wiki/File:Condenser_unit_for_central_air_conditioning.JPG", credit: "H Padleckas", license: "CC BY-SA 3.0, cropped" },
  lines: { src: "/photos/refrigerant-lines.jpg", page: "https://commons.wikimedia.org/wiki/File:Aging_Condenser_Unit_of_a_Split_Air_Conditioning_System_(7547606426).jpg", credit: "Chris Hunkeler", license: "CC BY-SA 2.0" },
  board: { src: "/photos/control-board.jpg", page: "https://commons.wikimedia.org/wiki/File:Control_circuit_in_household_HVAC_unit.jpg", credit: "Idahoprogrammer", license: "CC BY-SA 4.0" },
} as const;

function PhotoCredits() {
  const list = Object.values(PHOTOS);
  return (
    <>
      {list.map((p, i) => (
        <span key={p.src}>
          <a href={p.page} className="underline decoration-white/30 underline-offset-2 hover:text-white" rel="noopener noreferrer" target="_blank">
            {p.credit}
          </a>{" "}
          ({p.license}){i < list.length - 1 ? ", " : "."}
        </span>
      ))}
    </>
  );
}
