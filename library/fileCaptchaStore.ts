import fs from "fs/promises";
import path from "path";

const BASE_DIR = path.join(process.cwd(), "data", "captchas");
const DEFAULT_TTL_MS = 2 * 60 * 1000; // 2 دقیقه

async function ensureDir() {
  try { await fs.mkdir(BASE_DIR, { recursive: true }); } catch (e) {}
}

function filename(id: string) {
  return path.join(BASE_DIR, `captcha-${id}.json`);
}

// ایجاد کپچا و ذخیره در فایل
export async function createCaptchaFile(id: string, text: string, ttlMs = DEFAULT_TTL_MS) {
  await ensureDir();
  const tmpPath = filename(id) + ".tmp";
  const finalPath = filename(id);
  const payload = { text, expiresAt: Date.now() + ttlMs };
  await fs.writeFile(tmpPath, JSON.stringify(payload), { mode: 0o600 });
  await fs.rename(tmpPath, finalPath); // atomic write
}

// خواندن بدون حذف
export async function readCaptchaFile(id: string): Promise<{ text: string; expiresAt: number } | null> {
  try {
    const raw = await fs.readFile(filename(id), "utf8");
    return JSON.parse(raw);
  } catch { return null; }
}

// consume: خواندن و حذف یکباره
export async function consumeCaptchaFile(id: string): Promise<string | null> {
  const f = filename(id);
  try {
    const raw = await fs.readFile(f, "utf8");
    const obj = JSON.parse(raw);
    await fs.unlink(f).catch(() => {});
    if (obj.expiresAt <= Date.now()) return null;
    return obj.text;
  } catch { return null; }
}

// cleanup فایل‌های منقضی شده
export async function cleanupExpiredFiles() {
  await ensureDir();
  const files = await fs.readdir(BASE_DIR);
  const now = Date.now();
  await Promise.all(files.map(async (name) => {
    if (!name.startsWith("captcha-") || !name.endsWith(".json")) return;
    const p = path.join(BASE_DIR, name);
    try {
      const raw = await fs.readFile(p, "utf8");
      const obj = JSON.parse(raw);
      if (obj.expiresAt <= now) await fs.unlink(p).catch(() => {});
    } catch { await fs.unlink(p).catch(() => {}); }
  }));
}
