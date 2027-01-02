# dev-dga: React components for DGA Platforms Code (كود المنصات)

[![npm](https://img.shields.io/npm/v/@dev-dga/react?label=%40dev-dga%2Freact)](https://www.npmjs.com/package/@dev-dga/react)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A free, MIT-licensed **UI component library** implementing Saudi Arabia's
**DGA Platforms Code** (كود المنصات) national design system in **React 19**.
65 accessible components: bilingual (Arabic and English), RTL-native, and
dark-ready.

**Docs and live demos: [dev-dga-hub.vercel.app](https://dev-dga-hub.vercel.app)** ·
Storybook: [dev-dga.vercel.app](https://dev-dga.vercel.app) ·
Templates: [dev-dga-templates.vercel.app](https://dev-dga-templates.vercel.app)

> Independent implementation. Not affiliated with, nor endorsed by, the Saudi
> Digital Government Authority (DGA).

## Install

```bash
pnpm add @dev-dga/react @dev-dga/css @dev-dga/tokens
```

Setup guide: [dev-dga-hub.vercel.app/installation](https://dev-dga-hub.vercel.app/installation)

## Explore

- **Guides** - build a page, who must apply Platforms Code, colors, and the riyal symbol: [/guides](https://dev-dga-hub.vercel.app/guides)
- **Components** - all 65 DGA React components, live and themeable: [/components](https://dev-dga-hub.vercel.app/components)
- **Installation** - install the packages, then style with or without Tailwind: [/installation](https://dev-dga-hub.vercel.app/installation)
- **Styling** - the three Tailwind recipes (none, v3, v4) and a live token-bridge demo: [/installation#styling](https://dev-dga-hub.vercel.app/installation#styling)
- **Compliance** - every component mapped to the official DGA Platforms Code, with a coverage status: [/compliance](https://dev-dga-hub.vercel.app/compliance)
- **Accessibility** - the accessibility statement (self-assessed, WCAG 2.2 as a guide): [/accessibility](https://dev-dga-hub.vercel.app/accessibility) · [full statement](ACCESSIBILITY.md)
- **Arabic & RTL** - RTL as a first language, with live demos: [/rtl](https://dev-dga-hub.vercel.app/rtl)
- **Templates** - 17 DGA page templates built only from the library: [dev-dga-templates.vercel.app](https://dev-dga-templates.vercel.app)
- **Storybook** - [dev-dga.vercel.app](https://dev-dga.vercel.app)

## Common tasks

- [Hijri dates in JavaScript and React](https://dev-dga-hub.vercel.app/guides/hijri-dates-javascript-react): show a Hijri date, convert it to Gregorian and back, and add a date picker
- [Validate a Saudi national ID, IBAN, and mobile number](https://dev-dga-hub.vercel.app/guides/validate-saudi-id-iban-mobile) in TypeScript
- [Show the Saudi riyal symbol in React](https://dev-dga-hub.vercel.app/components/saudi-riyal), with the amount formatted
- [Add Arabic RTL and dark mode](https://dev-dga-hub.vercel.app/components/dga-provider) to a React or Next.js app
- [Build a multi-step form](https://dev-dga-hub.vercel.app/components/progress-indicator) with a React stepper

## بالعربية

<div dir="rtl">

dev-dga مكتبة مكونات React لكود المنصات، نظام التصميم الموحد للمنصات الحكومية في السعودية، الصادر عن هيئة الحكومة الرقمية. فيها 65 مكوناً بالعربية والإنجليزية، بالاتجاه من اليمين إلى اليسار والوضع الداكن، ومجانية برخصة MIT.

- [دليل التثبيت](https://dev-dga-hub.vercel.app/ar/installation)
- [كل المكونات مع الأمثلة](https://dev-dga-hub.vercel.app/ar/components)
- [بناء صفحة حكومية في Next.js وVite وLaravel](https://dev-dga-hub.vercel.app/ar/guides/build-a-government-page)
- [هل كود المنصات إلزامي؟](https://dev-dga-hub.vercel.app/ar/guides/is-platforms-code-mandatory)
- [ألوان كود المنصات وخطوطه](https://dev-dga-hub.vercel.app/ar/guides/colors-and-fonts)
- [رمز الريال السعودي](https://dev-dga-hub.vercel.app/ar/guides/saudi-riyal-symbol)
- [التاريخ الهجري في JavaScript وReact، والتحويل من هجري إلى ميلادي](https://dev-dga-hub.vercel.app/ar/guides/hijri-dates-javascript-react)
- [التحقق من رقم الهوية والآيبان والجوال](https://dev-dga-hub.vercel.app/ar/guides/validate-saudi-id-iban-mobile)
- [قوالب صفحات حكومية](https://dev-dga-templates.vercel.app/ar)

المكتبة مستقلة. هيئة الحكومة الرقمية لم تصدرها ولم تعتمدها.

</div>

## This repo

This is the docs site and the public issue tracker. The library source is
private; the packages ship on npm.

- Bugs and feature requests: [open an issue](https://github.com/DevDhaif/dev-dga-hub/issues)
- Docs, examples, and translation fixes: PRs welcome, see [CONTRIBUTING.md](CONTRIBUTING.md)
- Security reports: [SECURITY.md](SECURITY.md)

## Run the site locally

```bash
pnpm install
pnpm dev        # http://localhost:3100
pnpm build
pnpm typecheck
pnpm lint
```

Component docs live in `content/components/<slug>.md`, Arabic in
`content/i18n/<slug>.ar.md`. Examples are compiled and type-checked, so the
preview runs the same code it shows.

## License

The code is MIT. See [LICENSE](LICENSE).

The design is adapted from [DGA Platforms Code](https://www.figma.com/@sdga) by the Digital Government
Authority, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Saudi riyal symbol
belongs to the [Saudi Central Bank](https://www.sama.gov.sa/en-US/Currency/SRS/Pages/Guideline.aspx).
