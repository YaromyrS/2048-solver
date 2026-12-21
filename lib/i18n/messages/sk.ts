import type { Messages } from './en';

/**
 * Slovak nouns after a number change with the count, so counts stand on their
 * own ("Rozpoznané dlaždice: 12") instead of before a noun.
 */
const sk: Messages = {
  meta: {
    title: '2048 AI Solver – najlepší ďalší ťah v hre 2048, jedno ťuknutie na ťah',
    description:
      'Bezplatná AI pre 2048, ktorá vám poradí najlepší ťah v hre, ktorú práve hráte. Zadajte hraciu plochu raz a potom už len ťuknite tam, kde sa objaví každá nová dlaždica. Funguje v prehliadači.',
  },
  tagline:
    'Zadajte svoju hraciu plochu – AI prepočíta niekoľko ťahov dopredu a nájde vám ten najlepší.',
  directions: { up: 'nahor', down: 'nadol', left: 'doľava', right: 'doprava' },
  directionLabels: { up: 'Nahor', down: 'Nadol', left: 'Doľava', right: 'Doprava' },
  topbar: {
    homeTitle: 'Späť na úvodnú obrazovku',
    undo: 'Vrátiť posledný ťah',
    menu: 'Späť do menu',
    restart: 'Začať hru odznova',
  },
  landing: {
    start: 'Začať',
    startTitle: 'Nová hra: ťuknite na svoje prvé dve dlaždice a získajte najlepší ťah',
    continue: 'Pokračovať v hre',
    continueTitle:
      'Už hráte? Prepíšte svoju hraciu plochu alebo importujte jej snímku obrazovky',
    hintLimit:
      'Predvolene AI hrá do **1024** a vyhýba sa vytvoreniu dlaždice 2048, ktorá v mnohých verziách ukončí hru. Zmeniť to môžete v časti **Rozšírené nastavenia**.',
    hintContinue:
      'Ste uprostred hry? Tlačidlom **Pokračovať v hre** obnovte svoju aktuálnu hraciu plochu alebo importujte jej snímku obrazovky.',
    github: 'Zdrojový kód na GitHube',
    donate: 'Podporte tento projekt',
    donateTitle: 'Prispejte ľubovoľnou sumou cez monobank',
  },
  demo: {
    label: 'Ukážka',
    play: 'Prehrať ukážku',
    pause: 'Pozastaviť ukážku',
    swipe: 'posuňte {direction}',
  },
  info: {
    howHeading: 'Ako to funguje',
    steps: [
      '**Zadajte svoju hraciu plochu.** Nová hra? Ťuknite na svoje prvé dve dlaždice. Už hráte? Tlačidlom **Pokračovať v hre** plochu prepíšte.',
      '**Posuňte tým smerom, ktorý ukáže AI**, vo svojej skutočnej hre.',
      '**Ťuknite tam, kde sa objavila nová dlaždica.** Jedno ťuknutie na ťah, o zvyšok sa postará AI.',
    ],
    faqHeading: 'Otázky',
    faq: [
      {
        q: 'Čo je to za AI?',
        a: 'Vyhľadávací algoritmus, ktorý hrá hru, nie chatbot. Pre každý možný smer prepočíta niekoľko ťahov dopredu, spriemeruje výsledky cez všetky miesta, kde sa môže objaviť ďalšia 2 alebo 4 (prehľadávanie expectimax), a každú pozíciu ohodnotí heuristikou zo známej AI pre 2048 od nneonneo.',
      },
      {
        q: 'Akú stratégiu používa?',
        a: 'Klasickú: najväčšiu dlaždicu drží v rohu a ostatné radí vedľa nej zostupne, pričom necháva voľné políčka a pripravené spojenia. Sledovať, aké ťahy volí, je rýchly spôsob, ako sa v hre 2048 sami zlepšiť.',
      },
      {
        q: 'Bude fungovať s mojou hrou 2048?',
        a: 'Áno, ak ide o štandardnú hru 4×4, v ktorej sa po každom ťahu objaví 2 alebo 4: pôvodná webová verzia a väčšina mobilných aplikácií.',
      },
      {
        q: 'Dokáže prečítať moju hraciu plochu zo snímky obrazovky?',
        a: 'Áno. Zvoľte **Pokračovať v hre** a importujte snímku obrazovky svojej hry (alebo ju vložte). Rozpozná pôvodnú 2048 aj play2048.co, vo svetlom aj tmavom režime. Skôr než začnete hľadať ťah, plochu skontrolujte: dlaždice rozpoznané s neistotou sú orámované.',
      },
      {
        q: 'Je to zadarmo? Posiela sa moja hracia plocha niekam?',
        a: 'Je to zadarmo, bez registrácie a bez reklám. AI beží celá vo vašom prehliadači, takže hracia plocha nikdy neopustí vaše zariadenie. Snímky obrazovky sa tiež čítajú vo vašom zariadení a nikam sa nenahrávajú.',
      },
    ],
  },
  board: {
    yourBoard: 'Vaša hracia plocha',
    row: 'riadok {row}: {cells}',
    empty: 'prázdne',
    emptyCell: 'Prázdne políčko',
    tile: 'Dlaždica {value}',
    cell: '{what}, riadok {row}, stĺpec {col}',
    flagged: '{label} (skontrolujte)',
  },
  status: {
    calculating: 'Počítam najlepší ťah…',
    bestMove: 'Najlepší ťah: posuňte {direction}.',
    outOfMoves: 'Už nemáte žiadne ťahy.',
  },
  setup: {
    lead: 'Položte svoje prvé dve dlaždice (obe sú **2**): ťuknite na dve prázdne políčka.',
    progress: 'Položené {count}/{total}.',
    cellHint: 'Položiť sem 2',
  },
  continueGame: {
    instruction:
      'Obnovte svoju rozohratú hru: importujte jej snímku obrazovky alebo vyberte hodnotu a ťukaním na políčka vyplňte hraciu plochu. Ťuknutím na obsadené políčko ho zmeníte, voľbou **Vymazať** ho vyprázdnite.',
    clearCell: 'Vyprázdniť toto políčko',
    placeValue: 'Položiť sem {value}',
    solve: 'Nájsť najlepší ťah',
    solveTitle: 'Zobraziť najlepší ťah pre túto hraciu plochu',
  },
  importShot: {
    button: 'Importovať snímku',
    reading: 'Čítam snímku obrazovky…',
    title:
      'Vyplňte hraciu plochu zo snímky obrazovky svojej hry. Snímka sa číta v tomto zariadení a nikam sa nenahráva.',
    pasteHint: 'alebo ju vložte pomocou Ctrl+V',
    readUnsure:
      'Rozpoznané dlaždice: {tiles}. Skontrolujte orámované ({unsure}), opravte chybné a potom hľadajte ťah.',
    readOk: 'Rozpoznané dlaždice: {tiles}. Skontrolujte, či zodpovedajú vašej hre, a potom hľadajte ťah.',
    capLifted: 'Vo vašej hre už je dlaždica {top}, takže limit najväčšej dlaždice je vypnutý.',
    noBoard:
      'Na tomto obrázku sa nepodarilo nájsť hraciu plochu 2048. Použite snímku, na ktorej je vidieť celú plochu.',
    failed: 'Pri čítaní obrázka sa niečo pokazilo. Skúste inú snímku obrazovky.',
    notImage: 'Tento súbor nie je obrázok.',
    tooLarge: 'Obrázok je príliš veľký (viac ako 25 MB).',
    cannotOpen: 'Obrázok sa nepodarilo otvoriť.',
    noCanvas: 'Tento prehliadač nevie čítať pixely obrázka.',
  },
  palette: {
    label: 'Hodnota dlaždice na položenie',
    erase: 'Vymazať',
    eraseTitle: 'Ťukaním na dlaždice na ploche ich vymažete',
    placeTitle: 'Ťukaním na políčka plochy položíte {value}',
  },
  proposal: {
    best: 'Najlepší ťah: posuňte **{direction}**.',
    next: 'Urobte tento ťah a potom na **zvýraznenej** ploche ťuknite tam, kde sa objavila nová dlaždica.',
    capWarn: 'Dlaždici {next} sa už nedá vyhnúť: tento ťah ju vytvorí a ukončí hru.',
    now: 'Teraz',
    tapSpot: 'Ťuknite na miesto novej dlaždice ↓',
    boardBefore: 'Plocha pred ťahom',
    boardAfter: 'Plocha po ťahu: ťuknite tam, kde sa objavila nová dlaždica',
    cellHint: 'Ťuknutie: nová dlaždica {value}. Dlhé podržanie alebo pravé tlačidlo: {alt}',
    newTileValue: 'Hodnota novej dlaždice',
    tapHint: 'Ťuknutie položí **{value}**, dlhé podržanie (alebo pravé tlačidlo) položí **{alt}**.',
    selectorLabel: 'Hodnota novej dlaždice',
    selectorTitle: 'Nová dlaždica je {value}',
  },
  gameOver: {
    title: 'Už nemáte žiadne ťahy',
    finalBoard: 'Konečná hracia plocha',
    restart: 'Hrať znova',
    restartTitle: 'Začať novú hru',
  },
  leave: {
    title: 'Opustiť túto hru?',
    message: 'Aktuálna hracia plocha a postup sa stratia.',
    restart: 'Začať odznova',
    leave: 'Odísť',
    cancel: 'Zrušiť',
    cancelTitle: 'Zostať v tejto hre',
  },
  advanced: {
    summary: 'Rozšírené nastavenia',
    summaryTitle: 'Nastaviť najväčšiu dlaždicu, ktorú smie AI vytvoriť',
    label: 'Najvyššie číslo pred koncom hry',
    noLimit: 'Bez limitu',
    hintNoLimit: 'Bez limitu: AI hrá naplno o čo najväčšiu dlaždicu.',
    hintCap:
      'AI hrá do {cap} a dlaždicu {next}, ktorá ukončí hru, vytvorí len vtedy, keď nezostáva žiadny iný ťah.',
  },
  footer: {
    language: 'Jazyk',
    search: 'Nájsť jazyk',
    noMatch: 'Žiadny zodpovedajúci jazyk',
  },
};

export default sk;
