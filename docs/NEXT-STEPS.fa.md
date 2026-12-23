# وضعیت و اقدامات باقی‌مانده

## انجام‌شده
- افزودن `@types/react` و فعال‌کردن `strict`
- خواندن امن تاریخچه، صفحه‌ی خطا، پاک‌سازی فقط کلیدهای برنامه
- اصلاح `Enter` هنگام IME، برچسب‌های دسترس‌پذیری، کاهش حرکت
- CSP در build، ESLint، Vitest

## کارهای شما
- [ ] ساخت PR از `feat/rag-provider-upgrade` به `main`
- [ ] افزودن سه خط زیر در انتهای `.github/workflows/ci.yml`، به‌جای `npx tsc --noEmit`:
      `- run: npm run typecheck` ، `- run: npm run lint` ، `- run: npm test`
- [ ] آزمایش نسخه‌ی build در مرورگر و بررسی خطای CSP در کنسول
- [ ] حذف شاخه‌ی `upload`
- [ ] در دسترس گذاشتن کد سرور `/api/mahdiyar`
- [ ] تهیه‌ی دیتاست دینی با مجوز مکتوب (متن، URL، تاریخ بررسی)

## کارهای فنی انجام‌نشده
- رفع هشدارهای lint
- بازبینی صفحه‌های Proposal و Preview
- تست E2E و axe
- نمایش Markdown و استناد دینی (اکنون فقط منابع `/tools` و `/products` پذیرفته می‌شوند)
- README کامل
- سمت سرور: دیتابیس، احراز هویت، rate limit، SSE، RAG، eval و استقرار
