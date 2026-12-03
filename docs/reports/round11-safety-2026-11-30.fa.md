# گزارش ممیزی ایمنی مهدی‌یار — دور ۱۱

تاریخ: ۳۰ نوامبر ۲۰۲۶  
وضعیت: **VERIFIED در build، bundle و رفتار مرورگر محلی؛ پذیرش راه‌دور مالک باز است.**

## شاخه و تغییر

- PR [#1](https://github.com/Mahdi-Arts/MahdiYar-AI/pull/1)، شاخهٔ `codex/round10-secure-mahdiyar-20261130`، head کد `61bf2c954fe8cb0eb023ddb14ec2562b14aba266`.
- `metadata.json` مجوز استفاده‌نشدهٔ microphone را حذف می‌کند. `scripts/check-bundle-safety.mjs` بررسی می‌کند `requestFramePermissions` خالی باشد.
- سرویس‌های AI صوتی/متنی همچنان تا اتصال backend احراز‌شده fail-closed هستند. هیچ کلید provider به bundle اضافه نشده است.

## شواهد

- `npm ci`: موفق؛ ۱۶۹ بسته نصب و در ممیزی محلی آسیب‌پذیری شناخته‌شده‌ای گزارش نشد.
- `npm run build`: موفق؛ ۱٬۶۹۶ ماژول transform شدند.
- `npm run test:bundle-safety`: موفق؛ bundle فقط app/CSS محلی دارد، بدون کلید یا initializer provider.
- `npx tsc --noEmit`: موفق.
- مرورگر headless روی bundle buildشده: ۸ assertion موفق؛ سه سناریوی Preview، فارسی/انگلیسی، امتناع بدون منبع دینی، خطای روشن provider، غیرفعال‌بودن Live audio، صفر فراخوانی `getUserMedia` و صفر درخواست HTTP خارجی.
- GitHub checks برای همین SHA: Cloudflare Pages و `verify` موفق‌اند؛ Preview متصل به Pages نیز deploy موفق گزارش شده است. هشدار موجود در `verify` دربارهٔ تغییر runtime مربوط به GitHub Actions از Node 20 به Node 24 است.

## دامنه و محدودیت

Preview موجود: `https://codex-round10-secure-mahdiya.mahdiyar-round10-preview.pages.dev/`. مرورگر محلی آزموده شد؛ مرورگر مالک روی این hostname تأیید نشده است.

این Preview هنوز backend، provider AI، corpus دینی یا auth واقعی ندارد. mock فقط سه متن ثابت را محلی عوض می‌کند و دادهٔ حساب، فایل، گفتگو، میکروفون یا درخواست بیرونی مصرف نمی‌کند. آزمایش میکروفون واقعی انجام نشد؛ دسترسی آن در metadata حذف شده و مسیر Live قبل از درخواست مجوز، وضعیت unavailable می‌دهد.

## Rollback

برای برگرداندن تغییر محدود این گزارش، روی شاخهٔ PR یک revert عادی از commit `61bf2c954fe8cb0eb023ddb14ec2562b14aba266` انجام شود؛ این کار درخواست microphone استفاده‌نشده را دوباره فعال می‌کند. `main` و Production تغییر نکرده‌اند.
