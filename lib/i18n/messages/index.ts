import type { Locale } from '@/lib/i18n/locales';
import ar from './ar';
import az from './az';
import bg from './bg';
import bn from './bn';
import ca from './ca';
import cs from './cs';
import da from './da';
import de from './de';
import el from './el';
import en, { type Messages } from './en';
import es from './es';
import et from './et';
import fa from './fa';
import fi from './fi';
import fil from './fil';
import fr from './fr';
import he from './he';
import hi from './hi';
import hr from './hr';
import hu from './hu';
import id from './id';
import it from './it';
import ja from './ja';
import ko from './ko';
import lt from './lt';
import ms from './ms';
import nl from './nl';
import no from './no';
import pl from './pl';
import pt from './pt';
import ro from './ro';
import sk from './sk';
import sr from './sr';
import sv from './sv';
import th from './th';
import tr from './tr';
import uk from './uk';
import ur from './ur';
import vi from './vi';
import zhHant from './zh-hant';

export type { Messages };

/**
 * All dictionaries, in the switcher order of LOCALES. Import this only from
 * server code (layouts, pages, metadata routes): a page hands its one
 * dictionary to the client through I18nProvider, so the other languages never
 * reach the browser.
 */
export const MESSAGES: Record<Locale, Messages> = {
  az,
  id,
  ms,
  ca,
  cs,
  da,
  de,
  et,
  en,
  es,
  fil,
  fr,
  hr,
  it,
  lt,
  hu,
  nl,
  no,
  pl,
  pt,
  ro,
  sk,
  fi,
  sv,
  vi,
  tr,
  el,
  bg,
  sr,
  uk,
  he,
  ar,
  fa,
  ur,
  hi,
  bn,
  th,
  ko,
  ja,
  'zh-hant': zhHant,
};

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}
