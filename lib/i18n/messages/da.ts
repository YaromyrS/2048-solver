import type { Messages } from './en';

const da: Messages = {
  meta: {
    title: '2048 AI Solver – det bedste næste træk i 2048, ét tryk pr. træk',
    description:
      'Gratis AI til 2048, der viser dig det bedste træk i det spil, du spiller lige nu. Indtast din spilleplade én gang, og tryk derefter bare der, hvor hver ny brik dukker op. Kører i din browser.',
  },
  tagline:
    'Indtast din spilleplade – AI regner flere træk frem og finder det bedste træk til dig.',
  directions: { up: 'op', down: 'ned', left: 'til venstre', right: 'til højre' },
  directionLabels: { up: 'Op', down: 'Ned', left: 'Venstre', right: 'Højre' },
  topbar: {
    homeTitle: 'Tilbage til startskærmen',
    undo: 'Fortryd sidste træk',
    menu: 'Tilbage til menuen',
    restart: 'Start spillet forfra',
  },
  landing: {
    start: 'Start',
    startTitle: 'Nyt spil: tryk på dine to første brikker, og få det bedste træk',
    continue: 'Fortsæt spil',
    continueTitle:
      'Spiller du allerede? Skriv din spilleplade af, eller importér et skærmbillede af den',
    hintLimit:
      'Som standard spiller AI op til **1024** og undgår at lave en 2048, som afslutter spillet i mange versioner. Det kan du ændre under **Avancerede indstillinger**.',
    hintContinue:
      'Midt i et spil? Brug **Fortsæt spil** til at genskabe din nuværende spilleplade, eller importér et skærmbillede af den.',
    github: 'Kildekode på GitHub',
    donate: 'Støt projektet',
    donateTitle: 'Giv et valgfrit beløb via monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Afspil demo',
    pause: 'Sæt demo på pause',
    swipe: 'stryg {direction}',
  },
  info: {
    howHeading: 'Sådan virker det',
    steps: [
      '**Indtast din spilleplade.** Nyt spil? Tryk på dine to første brikker. Spiller du allerede? Brug **Fortsæt spil** til at skrive din spilleplade af.',
      '**Stryg i den retning, AI viser**, i dit rigtige spil.',
      '**Tryk der, hvor den nye brik dukkede op.** Ét tryk pr. træk – AI klarer resten.',
    ],
    faqHeading: 'Spørgsmål',
    faq: [
      {
        q: 'Hvad er det for en AI?',
        a: 'En søgealgoritme, der spiller spillet, ikke en chatbot. For hver mulig retning regner den flere træk frem, tager gennemsnittet over alle felter, hvor den næste toer eller firer kan dukke op (expectimax-søgning), og giver hver stilling point med heuristikken fra nneonneos kendte 2048-AI.',
      },
      {
        q: 'Hvilken strategi følger den?',
        a: 'Den klassiske: hold den største brik i et hjørne, og stil de andre op ved siden af den i faldende rækkefølge, mens der holdes felter fri og sammenlægninger klar. At se, hvilke træk den vælger, er en hurtig måde selv at blive bedre til 2048 på.',
      },
      {
        q: 'Virker det med mit 2048-spil?',
        a: 'Ja, hvis det er standardspillet på 4×4, hvor der dukker en toer eller firer op efter hvert træk: den oprindelige webversion og de fleste mobilapps.',
      },
      {
        q: 'Kan den aflæse min spilleplade fra et skærmbillede?',
        a: 'Ja. Vælg **Fortsæt spil**, og importér et skærmbillede af dit spil (eller indsæt et). Den læser det originale 2048 og play2048.co, i lys og mørk tilstand. Tjek spillepladen, før du finder trækket: brikker, den var usikker på, har en ramme om sig.',
      },
      {
        q: 'Er det gratis? Bliver min spilleplade sendt nogen steder hen?',
        a: 'Det er gratis, uden tilmelding og uden reklamer. AI kører helt i din browser, så din spilleplade forlader aldrig din enhed. Skærmbilleder bliver også læst på enheden og aldrig uploadet.',
      },
    ],
  },
  board: {
    yourBoard: 'Din spilleplade',
    row: 'række {row}: {cells}',
    empty: 'tom',
    emptyCell: 'Tomt felt',
    tile: 'Brik {value}',
    cell: '{what} i række {row}, kolonne {col}',
    flagged: '{label} (tjek)',
  },
  status: {
    calculating: 'Beregner bedste træk…',
    bestMove: 'Bedste træk: stryg {direction}.',
    outOfMoves: 'Du har ikke flere træk.',
  },
  setup: {
    lead: 'Læg dine to første brikker (begge er **2**): tryk på to tomme felter.',
    progress: '{count}/{total} lagt.',
    cellHint: 'Læg en 2 her',
  },
  continueGame: {
    instruction:
      'Genskab dit igangværende spil: importér et skærmbillede af det, eller vælg en værdi, og tryk på felter for at udfylde spillepladen. Tryk på et udfyldt felt for at ændre det, eller vælg **Slet** for at tømme det.',
    clearCell: 'Tøm dette felt',
    placeValue: 'Læg {value} her',
    solve: 'Find bedste træk',
    solveTitle: 'Vis det bedste træk for denne spilleplade',
  },
  importShot: {
    button: 'Importér skærmbillede',
    reading: 'Læser skærmbilledet…',
    title:
      'Udfyld spillepladen fra et skærmbillede af dit spil. Det læses på denne enhed og bliver aldrig uploadet.',
    pasteHint: 'eller indsæt et med Ctrl+V',
    readUnsure:
      'Aflæste brikker: {tiles}. Tjek dem med ramme ({unsure}), ret dem, der er forkerte, og find så trækket.',
    readOk: 'Aflæste brikker: {tiles}. Tjek, at de passer med dit spil, og find så trækket.',
    capLifted: 'Dit spil har allerede en {top}, så grænsen for den højeste brik er nu slået fra.',
    noBoard:
      'Fandt ingen 2048-spilleplade i billedet. Brug et skærmbillede, der viser hele spillepladen.',
    failed: 'Noget gik galt under læsningen af billedet. Prøv et andet skærmbillede.',
    notImage: 'Filen er ikke et billede.',
    tooLarge: 'Billedet er for stort (over 25 MB).',
    cannotOpen: 'Billedet kunne ikke åbnes.',
    noCanvas: 'Denne browser kan ikke læse billedets pixels.',
  },
  palette: {
    label: 'Værdi af brikken, der skal lægges',
    erase: 'Slet',
    eraseTitle: 'Tryk på brikker på spillepladen for at slette dem',
    placeTitle: 'Tryk på felter på spillepladen for at lægge {value}',
  },
  proposal: {
    best: 'Bedste træk: stryg **{direction}**.',
    next: 'Lav det træk, og tryk så på den **fremhævede** spilleplade der, hvor den nye brik dukkede op.',
    capWarn: '{next} kan ikke længere undgås – dette træk danner den og afslutter spillet.',
    now: 'Nu',
    tapSpot: 'Tryk der, hvor den nye brik er ↓',
    boardBefore: 'Spillepladen før trækket',
    boardAfter: 'Spillepladen efter trækket: tryk der, hvor den nye brik dukkede op',
    cellHint: 'Tryk: en ny {value} her. Langt tryk eller højreklik: en {alt}',
    newTileValue: 'Den nye briks værdi',
    tapHint: 'Et tryk lægger **{value}**, et langt tryk (eller højreklik) lægger **{alt}**.',
    selectorLabel: 'Den nye briks værdi',
    selectorTitle: 'Den nye brik er en {value}',
  },
  gameOver: {
    title: 'Du har ikke flere træk',
    finalBoard: 'Endelig spilleplade',
    restart: 'Start forfra',
    restartTitle: 'Start et nyt spil',
  },
  leave: {
    title: 'Forlad dette spil?',
    message: 'Din nuværende spilleplade og dine fremskridt går tabt.',
    restart: 'Start forfra',
    leave: 'Forlad',
    cancel: 'Annuller',
    cancelTitle: 'Bliv i dette spil',
  },
  advanced: {
    summary: 'Avancerede indstillinger',
    summaryTitle: 'Angiv den højeste brik, som AI må lave',
    label: 'Højeste tal før spillets slutning',
    noLimit: 'Ingen grænse',
    hintNoLimit: 'Ingen grænse: AI spiller helt ud efter den højest mulige brik.',
    hintCap:
      'AI spiller op til {cap} og laver kun {next}, som afslutter spillet, når der ikke er andre træk.',
  },
  footer: {
    language: 'Sprog',
    search: 'Søg efter sprog',
    noMatch: 'Intet sprog matcher',
  },
};

export default da;
