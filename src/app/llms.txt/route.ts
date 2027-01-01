import { CATEGORIES, COMPONENT_COUNT } from '@/lib/catalog';
import { GUIDES } from '@/lib/guides';
import { SITE_URL, absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const sections = CATEGORIES.map((cat) => {
    const items = cat.components
      .map((c) => `- [${c.name}](${absoluteUrl(`/components/${c.slug}`)}): ${c.blurb}`)
      .join('\n');
    return `## ${cat.title}\n\n${items}`;
  }).join('\n\n');

  const guides = GUIDES.map(
    (guide) =>
      `- [${guide.title.en}](${absoluteUrl(`/guides/${guide.slug}`)}): ${guide.summary.en}`,
  ).join('\n');

  const body = `# dev-dga

> An independent, MIT-licensed React 19 implementation of Saudi Arabia's DGA "Platforms Code"
> national design system. ${COMPONENT_COUNT} accessible components: RTL-native, Arabic-first,
> dark-mode ready, RSC-compatible. Not affiliated with the official DGA.

Install: \`npm i @dev-dga/react @dev-dga/css @dev-dga/tokens\`

Every page below also exists in Arabic under the \`/ar\` prefix
(for example ${absoluteUrl('/ar/components/button')}).

Rules for AI coding tools: ${absoluteUrl('/agents.md')}. Each component page has a Markdown version at
${absoluteUrl('/md/')}SLUG (for example ${absoluteUrl('/md/button')}).

## Guides

${guides}

## Docs

- [Installation](${absoluteUrl('/installation')}): install, wrap in DgaProvider, theme via CSS variables.
- [Styling with Tailwind](${absoluteUrl('/installation#styling')}): three recipes (no Tailwind, Tailwind v3, Tailwind v4), the cascade-layer rules, and a live bridge demo.
- [Forms](${absoluteUrl('/forms')}): what each control submits through FormData; plain forms, Inertia <Form>, React Router actions, server actions; a form inside a Modal; server validation errors and form-level errors with FieldMessage; uncontrolled FileUpload; parseDateOnly for server dates.
- [Adopt in an existing app](${absoluteUrl('/adopt')}): stylesheet and cascade layers, DgaProvider, which component fits each need, router links with asChild, and forms.
- [Theming](${absoluteUrl('/theming')}): brand an entity in one CSS block (one color fills the 12 --ddga-brand-* steps with color-mix), which step each primary role reads in light and dark (fills keep step 600 in dark mode since 1.7.0; --ddga-text-brand lifts to 400), text contrast on primary buttons, DgaProvider theme and buildTheme, and the 1.7.0 upgrade notes.
- [Components](${absoluteUrl('/components')}): all ${COMPONENT_COUNT} components. Each page has when-to-use guidance, live examples, a props table generated from the typings, and accessibility notes.
- [Blocks](${absoluteUrl('/blocks')}): prebuilt UI blocks composed from the components.
- [Theme Studio](${absoluteUrl('/theme')}): edit every --ddga-* design token live and export CSS.
- [Arabic & RTL](${absoluteUrl('/rtl')}): Hijri calendars, abjad counters, bidi-safe Saudi data.
- [Accessibility](${absoluteUrl('/accessibility')}): self-assessed accessibility statement, with WCAG 2.2 as a guide. Colors follow DGA, so full Level AA is not claimed.
- [Platforms Code compliance](${absoluteUrl('/compliance')}): component-by-component parity with the official DGA Figma.
- [Templates](https://dev-dga-templates.vercel.app/): 17 DGA page templates (home, Saudi National Day, Saudi Founding Day in four designs, service, about, help, FAQ, contact, search, site map, content, heavy content, form, and 404), built only from @dev-dga. Arabic and English, light and dark.

## Styling

\`@dev-dga/css\` is plain CSS in two cascade layers (ddga-base, ddga-components). Tailwind is optional;
both majors get every DGA token as utilities (bg-primary, text-ink, rounded-lg, text-display-md, max-w-dga):

- \`@dev-dga/css/tailwind.css\`: Tailwind v4 bridge, an \`@theme inline\` block plus \`@custom-variant dark\` on [data-theme='dark']; import it after '@dev-dga/css'.
- \`@dev-dga/tokens/tailwind-preset\`: the same keys as a Tailwind v3 preset (ESM and CJS), darkMode ['selector', '[data-theme="dark"]'].

Tokens follow the SDGA Figma variables (1.7.0). Text roles: --ddga-text-primary, -secondary, -tertiary, -placeholder,
-brand, and -success/-warning/-error/-info (step 700 in light, 400 in dark); --ddga-color-* are fills. Alpha scales:
--ddga-alpha-{white,black,brand}-{0..100} and --ddga-alpha-{error,warning,success,info}-{10,20}. Responsive roles change
at 960px and 600px: --ddga-type-<role>-size and -line-height (display-2xl to text-2xs) and --ddga-space-section-padding,
-section-gap, -content-gap, -icon-text-gap. Keep form fields on the fixed --ddga-font-size-* tokens.

${sections}

## Source

- [GitHub](https://github.com/DevDhaif/dev-dga-hub)
- [npm: @dev-dga/react](https://www.npmjs.com/package/@dev-dga/react)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
