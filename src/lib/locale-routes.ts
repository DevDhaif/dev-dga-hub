import type { Locale } from './locale';

export const LOCALIZED_PATHS = [
  '/',
  '/components',
  '/compliance',
  '/accessibility',
  '/rtl',
  '/installation',
  '/forms',
  '/adopt',
  '/theming',
  '/blocks',
  '/guides',
  '/theme',
  '/examples/masar',
] as const;

const AR_PREFIX = /^\/ar(?=\/|$)/;

export function isArabicPath(pathname: string): boolean {
  return AR_PREFIX.test(pathname);
}

export function toArabicPath(enPath: string): string {
  return enPath === '/' ? '/ar' : `/ar${enPath}`;
}

export function toEnglishPath(arPath: string): string {
  const rest = arPath.replace(AR_PREFIX, '');
  return rest === '' ? '/' : rest;
}

export function isLocalizedPath(enPath: string): boolean {
  return (
    (LOCALIZED_PATHS as readonly string[]).includes(enPath) ||
    enPath.startsWith('/components/') ||
    enPath.startsWith('/guides/')
  );
}

/** The same page in the other language, or that language's home when there is none. */
export function otherLocalePath(pathname: string, locale: Locale): string {
  const enPath = isArabicPath(pathname) ? toEnglishPath(pathname) : pathname;
  const target = isLocalizedPath(enPath) ? enPath : '/';
  return locale === 'ar' ? target : toArabicPath(target);
}

export function localizeHref(enPath: string, arabic: boolean): string {
  if (!arabic) return enPath;
  return isLocalizedPath(enPath) ? toArabicPath(enPath) : enPath;
}
