'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PALETTES, useSettings } from '@/lib/settings';
import { useCopy } from '@/lib/i18n';
import { otherLocalePath } from '@/lib/locale-routes';
import { Moon, Sun } from '@/components/icons';

export function ThemeControls({ compact = false }: { compact?: boolean }) {
  const { mode, palette, toggleMode, setPalette } = useSettings();
  const { c, locale } = useCopy();
  const pathname = usePathname();
  const paletteAria = (label: string) =>
    locale === 'ar' ? `${c.chrome.paletteWord} ${label}` : `${label} ${c.chrome.paletteWord}`;

  // A real link, so crawlers can reach the other language from every page.
  const other = locale === 'ar' ? 'en' : 'ar';

  return (
    <div className="controls" role="group" aria-label={c.chrome.displaySettings}>
      {!compact && (
        <div className="controls__swatches" role="group" aria-label={c.chrome.brandPalette}>
          {PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              className="swatch"
              data-active={palette === p.id}
              aria-pressed={palette === p.id}
              aria-label={paletteAria(p.label)}
              title={p.label}
              onClick={() => setPalette(p.id)}
              style={{ ['--sw' as string]: p.swatch }}
            />
          ))}
        </div>
      )}

      <Link
        className="seg"
        href={otherLocalePath(pathname, locale)}
        hrefLang={other}
        lang={other}
        prefetch={false}
      >
        {c.chrome.otherLanguage}
      </Link>

      <button
        type="button"
        className="icon-btn"
        onClick={toggleMode}
        aria-label={c.chrome.toggleTheme}
        aria-pressed={mode === 'dark'}
        title={c.chrome.toggleTheme}
      >
        {mode === 'dark' ? <Moon /> : <Sun />}
      </button>
    </div>
  );
}
