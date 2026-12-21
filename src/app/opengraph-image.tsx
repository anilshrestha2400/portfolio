import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/portfolio";

export const alt = `${personalInfo.name} — ${personalInfo.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["React", "Next.js", "TypeScript", "Node.js", "AI"];
const facts = [
  { value: "5+", label: "years" },
  { value: "15", label: "products shipped" },
  { value: "Remote", label: "worldwide" },
];

/** Loads Inter from Google Fonts as TTF (Satori can't read woff2). */
async function loadInter(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&display=swap`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

/** Social share card shown on LinkedIn, X, WhatsApp, Slack, Facebook… */
export default async function OpengraphImage() {
  const [regular, bold] = await Promise.all([loadInter(400), loadInter(700)]);
  const fonts = [
    ...(regular ? [{ name: "Inter", data: regular, weight: 400 as const, style: "normal" as const }] : []),
    ...(bold ? [{ name: "Inter", data: bold, weight: 700 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#09090b",
          color: "#fafafa",
          fontFamily: fonts.length ? "Inter" : "sans-serif",
          position: "relative",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(129,140,248,0.38) 0%, rgba(192,132,252,0.14) 45%, rgba(9,9,11,0) 70%)",
          }}
        />

        {/* top row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: -1,
              }}
            >
              AS
            </div>
            <div style={{ fontSize: 26, color: "#a1a1aa" }}>Portfolio</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 9999,
              border: "1px solid rgba(52,211,153,0.35)",
              background: "rgba(16,185,129,0.12)",
              color: "#6ee7b7",
              fontSize: 22,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 9999, background: "#34d399" }} />
            Open to remote roles
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {personalInfo.name}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 46,
              fontWeight: 700,
              letterSpacing: -1,
              backgroundImage: "linear-gradient(90deg, #818cf8, #c084fc)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Full Stack Developer
          </div>
          <div style={{ marginTop: 22, fontSize: 28, color: "#a1a1aa", maxWidth: 900, lineHeight: 1.35 }}>
            I build fast, polished web products — SaaS, e-commerce and booking platforms.
          </div>
        </div>

        {/* bottom row */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {stack.map((s) => (
              <div
                key={s}
                style={{
                  padding: "8px 18px",
                  borderRadius: 10,
                  border: "1px solid #27272a",
                  background: "#18181b",
                  color: "#d4d4d8",
                  fontSize: 22,
                }}
              >
                {s}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 36 }}>
            {facts.map((f) => (
              <div key={f.label} style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <div style={{ fontSize: 36, fontWeight: 700 }}>{f.value}</div>
                <div style={{ fontSize: 18, color: "#71717a" }}>{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
