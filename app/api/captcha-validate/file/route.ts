import { consumeCaptchaFile } from "@/library/fileCaptchaStore";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { captchaId, userInput } = await req.json();

  if (!captchaId || !userInput) {
    return NextResponse.json({ success: false, error: "شناسه کپچا یا ورودی نامعتبر" }, { status: 400 });
  }

  const correct = await consumeCaptchaFile(captchaId);
  if (!correct) return NextResponse.json({ success: false, error: "کپچا منقضی شده" }, { status: 400 });

  if (String(userInput).trim().toUpperCase() !== correct.trim().toUpperCase()) {
    return NextResponse.json({ success: false, error: "کد امنیتی اشتباه است" }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
