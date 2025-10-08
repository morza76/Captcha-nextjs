<<<README.md>>>
🛡️ Captcha in Next.js 14 (App Router)
#
## 🌍 Languages
- [🇬🇧 English](#-captcha-in-nextjs-14-app-router-en)
- [🇮🇷 فارسی](#-کپچا-در-نکست-جی‌اس-۱۴-app-router-fa)

---

# 🛡️ Captcha in Next.js 14 (App Router) (EN)

 This project demonstrates how to implement **Captcha** in **Next.js 14 (App Router)** with two different storage approaches:

1. **Redis (Upstash Redis)**
2. **File System (local file-based storage, no external DB)**

---

## 🚀 Features
- Generates captcha as **SVG** (no need for image files)  
- Random noise (lines + dots) for anti-bot protection  
- Captcha expiration: **2 minutes** (TTL = 120s)  
- One-time validation (auto-removal after use)  
- Switchable storage: **Redis** or **File System**

---

## 📂 Project Structure

```bash
captcha-nextjs/
├─ app/
│  ├─ api/
│  │  ├─ captcha/
│  │  │  ├─ redis/route.ts        # Generate captcha (Redis)
│  │  │  └─ file/route.ts         # Generate captcha (File)
│  │  ├─ validate/
 │  │  │  ├─ redis/route.ts        # Validate captcha (Redis)
 │  │  │  └─ file/route.ts         # Validate captcha (File)
 │  │  └─ _utils/
 │  │     └─ generateCaptchaSvg.ts # Shared function for captcha SVG
 │  └─ page.tsx                     # Demo front-end page
 ├─ library/
 │  ├─ redis.ts                     # Upstash Redis client
 │  └─ fileCaptchaStore.ts          # File-based storage
 ├─ data/captchas/                  # Captcha files for File method
 ├─ .env.local                      # Env vars (for Redis)
 ├─ package.json
 └─ README.md
 ```

 ---

 ## ⚙️ Setup

 ### 1. Clone the repo
 ```bash
 git clone https://github.com/<your-username>/captcha-nextjs.git
 cd captcha-nextjs
 ```

 ### 2. Install dependencies
 ```bash
 npm install
 ```

 ### 3. Environment variables (for Redis)
 If you’re using Redis, create a `.env.local` file in project root:

 ```env
 UPSTASH_REDIS_REST_URL="https://your-upstash-url"
 UPSTASH_REDIS_REST_TOKEN="your-upstash-token"
 ```

 Skip this step if you want to use only File System mode.

 ### 4. Run the project
 ```bash
 npm run dev
 ```

 App runs at `http://localhost:3000`.

 ---

 ## 🧩 Usage

 ### Generate Captcha
 - **Redis mode:**  
   ```
   POST /api/captcha/redis
   ```
 - **File mode:**  
   ```
   POST /api/captcha/file
   ```

 Response includes an **SVG image** with a `Captcha-Id` header.  
 This ID must be sent for validation.

 ---

 ### Validate Captcha
 - **Redis mode:**  
   ```
   POST /api/validate/redis
   ```
 - **File mode:**  
   ```
   POST /api/validate/file
   ```

 Request body:
 ```json
 {
   "captchaId": "id from response header",
   "userInput": "text entered by user"
 }
 ```

 Success:
 ```json
 { "success": true }
 ```

 Failure:
 ```json
 { "success": false, "error": "Invalid captcha" }
 ```

 ---

 ## 📌 Redis vs File System

 | Feature         | Redis (Upstash)                       | File System                     |
 |-----------------|---------------------------------------|---------------------------------|
 | Performance     | Faster (in-memory)                    | Slower (disk I/O)               |
 | Scalability     | Suitable for multi-server apps        | Limited to single-server apps   |
 | Requirements    | External service (Upstash Redis)      | No external service needed       |
 | Complexity      | More setup (env vars)                 | Simpler implementation          |

 ---

 ## 🖥️ Demo Frontend (page.tsx)

 A simple page demonstrates captcha generation and validation.  
 You can toggle between:
 - `/api/captcha/redis` + `/api/validate/redis`
 - `/api/captcha/file` + `/api/validate/file`

 ---

 ## 📝 License
 MIT License. Feel free to use in your projects.

 ---

 # کپچا در نکست جی‌اس ۱۴ (App Router) (FA)

 این پروژه یک نمونه کامل برای پیاده‌سازی **کپچا (Captcha)** در فریمورک **Next.js 14 (App Router)** است.  
 هدف اصلی پروژه، ایجاد یک کپچای امن و ساده با دو روش مختلف ذخیره‌سازی است:

 1. **Redis (با استفاده از Upstash Redis)**
 2. **File System (ذخیره به صورت فایل روی سرور، بدون نیاز به دیتابیس خارجی)**

 ---

 ## 🚀 ویژگی‌ها
 - تولید کپچا به صورت **SVG** (بدون نیاز به ذخیره تصویر جداگانه)  
 - شامل **خطوط و نویز تصادفی** برای سخت‌تر شدن شناسایی خودکار  
 - ذخیره کپچا فقط برای **۲ دقیقه** (TTL = 120s)  
 - اعتبارسنجی یکبار مصرف (پس از مصرف حذف می‌شود)  
 - امکان انتخاب بین دو روش ذخیره‌سازی: **Redis** یا **File System**

 ---

 ## 📂 ساختار پوشه‌ها
 (فارسی بقیه بخش‌ها می‌تونه مشابه انگلیسی ادامه پیدا کنه)

 <<<END>>>
