import QRCode from "qrcode";
import { NextResponse } from "next/server";

export async function GET() {
  const svg = await QRCode.toString("https://www.autoequip.shop/", {
    type: "svg",
    margin: 1,
    color: {
      dark: "#0f0f0f",
      light: "#ffffff",
    },
  });

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
