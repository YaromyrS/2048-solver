import type { Messages } from './en';

/** Norwegian Bokmål. "KI" (kunstig intelligens) is the usual Norwegian word for AI. */
const no: Messages = {
  meta: {
    title: '2048 AI Solver – beste neste trekk i 2048, ett trykk per trekk',
    description:
      'Gratis KI for 2048 som viser deg det beste trekket i spillet du spiller nå. Legg inn brettet ditt én gang, og trykk deretter bare der hver nye brikke dukker opp. Kjører i nettleseren.',
  },
  tagline: 'Legg inn brettet ditt – KI regner flere trekk fram og finner det beste trekket for deg.',
  directions: { up: 'opp', down: 'ned', left: 'til venstre', right: 'til høyre' },
  directionLabels: { up: 'Opp', down: 'Ned', left: 'Venstre', right: 'Høyre' },
  topbar: {
    homeTitle: 'Tilbake til startskjermen',
    undo: 'Angre siste trekk',
    menu: 'Tilbake til menyen',
    restart: 'Start spillet på nytt',
  },
  landing: {
    start: 'Start',
    startTitle: 'Nytt spill: trykk på de to første brikkene dine og få det beste trekket',
    continue: 'Fortsett spill',
    continueTitle: 'Spiller du allerede? Skriv av brettet ditt eller importer et skjermbilde av det',
    hintLimit:
      'Som standard spiller KI opp til **1024** og unngår å lage en 2048, som avslutter spillet i mange versjoner. Du kan endre dette under **Avanserte innstillinger**.',
    hintContinue:
      'Midt i et spill? Bruk **Fortsett spill** for å gjenskape brettet ditt, eller importer et skjermbilde av det.',
    github: 'Kildekode på GitHub',
    donate: 'Støtt prosjektet',
    donateTitle: 'Gi et valgfritt beløp via monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Spill av demo',
    pause: 'Sett demo på pause',
    swipe: 'sveip {direction}',
  },
  info: {
    howHeading: 'Slik fungerer det',
    steps: [
      '**Legg inn brettet ditt.** Nytt spill? Trykk på de to første brikkene dine. Spiller du allerede? Bruk **Fortsett spill** for å skrive av brettet.',
      '**Sveip dit KI viser** i det ekte spillet ditt.',
      '**Trykk der den nye brikken dukket opp.** Ett trykk per trekk – KI tar seg av resten.',
    ],
    faqHeading: 'Spørsmål',
    faq: [
      {
        q: 'Hva slags KI er dette?',
        a: 'En søkealgoritme som spiller spillet, ikke en chatbot. For hver mulige retning regner den flere trekk fram, tar gjennomsnittet over alle rutene der neste toer eller firer kan dukke opp (expectimax-søk), og gir hver stilling poeng med heuristikken fra nneonneos kjente 2048-KI.',
      },
      {
        q: 'Hvilken strategi følger den?',
        a: 'Den klassiske: hold den største brikken i et hjørne og still opp de andre ved siden av den i synkende rekkefølge, samtidig som ruter holdes ledige og sammenslåinger klare. Å se hvilke trekk den velger, er en rask måte å bli bedre i 2048 selv.',
      },
      {
        q: 'Fungerer det med 2048-spillet mitt?',
        a: 'Ja, hvis det er standardspillet på 4×4 der en toer eller firer dukker opp etter hvert trekk: den opprinnelige nettversjonen og de fleste mobilapper.',
      },
      {
        q: 'Kan den lese brettet mitt fra et skjermbilde?',
        a: 'Ja. Velg **Fortsett spill** og importer et skjermbilde av spillet ditt (eller lim inn et). Den leser originalen 2048 og play2048.co, i lys og mørk modus. Sjekk brettet før du finner trekket: brikker den var usikker på, har en ramme rundt seg.',
      },
      {
        q: 'Er det gratis? Blir brettet mitt sendt noe sted?',
        a: 'Det er gratis, uten registrering og uten reklame. KI kjører helt i nettleseren din, så brettet forlater aldri enheten din. Skjermbilder leses også på enheten og lastes aldri opp.',
      },
    ],
  },
  board: {
    yourBoard: 'Brettet ditt',
    row: 'rad {row}: {cells}',
    empty: 'tom',
    emptyCell: 'Tom rute',
    tile: 'Brikke {value}',
    cell: '{what} i rad {row}, kolonne {col}',
    flagged: '{label} (sjekk)',
  },
  status: {
    calculating: 'Beregner beste trekk…',
    bestMove: 'Beste trekk: sveip {direction}.',
    outOfMoves: 'Du har ingen trekk igjen.',
  },
  setup: {
    lead: 'Legg ut de to første brikkene dine (begge er **2**): trykk på to tomme ruter.',
    progress: '{count}/{total} lagt ut.',
    cellHint: 'Legg en 2 her',
  },
  continueGame: {
    instruction:
      'Gjenskap spillet du holder på med: importer et skjermbilde av det, eller velg en verdi og trykk på ruter for å fylle brettet. Trykk på en fylt rute for å endre den, eller velg **Slett** for å tømme den.',
    clearCell: 'Tøm denne ruten',
    placeValue: 'Legg {value} her',
    solve: 'Finn beste trekk',
    solveTitle: 'Vis det beste trekket for dette brettet',
  },
  importShot: {
    button: 'Importer skjermbilde',
    reading: 'Leser skjermbildet…',
    title:
      'Fyll brettet fra et skjermbilde av spillet ditt. Det leses på denne enheten og lastes aldri opp.',
    pasteHint: 'eller lim inn et med Ctrl+V',
    readUnsure:
      'Leste brikker: {tiles}. Sjekk de med ramme ({unsure}), rett opp feil og finn så trekket.',
    readOk: 'Leste brikker: {tiles}. Sjekk at de stemmer med spillet ditt, og finn så trekket.',
    capLifted: 'Spillet ditt har allerede en {top}, så grensen for høyeste brikke er nå slått av.',
    noBoard: 'Fant ikke noe 2048-brett i bildet. Bruk et skjermbilde som viser hele brettet.',
    failed: 'Noe gikk galt under lesingen av bildet. Prøv et annet skjermbilde.',
    notImage: 'Filen er ikke et bilde.',
    tooLarge: 'Bildet er for stort (over 25 MB).',
    cannotOpen: 'Bildet kunne ikke åpnes.',
    noCanvas: 'Denne nettleseren kan ikke lese bildepikslene.',
  },
  palette: {
    label: 'Verdi på brikken som skal legges ut',
    erase: 'Slett',
    eraseTitle: 'Trykk på brikker på brettet for å slette dem',
    placeTitle: 'Trykk på ruter på brettet for å legge ut {value}',
  },
  proposal: {
    best: 'Beste trekk: sveip **{direction}**.',
    next: 'Gjør det trekket, og trykk så på det **uthevede** brettet der den nye brikken dukket opp.',
    capWarn: '{next} kan ikke lenger unngås – dette trekket lager den og avslutter spillet.',
    now: 'Nå',
    tapSpot: 'Trykk der den nye brikken er ↓',
    boardBefore: 'Brettet før trekket',
    boardAfter: 'Brettet etter trekket: trykk der den nye brikken dukket opp',
    cellHint: 'Trykk: en ny {value} her. Langt trykk eller høyreklikk: en {alt}',
    newTileValue: 'Verdien på den nye brikken',
    tapHint: 'Et trykk legger ut **{value}**, et langt trykk (eller høyreklikk) legger ut **{alt}**.',
    selectorLabel: 'Verdien på den nye brikken',
    selectorTitle: 'Den nye brikken er en {value}',
  },
  gameOver: {
    title: 'Du har ingen trekk igjen',
    finalBoard: 'Brettet til slutt',
    restart: 'Start på nytt',
    restartTitle: 'Start et nytt spill',
  },
  leave: {
    title: 'Forlate dette spillet?',
    message: 'Brettet og fremgangen din går tapt.',
    restart: 'Start på nytt',
    leave: 'Forlat',
    cancel: 'Avbryt',
    cancelTitle: 'Bli i dette spillet',
  },
  advanced: {
    summary: 'Avanserte innstillinger',
    summaryTitle: 'Angi den høyeste brikken KI kan lage',
    label: 'Høyeste tall før spillet slutter',
    noLimit: 'Ingen grense',
    hintNoLimit: 'Ingen grense: KI spiller for fullt for høyest mulig brikke.',
    hintCap:
      'KI spiller opp til {cap} og lager bare {next}, som avslutter spillet, når det ikke finnes noe annet trekk.',
  },
  footer: {
    language: 'Språk',
    search: 'Søk etter språk',
    noMatch: 'Ingen samsvarende språk',
  },
};

export default no;
