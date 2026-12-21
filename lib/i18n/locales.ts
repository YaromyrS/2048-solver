import { SITE_URL } from '@/lib/site';

export interface LocaleInfo {
  /** Route segment, e.g. "ja" for /ja. English is served at "/" instead of "/en". */
  code: string;
  /** BCP 47 tag for <html lang> and for hreflang on links. */
  htmlLang: string;
  /** hreflang values that send searchers to this version. */
  hreflang: readonly string[];
  /** Open Graph locale, e.g. "ja_JP". */
  ogLocale: string;
  /** The language's own name, as shown in the language switcher. */
  name: string;
  /** Writing direction of the page. */
  dir: 'ltr' | 'rtl';
}

/**
 * Every language the site is published in, in switcher order: names in Latin
 * letters alphabetically, then the other scripts. Adding one takes an entry
 * here and a messages file in lib/i18n/messages/.
 *
 * Chinese is Traditional only, aimed at Taiwan and Hong Kong: *.vercel.app is
 * blocked in mainland China. Portuguese is Brazilian, but it is offered to
 * every Portuguese searcher. Serbian is in Cyrillic, its official script, which
 * also keeps it apart from Croatian. Filipino uses hreflang "tl", the ISO 639-1
 * code that search engines expect.
 */
export const LOCALES = [
  { code: 'az', htmlLang: 'az', hreflang: ['az'], ogLocale: 'az_AZ', name: 'Azərbaycanca', dir: 'ltr' },
  { code: 'id', htmlLang: 'id', hreflang: ['id'], ogLocale: 'id_ID', name: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'ms', htmlLang: 'ms', hreflang: ['ms'], ogLocale: 'ms_MY', name: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'ca', htmlLang: 'ca', hreflang: ['ca'], ogLocale: 'ca_ES', name: 'Català', dir: 'ltr' },
  { code: 'cs', htmlLang: 'cs', hreflang: ['cs'], ogLocale: 'cs_CZ', name: 'Čeština', dir: 'ltr' },
  { code: 'da', htmlLang: 'da', hreflang: ['da'], ogLocale: 'da_DK', name: 'Dansk', dir: 'ltr' },
  { code: 'de', htmlLang: 'de', hreflang: ['de'], ogLocale: 'de_DE', name: 'Deutsch', dir: 'ltr' },
  { code: 'et', htmlLang: 'et', hreflang: ['et'], ogLocale: 'et_EE', name: 'Eesti', dir: 'ltr' },
  { code: 'en', htmlLang: 'en', hreflang: ['en'], ogLocale: 'en_US', name: 'English', dir: 'ltr' },
  { code: 'es', htmlLang: 'es', hreflang: ['es'], ogLocale: 'es_ES', name: 'Español', dir: 'ltr' },
  { code: 'fil', htmlLang: 'fil', hreflang: ['tl'], ogLocale: 'tl_PH', name: 'Filipino', dir: 'ltr' },
  { code: 'fr', htmlLang: 'fr', hreflang: ['fr'], ogLocale: 'fr_FR', name: 'Français', dir: 'ltr' },
  { code: 'hr', htmlLang: 'hr', hreflang: ['hr'], ogLocale: 'hr_HR', name: 'Hrvatski', dir: 'ltr' },
  { code: 'it', htmlLang: 'it', hreflang: ['it'], ogLocale: 'it_IT', name: 'Italiano', dir: 'ltr' },
  { code: 'lt', htmlLang: 'lt', hreflang: ['lt'], ogLocale: 'lt_LT', name: 'Lietuvių', dir: 'ltr' },
  { code: 'hu', htmlLang: 'hu', hreflang: ['hu'], ogLocale: 'hu_HU', name: 'Magyar', dir: 'ltr' },
  { code: 'nl', htmlLang: 'nl', hreflang: ['nl'], ogLocale: 'nl_NL', name: 'Nederlands', dir: 'ltr' },
  { code: 'no', htmlLang: 'nb', hreflang: ['no', 'nb'], ogLocale: 'nb_NO', name: 'Norsk', dir: 'ltr' },
  { code: 'pl', htmlLang: 'pl', hreflang: ['pl'], ogLocale: 'pl_PL', name: 'Polski', dir: 'ltr' },
  { code: 'pt', htmlLang: 'pt-BR', hreflang: ['pt'], ogLocale: 'pt_BR', name: 'Português', dir: 'ltr' },
  { code: 'ro', htmlLang: 'ro', hreflang: ['ro'], ogLocale: 'ro_RO', name: 'Română', dir: 'ltr' },
  { code: 'sk', htmlLang: 'sk', hreflang: ['sk'], ogLocale: 'sk_SK', name: 'Slovenčina', dir: 'ltr' },
  { code: 'fi', htmlLang: 'fi', hreflang: ['fi'], ogLocale: 'fi_FI', name: 'Suomi', dir: 'ltr' },
  { code: 'sv', htmlLang: 'sv', hreflang: ['sv'], ogLocale: 'sv_SE', name: 'Svenska', dir: 'ltr' },
  { code: 'vi', htmlLang: 'vi', hreflang: ['vi'], ogLocale: 'vi_VN', name: 'Tiếng Việt', dir: 'ltr' },
  { code: 'tr', htmlLang: 'tr', hreflang: ['tr'], ogLocale: 'tr_TR', name: 'Türkçe', dir: 'ltr' },
  { code: 'el', htmlLang: 'el', hreflang: ['el'], ogLocale: 'el_GR', name: 'Ελληνικά', dir: 'ltr' },
  { code: 'bg', htmlLang: 'bg', hreflang: ['bg'], ogLocale: 'bg_BG', name: 'Български', dir: 'ltr' },
  { code: 'sr', htmlLang: 'sr-Cyrl', hreflang: ['sr'], ogLocale: 'sr_RS', name: 'Српски', dir: 'ltr' },
  { code: 'uk', htmlLang: 'uk', hreflang: ['uk'], ogLocale: 'uk_UA', name: 'Українська', dir: 'ltr' },
  { code: 'he', htmlLang: 'he', hreflang: ['he'], ogLocale: 'he_IL', name: 'עברית', dir: 'rtl' },
  { code: 'ar', htmlLang: 'ar', hreflang: ['ar'], ogLocale: 'ar_AR', name: 'العربية', dir: 'rtl' },
  { code: 'fa', htmlLang: 'fa', hreflang: ['fa'], ogLocale: 'fa_IR', name: 'فارسی', dir: 'rtl' },
  { code: 'ur', htmlLang: 'ur', hreflang: ['ur'], ogLocale: 'ur_PK', name: 'اردو', dir: 'rtl' },
  { code: 'hi', htmlLang: 'hi', hreflang: ['hi'], ogLocale: 'hi_IN', name: 'हिन्दी', dir: 'ltr' },
  { code: 'bn', htmlLang: 'bn', hreflang: ['bn'], ogLocale: 'bn_BD', name: 'বাংলা', dir: 'ltr' },
  { code: 'th', htmlLang: 'th', hreflang: ['th'], ogLocale: 'th_TH', name: 'ไทย', dir: 'ltr' },
  { code: 'ko', htmlLang: 'ko', hreflang: ['ko'], ogLocale: 'ko_KR', name: '한국어', dir: 'ltr' },
  { code: 'ja', htmlLang: 'ja', hreflang: ['ja'], ogLocale: 'ja_JP', name: '日本語', dir: 'ltr' },
  {
    code: 'zh-hant',
    htmlLang: 'zh-Hant',
    hreflang: ['zh-TW', 'zh-HK'],
    ogLocale: 'zh_TW',
    name: '繁體中文',
    dir: 'ltr',
  },
] as const satisfies readonly LocaleInfo[];

export type Locale = (typeof LOCALES)[number]['code'];

export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return LOCALES.some((l) => l.code === value);
}

export function localeInfo(locale: Locale): LocaleInfo {
  const info = LOCALES.find((l) => l.code === locale);
  if (!info) throw new Error(`Unknown locale "${locale}"`);
  return info;
}

/**
 * Site-relative path of a language's page. English keeps "/" so the URL that
 * search engines already know stays the canonical English page.
 */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}`;
}

/** Absolute URL of a language's page, matching its canonical link. */
export function localeUrl(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? SITE_URL : `${SITE_URL}/${locale}`;
}

/**
 * hreflang → URL for every version, plus x-default (English) for searchers
 * whose language isn't offered. Every page lists all of them, itself included.
 */
export function languageAlternates(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of LOCALES) {
    for (const tag of l.hreflang) map[tag] = localeUrl(l.code);
  }
  map['x-default'] = localeUrl(DEFAULT_LOCALE);
  return map;
}
