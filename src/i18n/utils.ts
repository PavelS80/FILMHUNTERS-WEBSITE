import { ui, type Lang, type UIKey } from './ui';

export const LANGUAGES: { code: Lang; label: string; short: string }[] = [
  { code: 'cs', label: 'Čeština', short: 'CS' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'ru', label: 'Русский', short: 'RU' },
];

export const DEFAULT_LANG: Lang = 'cs';

export function t(lang: Lang, key: UIKey): string {
  return ui[lang]?.[key] ?? ui[DEFAULT_LANG][key] ?? key;
}

export function localizedPath(lang: Lang, path = ''): string {
  const trimmed = path.replace(/^\//, '');
  if (lang === DEFAULT_LANG) return '/' + trimmed;
  return `/${lang}/${trimmed}`;
}

export function detectLangFromUrl(url: URL): Lang {
  const seg = url.pathname.split('/').filter(Boolean)[0];
  if (seg && (LANGUAGES.map((l) => l.code) as string[]).includes(seg)) return seg as Lang;
  return DEFAULT_LANG;
}
