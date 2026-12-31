import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";

export const alt = `${BRAND.name}: online HVAC training`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #071a33 0%, #0b2545 55%, #12335e 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#1a6fe6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>❄</div>
          <div style={{ fontSize: 36, fontWeight: 800 }}>{BRAND.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.05 }}>Learn HVAC.</div>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.05 }}>Build real skills.</div>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.05, color: "#6fa8f5" }}>Get certified.</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 28, color: "#b4d1fb" }}>
          <span>EPA 608 prep</span><span>·</span><span>Field simulator</span><span>·</span><span>Wiring & refrigeration</span>
        </div>
      </div>
    ),
    size,
  );
}
