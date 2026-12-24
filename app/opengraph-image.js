import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Mod Vault: Minecraft mods by BadutZY";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#000", color: "#fff", border: "16px solid #fff" }}>
        <div style={{ fontSize: 150 }}>Mod Vault</div>
        <div style={{ fontSize: 42, color: "#e0700f" }}>Minecraft mods by BadutZY</div>
      </div>
    ),
    size,
  );
}