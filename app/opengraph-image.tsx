import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.legalName} — Psicóloga en Recoleta, CABA · Terapia online`;

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(1100px 520px at 88% -10%, rgba(205,124,88,0.22), transparent 60%), radial-gradient(900px 500px at 0% 110%, rgba(47,93,79,0.18), transparent 60%), linear-gradient(135deg, #fbf7f0 0%, #f0e7d8 100%)",
          color: "#25332c",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#2f5d4f",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
              <path d="M12 21v-8.5" stroke="#fbf7f0" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M12 14.5C12 11 9.7 8.4 6 8c-.5 3.6 1.6 6.3 6 6.5z" fill="#e6b894" />
              <path d="M12 12.5C12 8.2 14.8 5 19 4.5c.6 4.3-2 7.7-7 8z" fill="#fbf7f0" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</span>
            <span style={{ fontSize: 17, color: "#a85c39", letterSpacing: 5 }}>
              PSICÓLOGA · {site.matricula}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(47,93,79,0.1)",
              border: "1px solid rgba(47,93,79,0.4)",
              color: "#2f5d4f",
              padding: "8px 18px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 600,
              alignSelf: "flex-start",
              fontFamily: "sans-serif",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: 999, background: "#2f5d4f", display: "flex" }} />
            RECOLETA, CABA · PRESENCIAL U ONLINE
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0 18px",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 1010,
            }}
          >
            <span>Un espacio para</span>
            <span style={{ color: "#a85c39" }}>reencontrarte con vos</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#635a4c", maxWidth: 960, fontFamily: "sans-serif" }}>
            Ansiedad · Pánico · Depresión · Autoestima · Pareja · Duelos · Adolescentes
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "sans-serif" }}>
          <span style={{ fontSize: 30, fontWeight: 700, color: "#2f5d4f" }}>
            {site.phoneDisplay}
          </span>
          <span style={{ display: "flex", fontSize: 22, color: "#635a4c" }}>
            Primera consulta sin cargo · 10+ años
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
