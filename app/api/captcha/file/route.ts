import { createCaptchaFile } from "@/library/fileCaptchaStore";
import { NextResponse } from "next/server";
import { generateCaptchaSvg } from "../../_utils/generateCaptchaSvg";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function randomText(len = 4) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export async function POST() {
  const text = randomText(4);
  const captchaId = crypto.randomUUID();

  await createCaptchaFile(captchaId, text);
  const svg = generateCaptchaSvg(text);

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Captcha-Id": captchaId,
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    },
  });
}
