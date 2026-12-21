'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { GlobeIcon } from '@/components/icons';
import { LOCALES, localeInfo, localePath, type Locale } from '@/lib/i18n/locales';

interface LanguageSwitcherProps {
  current: Locale;
  /** "Language" in the current language, for screen readers. */
  label: string;
  /** Label and placeholder of the filter box. */
  searchLabel: string;
  /** Shown when the filter matches nothing. */
  noMatch: string;
}

/** Lowercase, without accents, so "cestina" finds "Čeština". */
function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/**
 * Everything a visitor might type to find a language: its own name, its code,
 * and its name in English and in the language of the page they are on
 * ("фінська" finds Suomi on the Ukrainian page). Built in the browser, as
 * Intl.DisplayNames output can differ between the server's ICU and the browser's.
 */
function searchTexts(pageLang: string): Map<Locale, string> {
  const namers: Intl.DisplayNames[] = [];
  for (const lang of [pageLang, 'en']) {
    try {
      namers.push(new Intl.DisplayNames([lang], { type: 'language' }));
    } catch {
      // Old browsers without Intl.DisplayNames still match own names and codes.
    }
  }
  const texts = new Map<Locale, string>();
  for (const l of LOCALES) {
    const names: string[] = [l.name, l.code, l.htmlLang];
    for (const namer of namers) {
      try {
        const name = namer.of(l.htmlLang);
        if (name) names.push(name);
      } catch {
        // An unknown tag only loses this one name.
      }
    }
    texts.set(l.code, fold(names.join(' ')));
  }
  return texts;
}

/**
 * Footer language switcher: a compact toggle that opens a grid of every
 * language under a filter box. The links are plain links in the page even
 * while it is closed, so search engines find each version from every other
 * one, and the grid works without JavaScript (only filtering needs it).
 */
export function LanguageSwitcher({ current, label, searchLabel, noMatch }: LanguageSwitcherProps) {
  const info = localeInfo(current);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState('');
  // The filter box is only rendered once it can work.
  const [texts, setTexts] = useState<Map<Locale, string> | null>(null);

  useEffect(() => {
    setTexts(searchTexts(info.htmlLang));
  }, [info.htmlLang]);

  const needle = fold(query.trim());
  const matches = useMemo(
    () => LOCALES.filter((l) => !needle || !texts || texts.get(l.code)!.includes(needle)),
    [needle, texts],
  );

  function close() {
    if (detailsRef.current) detailsRef.current.open = false;
    summaryRef.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && detailsRef.current?.open) {
      event.preventDefault();
      close();
    }
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Enter jumps to the first match, so typing "pol" + Enter opens Polski.
    if (event.key === 'Enter' && needle && matches.length > 0) {
      event.preventDefault();
      window.location.assign(localePath(matches[0].code));
    }
  }

  return (
    <details className="lang-switch" ref={detailsRef} onKeyDown={onKeyDown}>
      <summary className="lang-switch__summary" ref={summaryRef} title={label}>
        <GlobeIcon />
        <span className="sr-only">{label}: </span>
        {info.name}
      </summary>
      <div className="lang-switch__panel">
        {texts && (
          <input
            className="lang-switch__search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onSearchKeyDown}
            placeholder={searchLabel}
            aria-label={searchLabel}
            autoComplete="off"
            spellCheck={false}
          />
        )}
        <ul className="lang-switch__grid">
          {LOCALES.map((l) => (
            <li key={l.code} hidden={!matches.includes(l)}>
              <a
                href={localePath(l.code)}
                hrefLang={l.htmlLang}
                lang={l.htmlLang}
                aria-current={l.code === current ? 'page' : undefined}
              >
                {/* The name keeps its own direction, the cell follows the page's. */}
                <bdi dir={l.dir}>{l.name}</bdi>
              </a>
            </li>
          ))}
        </ul>
        {/* Always in the page, so screen readers announce it when it fills. */}
        <p className="lang-switch__empty" role="status">
          {matches.length === 0 ? noMatch : ''}
        </p>
      </div>
    </details>
  );
}
