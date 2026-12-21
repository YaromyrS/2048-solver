import type { Messages } from './en';

/**
 * Czech nouns after a number change with the count, so counts stand on their
 * own ("Rozpoznané dlaždice: 12") instead of before a noun.
 */
const cs: Messages = {
  meta: {
    title: '2048 AI Solver – nejlepší další tah ve hře 2048, jedno klepnutí na tah',
    description:
      'Bezplatná AI pro 2048, která vám poradí nejlepší tah ve hře, kterou právě hrajete. Zadejte desku jednou a pak už jen klepněte tam, kde se objeví každá nová dlaždice. Funguje v prohlížeči.',
  },
  tagline: 'Zadejte svou desku – AI propočítá několik tahů dopředu a najde vám ten nejlepší.',
  directions: { up: 'nahoru', down: 'dolů', left: 'doleva', right: 'doprava' },
  directionLabels: { up: 'Nahoru', down: 'Dolů', left: 'Doleva', right: 'Doprava' },
  topbar: {
    homeTitle: 'Zpět na úvodní obrazovku',
    undo: 'Vrátit poslední tah',
    menu: 'Zpět do menu',
    restart: 'Začít hru znovu',
  },
  landing: {
    start: 'Začít',
    startTitle: 'Nová hra: klepněte na své první dvě dlaždice a získejte nejlepší tah',
    continue: 'Pokračovat ve hře',
    continueTitle: 'Už hrajete? Přepište svou desku, nebo importujte její snímek obrazovky',
    hintLimit:
      'Ve výchozím nastavení AI hraje do **1024** a vyhýbá se vytvoření dlaždice 2048, která v mnoha verzích hru ukončí. Změnit to můžete v části **Pokročilá nastavení**.',
    hintContinue:
      'Jste uprostřed hry? Tlačítkem **Pokračovat ve hře** obnovte svou aktuální desku, nebo importujte její snímek obrazovky.',
    github: 'Zdrojový kód na GitHubu',
    donate: 'Podpořte tento projekt',
    donateTitle: 'Přispějte libovolnou částkou přes monobank',
  },
  demo: {
    label: 'Ukázka',
    play: 'Přehrát ukázku',
    pause: 'Pozastavit ukázku',
    swipe: 'posuňte {direction}',
  },
  info: {
    howHeading: 'Jak to funguje',
    steps: [
      '**Zadejte svou desku.** Nová hra? Klepněte na své první dvě dlaždice. Už hrajete? Tlačítkem **Pokračovat ve hře** desku přepište.',
      '**Posuňte tím směrem, který ukáže AI**, ve své skutečné hře.',
      '**Klepněte tam, kde se objevila nová dlaždice.** Jedno klepnutí na tah, o zbytek se postará AI.',
    ],
    faqHeading: 'Otázky',
    faq: [
      {
        q: 'Co je to za AI?',
        a: 'Vyhledávací algoritmus, který hraje hru, ne chatbot. Pro každý možný směr propočítá několik tahů dopředu, zprůměruje výsledky přes všechna místa, kde se může objevit další 2 nebo 4 (prohledávání expectimax), a každou pozici ohodnotí heuristikou ze známé AI pro 2048 od nneonneo.',
      },
      {
        q: 'Jakou strategii používá?',
        a: 'Klasickou: největší dlaždici drží v rohu a ostatní řadí vedle ní sestupně, přičemž nechává volná políčka a připravená spojení. Sledovat, jaké tahy volí, je rychlý způsob, jak se ve hře 2048 sami zlepšit.',
      },
      {
        q: 'Bude fungovat s mou hrou 2048?',
        a: 'Ano, pokud jde o standardní hru 4×4, ve které se po každém tahu objeví 2 nebo 4: původní webová verze a většina mobilních aplikací.',
      },
      {
        q: 'Umí přečíst mou desku ze snímku obrazovky?',
        a: 'Ano. Zvolte **Pokračovat ve hře** a importujte snímek obrazovky své hry (nebo ho vložte). Rozpozná původní 2048 i play2048.co, ve světlém i tmavém režimu. Než začnete hledat tah, desku zkontrolujte: dlaždice rozpoznané s nejistotou jsou orámované.',
      },
      {
        q: 'Je to zdarma? Posílá se moje deska někam?',
        a: 'Je to zdarma, bez registrace a bez reklam. AI běží celá ve vašem prohlížeči, takže deska nikdy neopustí vaše zařízení. Snímky obrazovky se také čtou ve vašem zařízení a nikam se nenahrávají.',
      },
    ],
  },
  board: {
    yourBoard: 'Vaše deska',
    row: 'řádek {row}: {cells}',
    empty: 'prázdné',
    emptyCell: 'Prázdné políčko',
    tile: 'Dlaždice {value}',
    cell: '{what}, řádek {row}, sloupec {col}',
    flagged: '{label} (zkontrolujte)',
  },
  status: {
    calculating: 'Počítám nejlepší tah…',
    bestMove: 'Nejlepší tah: posuňte {direction}.',
    outOfMoves: 'Už nemáte žádné tahy.',
  },
  setup: {
    lead: 'Položte své první dvě dlaždice (obě jsou **2**): klepněte na dvě prázdná políčka.',
    progress: 'Položeno {count}/{total}.',
    cellHint: 'Položit sem 2',
  },
  continueGame: {
    instruction:
      'Obnovte svou rozehranou hru: importujte její snímek obrazovky, nebo vyberte hodnotu a klepáním na políčka vyplňte desku. Klepnutím na obsazené políčko ho změníte, volbou **Smazat** ho vyprázdníte.',
    clearCell: 'Vyprázdnit toto políčko',
    placeValue: 'Položit sem {value}',
    solve: 'Najít nejlepší tah',
    solveTitle: 'Zobrazit nejlepší tah pro tuto desku',
  },
  importShot: {
    button: 'Importovat snímek',
    reading: 'Čtu snímek obrazovky…',
    title:
      'Vyplňte desku ze snímku obrazovky své hry. Snímek se čte v tomto zařízení a nikam se nenahrává.',
    pasteHint: 'nebo ho vložte pomocí Ctrl+V',
    readUnsure:
      'Rozpoznané dlaždice: {tiles}. Zkontrolujte orámované ({unsure}), opravte chybné a pak hledejte tah.',
    readOk: 'Rozpoznané dlaždice: {tiles}. Zkontrolujte, že odpovídají vaší hře, a pak hledejte tah.',
    capLifted: 'Ve vaší hře už je dlaždice {top}, takže limit největší dlaždice je vypnutý.',
    noBoard:
      'Na tomto obrázku se nepodařilo najít desku 2048. Použijte snímek, na kterém je vidět celá deska.',
    failed: 'Při čtení obrázku se něco pokazilo. Zkuste jiný snímek obrazovky.',
    notImage: 'Tento soubor není obrázek.',
    tooLarge: 'Obrázek je příliš velký (přes 25 MB).',
    cannotOpen: 'Obrázek se nepodařilo otevřít.',
    noCanvas: 'Tento prohlížeč neumí číst pixely obrázku.',
  },
  palette: {
    label: 'Hodnota dlaždice k položení',
    erase: 'Smazat',
    eraseTitle: 'Klepáním na dlaždice na desce je smažete',
    placeTitle: 'Klepáním na políčka desky položíte {value}',
  },
  proposal: {
    best: 'Nejlepší tah: posuňte **{direction}**.',
    next: 'Proveďte tento tah a pak na **zvýrazněné** desce klepněte tam, kde se objevila nová dlaždice.',
    capWarn: 'Dlaždici {next} už se nedá vyhnout: tento tah ji vytvoří a ukončí hru.',
    now: 'Teď',
    tapSpot: 'Klepněte na místo nové dlaždice ↓',
    boardBefore: 'Deska před tahem',
    boardAfter: 'Deska po tahu: klepněte tam, kde se objevila nová dlaždice',
    cellHint: 'Klepnutí: nová dlaždice {value}. Dlouhé podržení nebo pravé tlačítko: {alt}',
    newTileValue: 'Hodnota nové dlaždice',
    tapHint: 'Klepnutí položí **{value}**, dlouhé podržení (nebo pravé tlačítko) položí **{alt}**.',
    selectorLabel: 'Hodnota nové dlaždice',
    selectorTitle: 'Nová dlaždice je {value}',
  },
  gameOver: {
    title: 'Už nemáte žádné tahy',
    finalBoard: 'Konečná deska',
    restart: 'Hrát znovu',
    restartTitle: 'Začít novou hru',
  },
  leave: {
    title: 'Opustit tuto hru?',
    message: 'Aktuální deska a postup se ztratí.',
    restart: 'Začít znovu',
    leave: 'Odejít',
    cancel: 'Zrušit',
    cancelTitle: 'Zůstat v této hře',
  },
  advanced: {
    summary: 'Pokročilá nastavení',
    summaryTitle: 'Nastavit největší dlaždici, kterou smí AI vytvořit',
    label: 'Nejvyšší číslo před koncem hry',
    noLimit: 'Bez limitu',
    hintNoLimit: 'Bez limitu: AI hraje naplno o co největší dlaždici.',
    hintCap:
      'AI hraje do {cap} a dlaždici {next}, která ukončí hru, vytvoří jen tehdy, když nezbývá žádný jiný tah.',
  },
  footer: {
    language: 'Jazyk',
    search: 'Najít jazyk',
    noMatch: 'Žádný odpovídající jazyk',
  },
};

export default cs;
