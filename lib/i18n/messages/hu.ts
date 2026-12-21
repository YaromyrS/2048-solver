import type { Messages } from './en';

/**
 * Hungarian suffixes and the article (a/az) follow how a number is read aloud
 * ("1024-ig", "az 1024"), so a `{placeholder}` number never gets a suffix or an
 * article; "{value} értékű lapka" and similar phrasings carry them instead.
 * "MI" (mesterséges intelligencia) is the usual Hungarian word for AI.
 */
const hu: Messages = {
  meta: {
    title: '2048 AI Solver – a legjobb következő lépés a 2048-ban, egy koppintás lépésenként',
    description:
      'Ingyenes 2048 MI, amely megmondja a legjobb lépést abban a játékban, amelyet éppen játszol. Add meg a táblát egyszer, utána csak koppints oda, ahol az új lapka megjelenik. A böngésződben fut.',
  },
  tagline:
    'Add meg a táblád – az MI több lépéssel előre számol, és megtalálja neked a legjobb lépést.',
  directions: { up: 'felfelé', down: 'lefelé', left: 'balra', right: 'jobbra' },
  directionLabels: { up: 'Fel', down: 'Le', left: 'Balra', right: 'Jobbra' },
  topbar: {
    homeTitle: 'Vissza a kezdőképernyőre',
    undo: 'Utolsó lépés visszavonása',
    menu: 'Vissza a menübe',
    restart: 'Játék újraindítása',
  },
  landing: {
    start: 'Kezdés',
    startTitle: 'Új játék: koppints az első két lapkádra, és megkapod a legjobb lépést',
    continue: 'Játék folytatása',
    continueTitle: 'Már játszol? Másold át a táblád, vagy importálj róla képernyőképet',
    hintLimit:
      'Alapértelmezés szerint az MI **1024**-ig játszik, és nem hoz létre 2048-as lapkát, mert az sok változatban véget vet a játéknak. Ezt a **Speciális beállítások** alatt módosíthatod.',
    hintContinue:
      'Játék közben jársz? A **Játék folytatása** gombbal újraépítheted a jelenlegi táblád, vagy importálhatsz róla képernyőképet.',
    github: 'Forráskód a GitHubon',
    donate: 'Támogasd a projektet',
    donateTitle: 'Adományozz tetszőleges összeget a monobankon keresztül',
  },
  demo: {
    label: 'Bemutató',
    play: 'Bemutató lejátszása',
    pause: 'Bemutató szüneteltetése',
    swipe: 'csúsztass {direction}',
  },
  info: {
    howHeading: 'Hogyan működik?',
    steps: [
      '**Add meg a táblád.** Új játék? Koppints az első két lapkádra. Már játszol? A **Játék folytatása** gombbal másold át a táblád.',
      '**Csúsztass abba az irányba, amelyet az MI mutat**, a valódi játékodban.',
      '**Koppints oda, ahol az új lapka megjelent.** Lépésenként egy koppintás – a többit az MI intézi.',
    ],
    faqHeading: 'Kérdések',
    faq: [
      {
        q: 'Milyen MI ez?',
        a: 'Játékra írt keresőalgoritmus, nem chatbot. Minden lehetséges irányra több lépéssel előre számol, az összes olyan mezőre átlagol, ahol a következő 2-es vagy 4-es megjelenhet (expectimax keresés), és minden állást nneonneo ismert 2048 MI-jének heurisztikájával pontoz.',
      },
      {
        q: 'Milyen stratégiát követ?',
        a: 'A klasszikusat: a legnagyobb lapkát egy sarokban tartja, a többit csökkenő sorrendben mellé sorakoztatja, közben szabad mezőket és kész összevonásokat hagy. Ha figyeled, milyen lépéseket választ, gyorsan te is jobb leszel a 2048-ban.',
      },
      {
        q: 'Működik az én 2048-as játékommal?',
        a: 'Igen, ha a szokásos 4×4-es játékról van szó, amelyben minden lépés után megjelenik egy 2-es vagy egy 4-es: az eredeti webes változat és a legtöbb mobilalkalmazás.',
      },
      {
        q: 'Be tudja olvasni a táblámat egy képernyőképről?',
        a: 'Igen. Válaszd a **Játék folytatása** lehetőséget, és importálj képernyőképet a játékodról (vagy illeszd be). Felismeri az eredeti 2048-at és a play2048.co-t, világos és sötét módban is. Mielőtt lépést keresel, ellenőrizd a táblát: azok a lapkák, amelyekben nem volt biztos, keretet kapnak.',
      },
      {
        q: 'Ingyenes? Elküldi valahova a táblámat?',
        a: 'Ingyenes, regisztráció és reklámok nélkül. Az MI teljes egészében a böngésződben fut, így a táblád soha nem hagyja el az eszközödet. A képernyőképeket is az eszközödön olvassa be, és soha nem tölti fel őket.',
      },
    ],
  },
  board: {
    yourBoard: 'A táblád',
    row: '{row}. sor: {cells}',
    empty: 'üres',
    emptyCell: 'Üres mező',
    tile: 'Lapka: {value}',
    cell: '{what}, {row}. sor, {col}. oszlop',
    flagged: '{label} (ellenőrizd)',
  },
  status: {
    calculating: 'A legjobb lépés kiszámítása…',
    bestMove: 'Legjobb lépés: csúsztass {direction}.',
    outOfMoves: 'Nincs több lépésed.',
  },
  setup: {
    lead: 'Tedd le az első két lapkádat (mindkettő **2**): koppints két üres mezőre.',
    progress: '{count}/{total} lerakva.',
    cellHint: 'Tegyél ide 2-est',
  },
  continueGame: {
    instruction:
      'Építsd újra a folyamatban lévő játékodat: importálj róla képernyőképet, vagy válassz egy értéket, és koppints a mezőkre a tábla kitöltéséhez. Egy kitöltött mezőre koppintva módosíthatod, a **Törlés** választásával kiürítheted.',
    clearCell: 'Mező kiürítése',
    placeValue: 'Tegyél ide {value} értékű lapkát',
    solve: 'Legjobb lépés keresése',
    solveTitle: 'A legjobb lépés megjelenítése ehhez a táblához',
  },
  importShot: {
    button: 'Képernyőkép importálása',
    reading: 'Képernyőkép beolvasása…',
    title:
      'Töltsd ki a táblát a játékodról készült képernyőképből. A képet ez az eszköz olvassa be, és soha nem tölti fel.',
    pasteHint: 'vagy illeszd be a Ctrl+V billentyűkkel',
    readUnsure:
      'Beolvasott lapkák: {tiles}. Ellenőrizd a kerettel jelölteket ({unsure}), javítsd a hibásakat, aztán keress lépést.',
    readOk: 'Beolvasott lapkák: {tiles}. Ellenőrizd, hogy egyeznek-e a játékoddal, aztán keress lépést.',
    capLifted:
      'A játékodban már van {top} értékű lapka, ezért a legnagyobb lapka korlátja most ki van kapcsolva.',
    noBoard:
      'Ezen a képen nem található 2048-as tábla. Olyan képernyőképet használj, amelyen az egész tábla látszik.',
    failed: 'Hiba történt a kép beolvasása közben. Próbálkozz egy másik képernyőképpel.',
    notImage: 'Ez a fájl nem kép.',
    tooLarge: 'A kép túl nagy (több mint 25 MB).',
    cannotOpen: 'A képet nem sikerült megnyitni.',
    noCanvas: 'Ez a böngésző nem tudja beolvasni a kép képpontjait.',
  },
  palette: {
    label: 'A lerakandó lapka értéke',
    erase: 'Törlés',
    eraseTitle: 'Koppints a táblán lévő lapkákra a törlésükhöz',
    placeTitle: 'Koppints a tábla mezőire, hogy {value} értékű lapkát rakj le',
  },
  proposal: {
    best: 'Legjobb lépés: csúsztass **{direction}**.',
    next: 'Tedd meg ezt a lépést, aztán a **kiemelt** táblán koppints oda, ahol az új lapka megjelent.',
    capWarn: '{next} értékű lapka már nem kerülhető el: ez a lépés létrehozza, és véget vet a játéknak.',
    now: 'Most',
    tapSpot: 'Koppints az új lapka helyére ↓',
    boardBefore: 'A tábla a lépés előtt',
    boardAfter: 'A tábla a lépés után: koppints oda, ahol az új lapka megjelent',
    cellHint: 'Koppintás: ide egy új {value}. Hosszú nyomás vagy jobb klikk: egy {alt}',
    newTileValue: 'Az új lapka értéke',
    tapHint:
      'A koppintás **{value}** értékű lapkát rak le, a hosszú nyomás (vagy jobb klikk) **{alt}** értékűt.',
    selectorLabel: 'Az új lapka értéke',
    selectorTitle: 'Az új lapka értéke: {value}',
  },
  gameOver: {
    title: 'Nincs több lépésed',
    finalBoard: 'Végső tábla',
    restart: 'Újrakezdés',
    restartTitle: 'Új játék indítása',
  },
  leave: {
    title: 'Kilépsz ebből a játékból?',
    message: 'A jelenlegi táblád és az előrehaladásod elveszik.',
    restart: 'Újrakezdés',
    leave: 'Kilépés',
    cancel: 'Mégse',
    cancelTitle: 'Maradok ebben a játékban',
  },
  advanced: {
    summary: 'Speciális beállítások',
    summaryTitle: 'Állítsd be a legnagyobb lapkát, amelyet az MI létrehozhat',
    label: 'Legnagyobb szám a játék vége előtt',
    noLimit: 'Nincs korlát',
    hintNoLimit: 'Nincs korlát: az MI teljes erővel a lehető legnagyobb lapkáért játszik.',
    hintCap:
      'Az MI {cap} értékig játszik, a játékot lezáró {next} értékű lapkát pedig csak akkor hozza létre, ha nincs más lépés.',
  },
  footer: {
    language: 'Nyelv',
    search: 'Nyelv keresése',
    noMatch: 'Nincs ilyen nyelv',
  },
};

export default hu;
