import type { Locale } from './locale';

export interface GuideEntry {
  slug: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
}

/** Client-safe list. The text of each guide lives in content/guides/SLUG.LOCALE.md. */
export const GUIDES: GuideEntry[] = [
  {
    slug: 'build-a-government-page',
    title: {
      en: 'Build a Platforms Code page with Next.js, Vite, or Laravel',
      ar: 'بناء صفحة بكود المنصات في Next.js وVite وLaravel',
    },
    summary: {
      en: 'The same permit form in three frameworks, from install to server errors.',
      ar: 'نموذج طلب رخصة في ثلاثة أطر، من التثبيت إلى أخطاء الخادم.',
    },
  },
  {
    slug: 'is-platforms-code-mandatory',
    title: {
      en: 'Is Platforms Code mandatory, and how is it assessed?',
      ar: 'هل كود المنصات إلزامي؟ وكيف يتم التقييم؟',
    },
    summary: {
      en: 'Who must apply it, what the DGA checks, and how long a review takes.',
      ar: 'الجهات المطالبة بتطبيقه، وما تراجعه الهيئة، ومدة المراجعة.',
    },
  },
  {
    slug: 'colors-and-fonts',
    title: {
      en: 'Platforms Code colors, fonts, and spacing',
      ar: 'ألوان كود المنصات وخطوطه ومسافاته',
    },
    summary: {
      en: 'Hex values, type sizes, radius, and spacing, with the matching CSS variables.',
      ar: 'أكواد الألوان ومقاسات الخط والزوايا والمسافات، مع متغيرات CSS.',
    },
  },
  {
    slug: 'saudi-riyal-symbol',
    title: {
      en: 'Saudi riyal symbol: copy it, and use it in CSS and React',
      ar: 'رمز الريال السعودي: نسخ الرمز واستخدامه في CSS وReact',
    },
    summary: {
      en: 'Copy the character, get the official files, and place it by the central bank rules.',
      ar: 'انسخ الرمز، وحمّل الملفات الرسمية، وضعه حسب قواعد البنك المركزي السعودي.',
    },
  },
  {
    slug: 'hijri-dates-javascript-react',
    title: {
      en: 'Hijri dates in JavaScript and React',
      ar: 'التاريخ الهجري في JavaScript وReact',
    },
    summary: {
      en: 'Show a Hijri date, convert it to Gregorian and back, and add a date picker.',
      ar: 'عرض التاريخ الهجري، وتحويله إلى ميلادي والعكس، وإضافة منتقي تاريخ.',
    },
  },
  {
    slug: 'validate-saudi-id-iban-mobile',
    title: {
      en: 'Validate a Saudi ID, IBAN, and mobile number',
      ar: 'التحقق من رقم الهوية والآيبان والجوال',
    },
    summary: {
      en: 'Short TypeScript functions, a React form, and the source of each rule.',
      ar: 'دوال TypeScript قصيرة، ونموذج React، ومصدر كل قاعدة.',
    },
  },
  {
    slug: 'react-ui-libraries-for-arabic',
    title: {
      en: 'React UI libraries for Arabic products, compared',
      ar: 'مقارنة مكتبات React للمنتجات العربية',
    },
    summary: {
      en: 'dev-dga, shadcn/ui, Base UI, MUI, and Mantine: right-to-left, Hijri dates, and styles.',
      ar: 'dev-dga وshadcn/ui وBase UI وMUI وMantine: الاتجاه والتاريخ الهجري والأنماط.',
    },
  },
];
