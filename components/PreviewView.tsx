import React, { useState } from 'react';
import { BookOpen, HelpCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type Scenario = 'support' | 'product' | 'religious';

const scenarios: Record<Scenario, { faTitle: string; enTitle: string; faBody: string; enBody: string; icon: React.ReactNode }> = {
  support: {
    faTitle: 'راهنمای عمومی حساب', enTitle: 'General account help',
    faBody: 'نمونهٔ ساختگی: برای راهنمایی حساب، از بخش حساب در وب‌سایت استفاده کنید. این پیش‌نمایش به حساب، سفارش‌ها یا اطلاعات شخصی شما دسترسی ندارد.',
    enBody: 'Synthetic example: use the account section of the website for account help. This preview cannot access accounts, orders, or personal information.',
    icon: <ShieldCheck size={20} />,
  },
  product: {
    faTitle: 'راهنمای ابزار محصولات', enTitle: 'Product tools guide',
    faBody: 'نمونهٔ ساختگی: استودیوی تصویر برای ویرایش محلی تصویر در مرورگر طراحی شده است. تا وقتی راهنمای تأییدشدهٔ محصول متصل نشده، این متن صرفاً نمونه است و نباید دستورالعمل قطعی تلقی شود.',
    enBody: 'Synthetic example: the image studio is designed for local image editing in a browser. Until an approved product guide is connected, this is illustrative text, not authoritative instructions.',
    icon: <HelpCircle size={20} />,
  },
  religious: {
    faTitle: 'پرسش معارف دینی', enTitle: 'Religious knowledge question',
    faBody: 'پاسخی ارائه نمی‌شود: منبع دینیِ بررسی‌شده و مورد تأیید به این پیش‌نمایش متصل نیست. این نمونه عمداً از ساختن پاسخ یا ارجاع غیرواقعی خودداری می‌کند.',
    enBody: 'No answer is provided: no reviewed and approved religious source is connected to this preview. This mock deliberately avoids inventing an answer or citation.',
    icon: <BookOpen size={20} />,
  },
};

export const PreviewView: React.FC = () => {
  const { language } = useLanguage();
  const isEnglish = language === 'en';
  const [active, setActive] = useState<Scenario>('support');
  const selected = scenarios[active];
  const labels: Record<Scenario, [string, string]> = {
    support: ['راهنمای عمومی حساب', 'Account help'],
    product: ['راهنمای محصولات', 'Product guide'],
    religious: ['پرسش دینی', 'Religious question'],
  };

  return (
    <section className="mx-auto max-w-3xl space-y-6 py-6" aria-labelledby="safe-preview-title">
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
        <p className="font-bold">{isEnglish ? 'Synthetic preview · no data is sent' : 'پیش‌نمایش ساختگی · هیچ داده‌ای ارسال نمی‌شود'}</p>
        <p className="mt-2 text-sm leading-7">{isEnglish
          ? 'These fixed examples do not use AI, network requests, your account, microphone, files, or saved conversation data.'
          : 'این نمونه‌های ثابت از هوش مصنوعی، درخواست شبکه، حساب کاربری، میکروفون، فایل یا دادهٔ ذخیره‌شدهٔ گفتگو استفاده نمی‌کنند.'}</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 id="safe-preview-title" className="text-2xl font-bold text-islamic-dark dark:text-white">
          {isEnglish ? 'Explore three preview scenarios' : 'مرور سه سناریوی پیش‌نمایش'}
        </h2>
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label={isEnglish ? 'Preview scenarios' : 'سناریوهای پیش‌نمایش'}>
          {(Object.keys(scenarios) as Scenario[]).map((key) => (
            <button key={key} type="button" role="tab" aria-selected={active === key}
              onClick={() => setActive(key)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${active === key
                ? 'border-islamic-dark bg-islamic-dark text-white'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700'}`}>
              {labels[key][isEnglish ? 1 : 0]}
            </button>
          ))}
        </div>
        <article className="mt-5 rounded-xl bg-gray-50 p-5 dark:bg-gray-900" role="tabpanel" aria-live="polite">
          <div className="flex items-center gap-2 text-islamic-dark dark:text-islamic-gold">{selected.icon}<h3 className="font-bold">{isEnglish ? selected.enTitle : selected.faTitle}</h3></div>
          <p className="mt-3 leading-8 text-gray-700 dark:text-gray-200">{isEnglish ? selected.enBody : selected.faBody}</p>
        </article>
      </div>
    </section>
  );
};
