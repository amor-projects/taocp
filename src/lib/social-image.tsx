import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

const fredokaFont = readFile(join(process.cwd(), "public/fonts/fredoka-social.ttf")).then(
  (font) => Uint8Array.from(font).buffer,
);

export async function createSocialImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}): Promise<ImageResponse> {
  const font = await fredokaFont;
  const titleSize = title.length > 36 ? 62 : title.length > 24 ? 72 : 86;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: 38,
        backgroundColor: "#f4fafb",
        color: "#1d3340",
        fontFamily: "Fredoka",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "50px 58px",
          overflow: "hidden",
          border: "2px solid #bcd6dc",
          borderRadius: 28,
          backgroundColor: "#ffffff",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 54,
            right: 56,
            width: 176,
            height: 176,
            border: "20px solid #d8effc",
            borderRadius: 32,
            transform: "rotate(12deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 110,
            right: 112,
            width: 80,
            height: 80,
            borderRadius: 24,
            backgroundColor: "#ffc73a",
            transform: "rotate(-12deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 63,
            bottom: 56,
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: "#ff6b5e",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 850 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "#d2f5ea",
              color: "#0a7a5d",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 0.5,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div style={{ maxWidth: 800, color: "#435f6e", fontSize: 28, lineHeight: 1.3 }}>
            {description}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#1d3340",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#2ec9a0" }} />
          TAOCP Companion
          <div style={{ color: "#5a7484", fontSize: 20, fontWeight: 400 }}>
            A playful companion to Volume 1
          </div>
        </div>
      </div>
    </div>,
    {
      ...SOCIAL_IMAGE_SIZE,
      fonts: [{ name: "Fredoka", data: font, style: "normal", weight: 600 }],
    },
  );
}
