import { COMPONENT_COUNT } from '@/lib/catalog';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const body = `# Rules for AI coding tools that use @dev-dga

@dev-dga is an independent React 19 implementation of Saudi Arabia's DGA Platforms Code (\u0643\u0648\u062f \u0627\u0644\u0645\u0646\u0635\u0627\u062a).
It has ${COMPONENT_COUNT} components. It isn't an official DGA product, and it doesn't give a compliance certificate.
The code is MIT. The design is adapted from DGA Platforms Code, CC BY 4.0.

## Setup

1. Install: \`npm install @dev-dga/react @dev-dga/css @dev-dga/tokens\`. React 19 is required.
2. Import \`@dev-dga/css\` once, in the root of the app. The components ship without styles.
3. Load IBM Plex Sans Arabic, for example from \`@fontsource/ibm-plex-sans-arabic\`.
4. Wrap the app in \`<DgaProvider dir="rtl" locale="ar">\`. In Next.js, put it in a client component.
5. Set \`lang="ar" dir="rtl"\` on \`<html>\`.

## Rules

- Before you use a component, read its page: ${absoluteUrl('/md/')}SLUG, for example ${absoluteUrl('/md/button')}.
  The list of components is in ${absoluteUrl('/llms.txt')}. Never invent a component or a prop.
- Use variables such as \`var(--ddga-text-primary)\` and \`var(--ddga-space-4)\`. Don't write hex colors.
- Use logical CSS properties (\`margin-inline-start\`), not left and right.
- For a link that looks like a button, use \`<Button asChild><Link href="/path">Text</Link></Button>\`.
- Give each field a \`label\`. For an error, set \`error\` and \`errorMessage\`.
- Don't add letter spacing to Arabic text.
- Keep national IDs, IBANs, and phone numbers left to right with \`dir="ltr"\`.
- Show money with \`SaudiRiyal\`. The symbol stays to the left of the number.
- Use \`DigitalStamp\` only on an official government website.

## Common mistakes

- InlineAlert takes \`type\`, not \`variant\`.
- DatePicker submits a Gregorian \`YYYY-MM-DD\` string. Read server dates with \`parseDateOnly\`.
- Before version 1.10.2, DatePicker needs \`<Suspense>\` in Next.js with \`cacheComponents\`.
- Table sorting and filtering are your code. The header only shows the control.

## Guides

- ${absoluteUrl('/guides/build-a-government-page')}
- ${absoluteUrl('/guides/colors-and-fonts')}
- ${absoluteUrl('/forms')}
`;

export function GET() {
  return new Response(body, {
    headers: { 'content-type': 'text/markdown; charset=utf-8', 'x-robots-tag': 'noindex' },
  });
}
