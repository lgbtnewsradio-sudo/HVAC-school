const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const BRAND = {
  name: "HVAC Academy",
  tagline: "Learn HVAC like a game. Diagnose like a pro.",
  description:
    "Interactive HVAC training from zero experience to professional diagnostics: bite-size lessons, games, a realistic field simulator and certification prep.",
  // Set NEXT_PUBLIC_SITE_URL once a custom domain is attached; until then use Vercel's production URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelProd ? `https://${vercelProd}` : "http://localhost:3000"),
};
