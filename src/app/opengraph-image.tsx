import { ImageResponse } from "next/og";

export const alt = "TideCode — Desenvolvimento web, sistemas e agentes de IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Symbol({ width }: { width: number }) {
  return (
    <svg width={width} height={(width * 100) / 120} viewBox="0 0 120 100" fill="none">
      <defs>
        <linearGradient id="g" x1="30" y1="0" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2152E0" />
          <stop offset=".55" stopColor="#1EC8D8" />
          <stop offset="1" stopColor="#2FD39A" />
        </linearGradient>
      </defs>
      <path d="M2 27 18 3h34L40 27Z" fill="#2F63EE" />
      <path d="M52 3h24v12H70C56 15 46 27 46 43c0 15 10 29 26 29h4v12H66C56 84 48 80 42 73L32 97V40C32 18 40 3 52 3Z" fill="url(#g)" />
      <rect x="80" y="3" width="18" height="5" rx="1.5" fill="#1EC8D8" />
      <rect x="102" y="3" width="16" height="5" rx="1.5" fill="#1EC8D8" />
      <rect x="80" y="11" width="26" height="4" rx="1.5" fill="#1EC8D8" />
      <rect x="80" y="72" width="12" height="4" rx="1.5" fill="#2FD39A" />
      <rect x="96" y="72" width="8" height="4" rx="1.5" fill="#2FD39A" />
      <rect x="84" y="79" width="10" height="5" rx="1.5" fill="#2FD39A" />
      <rect x="98" y="79" width="20" height="5" rx="1.5" fill="#2FD39A" />
    </svg>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "76px 88px",
          background: "linear-gradient(130deg, #070b14 0%, #0b1426 55%, #0b2230 100%)",
          color: "#f4f7fb",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-70px",
            top: "-140px",
            display: "flex",
            width: "640px",
            height: "640px",
            border: "1px solid rgba(30,200,216,.22)",
            borderRadius: "50%",
            boxShadow: "0 0 0 45px rgba(30,200,216,.03), 0 0 0 95px rgba(47,211,154,.02)",
          }}
        />
        <div style={{ position: "relative", display: "flex", width: "720px", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "40px" }}>
            <Symbol width={64} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: "34px", fontWeight: 700, letterSpacing: "-1px" }}>TideCode</div>
              <div style={{ display: "flex", color: "#1EC8D8", fontSize: "13px", letterSpacing: "4px" }}>TECH SOLUTIONS</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px", color: "#8fd9e6", fontSize: "14px", fontWeight: 700, letterSpacing: "2px" }}>
            <span style={{ display: "flex", width: "8px", height: "8px", borderRadius: "50%", background: "#2FD39A" }} />
            EMPRESA DE SOFTWARE · FLORIANÓPOLIS
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "64px", fontWeight: 700, letterSpacing: "-3px", lineHeight: 1.04 }}>
            Tecnologia que transforma
            <span style={{ color: "#1EC8D8" }}>visitas em clientes.</span>
          </div>
          <div style={{ display: "flex", maxWidth: "640px", marginTop: "25px", color: "#a3b1c4", fontSize: "21px", lineHeight: 1.45 }}>
            Sites, sistemas web, produtos digitais e agentes de IA para impulsionar seu negócio.
          </div>
        </div>
        <div style={{ position: "relative", display: "flex", width: "250px", height: "250px", alignItems: "center", justifyContent: "center", border: "1px solid rgba(30,200,216,.35)", borderRadius: "50%", background: "rgba(30,200,216,.05)" }}>
          <Symbol width={170} />
        </div>
        <div style={{ position: "absolute", right: "88px", bottom: "50px", display: "flex", color: "#6f7f95", fontSize: "15px", letterSpacing: "2px" }}>TIDECODE.COM.BR</div>
      </div>
    ),
    { ...size },
  );
}
