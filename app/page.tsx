"use client";

import { useState } from "react";

export default function HomePage() {
  const [captchaSvg, setCaptchaSvg] = useState<string | null>(null);
  const [captchaId, setCaptchaId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [mode, setMode] = useState<"redis" | "file">("file"); // default = file

  async function fetchCaptcha() {
    setResult(null);
    setInput("");
    try {
      const res = await fetch(`/api/captcha/${mode}`, {
        method: "POST",
      });
      const svg = await res.text();
      const id = res.headers.get("Captcha-Id");
      setCaptchaSvg(svg);
      setCaptchaId(id);
    } catch (e) {
      setResult("❌ Error fetching captcha");
    }
  }

  async function validateCaptcha() {
    if (!captchaId) {
      setResult("❌ Please generate captcha first");
      return;
    }
    try {
      const res = await fetch(`/api/validate/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ captchaId, userInput: input }),
      });
      const data = await res.json();
      if (data.success) {
        setResult("✅ Correct captcha!");
      } else {
        setResult("❌ " + data.error);
      }
    } catch (e) {
      setResult("❌ Error validating captcha");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 space-y-6 bg-gray-50">
      <h1 className="text-2xl font-bold">🛡️ Next.js Captcha Demo</h1>

      <div className="flex space-x-4">
        <button
          onClick={() => setMode("file")}
          className={`px-4 py-2 rounded ${
            mode === "file" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          File Mode
        </button>
        <button
          onClick={() => setMode("redis")}
          className={`px-4 py-2 rounded ${
            mode === "redis" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Redis Mode
        </button>
      </div>

      <button
        onClick={fetchCaptcha}
        className="px-6 py-2 bg-green-500 text-white rounded"
      >
        Generate Captcha
      </button>

      {captchaSvg && (
        <div
          className="border p-4 bg-white"
          dangerouslySetInnerHTML={{ __html: captchaSvg }}
        />
      )}

      {captchaId && (
        <div className="flex flex-col items-center space-y-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter captcha"
            className="border px-3 py-2 rounded"
          />
          <button
            onClick={validateCaptcha}
            className="px-6 py-2 bg-indigo-500 text-white rounded"
          >
            Validate
          </button>
        </div>
      )}

      {result && (
        <div
          className={`text-lg font-semibold ${
            result.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {result}
        </div>
      )}
    </div>
  );
}
