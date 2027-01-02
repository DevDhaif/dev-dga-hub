// Draws the share cards in public/share with Chrome, so Arabic text is laid out correctly.
// Run by hand after you add a component or change a guide title: node scripts/share-images.mjs [NAME_FILTER]
import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { ALL_COMPONENTS } from '../src/lib/catalog.ts';
import { COMPONENT_NAME_AR } from '../src/lib/component-names.ts';
import { GUIDES } from '../src/lib/guides.ts';

const run = promisify(execFile);
const CHROME = process.env.CHROME_BIN ?? 'google-chrome';
const OUT = join(process.cwd(), 'public', 'share');
const WORKERS = 6;
const GUIDE_ART = {
  'build-a-government-page': 'categories/inputs',
  'is-platforms-code-mandatory': 'components/digital-stamp',
  'colors-and-fonts': 'sections/theming',
  'saudi-riyal-symbol': 'components/saudi-riyal',
  'hijri-dates-javascript-react': 'components/date-picker',
  'validate-saudi-id-iban-mobile': 'components/text-input',
  'react-ui-libraries-for-arabic': 'sections/architecture',
};

const base64 = (path) => readFileSync(path).toString('base64');
const face = (weight) =>
  [
    ['latin', ''],
    ['arabic', 'unicode-range:U+0600-06FF,U+FB50-FEFF;'],
  ]
    .map(
      ([subset, range]) =>
        `@font-face{font-family:Plex;font-weight:${weight};${range}src:url(data:font/woff2;base64,${base64(
          `node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-${subset}-${weight}-normal.woff2`,
        )})}`,
    )
    .join('');
const FONTS = [400, 600, 700].map(face).join('');

const art = (name) =>
  `<div class="art">${readFileSync(`assets/illustrations/${name}.svg`, 'utf8')}</div>`;
const photo = (locale) =>
  `<div class="art art--form"><img src="data:image/png;base64,${base64(`assets/share/form-${locale}.png`)}"></div>`;

const cards = ['en', 'ar'].flatMap((locale) => {
  const ar = locale === 'ar';
  return [
    {
      locale,
      file: 'default',
      label: ar ? 'كود المنصات · DGA' : 'DGA Platforms Code',
      title: ar ? 'كود المنصات بمكونات React' : 'React components for DGA Platforms Code',
      text: ar
        ? `${ALL_COMPONENTS.length} مكوناً للمنصات الحكومية السعودية، بالعربية والإنجليزية.`
        : `${ALL_COMPONENTS.length} components for Saudi government platforms, in Arabic and English.`,
      visual: photo(locale),
    },
    ...GUIDES.map(({ slug, title, summary }) => ({
      locale,
      file: `guides/${slug}`,
      label: ar ? 'دليل كود المنصات · DGA' : 'DGA Platforms Code guide',
      title: title[locale],
      text: summary[locale],
      visual: art(GUIDE_ART[slug]),
    })),
    ...ALL_COMPONENTS.map(({ slug, name, blurb }) => ({
      locale,
      file: `components/${slug}`,
      label: ar ? 'كود المنصات · DGA' : 'DGA Platforms Code',
      title: ar ? (COMPONENT_NAME_AR[slug] ?? name) : name,
      text: ar ? `مكون <bdi>${name}</bdi> في React` : blurb,
      visual: art(`components/${slug}`),
      large: true,
    })),
  ];
});

const html = ({ locale, label, title, text, visual, large }) => `<!doctype html>
<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8"><style>
${FONTS}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;display:grid;grid-template-columns:1fr 470px;font-family:Plex;color:#161616;background:#fff;overflow:hidden}
main{display:flex;flex-direction:column;justify-content:space-between;padding:56px 40px 52px 64px}
[dir=rtl] main{padding:56px 64px 52px 40px}
.brand{display:flex;align-items:center;gap:14px;font-size:32px;font-weight:600}
.label{display:inline-block;padding:8px 18px;border-radius:999px;background:#f3fcf6;border:1px solid #b8eacb;color:#14573a;font-size:23px;font-weight:600;margin-bottom:22px}
h1{font-size:${large ? 76 : 50}px;line-height:${locale === 'ar' ? 1.35 : 1.15};font-weight:700;letter-spacing:${locale === 'ar' ? 0 : '-.02em'};text-wrap:balance}
p{margin-top:18px;font-size:27px;line-height:1.5;color:#384250}
.url{font-size:23px;color:#6c737f;direction:ltr}[dir=rtl] .url{text-align:right}
aside{display:grid;place-items:center;background:#f3fcf6;border-inline-start:1px solid #dff6e7;overflow:hidden}
.art{position:relative;width:350px;height:350px;border-radius:32px;background:#fff;border:1px solid #dff6e7;box-shadow:0 24px 48px -16px #10462b2e;overflow:hidden}
.art svg{position:absolute;inset:0;margin:auto;width:330px;height:330px}
.art :is([stroke-width]){stroke-width:3.5px}
.art--form{width:394px;height:auto;padding:14px;border-radius:24px}
.art--form img{display:block;width:100%}
</style><body><main><div class="brand"><svg width="44" height="44" viewBox="0 0 28 28"><rect x="4" y="3.5" width="20" height="7" rx="2" fill="#88d8ad"/><rect x="4" y="10.5" width="20" height="7" rx="2" fill="#25935f"/><rect x="4" y="17.5" width="20" height="7" rx="2" fill="#1b8354"/></svg><bdi>dev-dga</bdi></div>
<div><span class="label">${label}</span><h1>${title}</h1><p>${text}</p></div>
<div class="url">dev-dga-hub.vercel.app</div></main><aside>${visual}</aside></body></html>`;

const filter = process.argv[2] ?? '';
const queue = cards.filter((card) => `${card.locale}/${card.file}`.includes(filter));
const total = queue.length;
for (const dir of ['components', 'guides'])
  for (const locale of ['en', 'ar']) mkdirSync(join(OUT, locale, dir), { recursive: true });
const temp = mkdtempSync(join(tmpdir(), 'share-'));

async function worker(id) {
  for (let card = queue.shift(); card; card = queue.shift()) {
    const page = join(temp, `${id}.html`);
    writeFileSync(page, html(card));
    await run(CHROME, [
      '--headless=new',
      '--hide-scrollbars',
      '--window-size=1200,630',
      '--force-device-scale-factor=1',
      `--user-data-dir=${join(temp, `profile-${id}`)}`,
      `--screenshot=${join(OUT, card.locale, `${card.file}.png`)}`,
      `file://${page}`,
    ]);
  }
}

await Promise.all(Array.from({ length: WORKERS }, (_, id) => worker(id)));
rmSync(temp, { recursive: true, force: true });
console.log(`Drew ${total} cards in public/share`);
