import { ImageResponse } from "next/og";
import { portfolio } from "@/content/portfolio";

export const alt = `${portfolio.profile.name}, ${portfolio.profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview image shown when the site is shared on LinkedIn, Messenger, and similar. */
export default function OpenGraphImage() {
  const { profile, education } = portfolio;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#000000",
        color: "#ffffff",
      }}
    >
      <div style={{ fontSize: 86, letterSpacing: -3 }}>{profile.name}</div>
      <div style={{ marginTop: 20, fontSize: 38, color: "#9cc3ff" }}>{profile.title}</div>
      <div style={{ marginTop: 60, fontSize: 30, color: "#a8a8a8" }}>{education.school}</div>
    </div>,
    size,
  );
}
