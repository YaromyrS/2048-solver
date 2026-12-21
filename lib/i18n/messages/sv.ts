import type { Messages } from './en';

const sv: Messages = {
  meta: {
    title: '2048 AI Solver – bästa nästa drag i 2048, ett tryck per drag',
    description:
      'Gratis AI för 2048 som visar dig det bästa draget i spelet du spelar just nu. Mata in din spelplan en gång och tryck sedan bara där varje ny bricka dyker upp. Körs i webbläsaren.',
  },
  tagline: 'Mata in din spelplan – AI räknar flera drag framåt och hittar det bästa draget åt dig.',
  directions: { up: 'uppåt', down: 'nedåt', left: 'åt vänster', right: 'åt höger' },
  directionLabels: { up: 'Upp', down: 'Ned', left: 'Vänster', right: 'Höger' },
  topbar: {
    homeTitle: 'Tillbaka till startskärmen',
    undo: 'Ångra senaste draget',
    menu: 'Tillbaka till menyn',
    restart: 'Starta om spelet',
  },
  landing: {
    start: 'Börja',
    startTitle: 'Nytt spel: tryck på dina två första brickor och få det bästa draget',
    continue: 'Fortsätt spel',
    continueTitle: 'Spelar du redan? Skriv av din spelplan eller importera en skärmbild av den',
    hintLimit:
      'Som standard spelar AI upp till **1024** och undviker att bilda en 2048, som avslutar spelet i många versioner. Du kan ändra det under **Avancerade inställningar**.',
    hintContinue:
      'Mitt i ett spel? Använd **Fortsätt spel** för att återskapa din nuvarande spelplan, eller importera en skärmbild av den.',
    github: 'Källkod på GitHub',
    donate: 'Stöd projektet',
    donateTitle: 'Skänk valfritt belopp via monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Spela upp demo',
    pause: 'Pausa demo',
    swipe: 'svep {direction}',
  },
  info: {
    howHeading: 'Så fungerar det',
    steps: [
      '**Mata in din spelplan.** Nytt spel? Tryck på dina två första brickor. Spelar du redan? Använd **Fortsätt spel** för att skriva av din spelplan.',
      '**Svep åt det håll AI visar** i ditt riktiga spel.',
      '**Tryck där den nya brickan dök upp.** Ett tryck per drag – AI sköter resten.',
    ],
    faqHeading: 'Frågor',
    faq: [
      {
        q: 'Vad är det här för AI?',
        a: 'En sökalgoritm som spelar spelet, inte en chattbot. För varje möjlig riktning räknar den flera drag framåt, tar medelvärdet över alla rutor där nästa tvåa eller fyra kan dyka upp (expectimax-sökning) och poängsätter varje ställning med heuristiken från nneonneos välkända 2048-AI.',
      },
      {
        q: 'Vilken strategi följer den?',
        a: 'Den klassiska: håll den största brickan i ett hörn och ställ upp de andra bredvid den i fallande ordning, samtidigt som rutor hålls lediga och sammanslagningar redo. Att se vilka drag den väljer är ett snabbt sätt att själv bli bättre på 2048.',
      },
      {
        q: 'Fungerar det med mitt 2048-spel?',
        a: 'Ja, om det är standardspelet på 4×4 där en tvåa eller fyra dyker upp efter varje drag: den ursprungliga webbversionen och de flesta mobilappar.',
      },
      {
        q: 'Kan den läsa av min spelplan från en skärmbild?',
        a: 'Ja. Välj **Fortsätt spel** och importera en skärmbild av ditt spel (eller klistra in en). Den läser originalet 2048 och play2048.co, i ljust och mörkt läge. Kontrollera spelplanen innan du letar efter draget: brickor som den var osäker på har en ram runt sig.',
      },
      {
        q: 'Är det gratis? Skickas min spelplan någonstans?',
        a: 'Det är gratis, utan konto och utan reklam. AI körs helt i din webbläsare, så din spelplan lämnar aldrig din enhet. Skärmbilder läses också på enheten och laddas aldrig upp.',
      },
    ],
  },
  board: {
    yourBoard: 'Din spelplan',
    row: 'rad {row}: {cells}',
    empty: 'tom',
    emptyCell: 'Tom ruta',
    tile: 'Bricka {value}',
    cell: '{what} på rad {row}, kolumn {col}',
    flagged: '{label} (kontrollera)',
  },
  status: {
    calculating: 'Räknar ut bästa draget…',
    bestMove: 'Bästa drag: svep {direction}.',
    outOfMoves: 'Du har inga drag kvar.',
  },
  setup: {
    lead: 'Lägg ut dina två första brickor (båda är **2**): tryck på två tomma rutor.',
    progress: '{count}/{total} utlagda.',
    cellHint: 'Lägg en 2 här',
  },
  continueGame: {
    instruction:
      'Återskapa ditt pågående spel: importera en skärmbild av det, eller välj ett värde och tryck på rutor för att fylla i spelplanen. Tryck på en fylld ruta för att ändra den, eller välj **Radera** för att tömma den.',
    clearCell: 'Töm den här rutan',
    placeValue: 'Lägg {value} här',
    solve: 'Hitta bästa draget',
    solveTitle: 'Visa bästa draget för den här spelplanen',
  },
  importShot: {
    button: 'Importera skärmbild',
    reading: 'Läser skärmbilden…',
    title:
      'Fyll i spelplanen från en skärmbild av ditt spel. Den läses på den här enheten och laddas aldrig upp.',
    pasteHint: 'eller klistra in en med Ctrl+V',
    readUnsure:
      'Lästa brickor: {tiles}. Kontrollera de inramade ({unsure}), rätta de som är fel och leta sedan efter draget.',
    readOk: 'Lästa brickor: {tiles}. Kontrollera att de stämmer med ditt spel och leta sedan efter draget.',
    capLifted: 'Ditt spel har redan en {top}, så gränsen för högsta bricka är nu avstängd.',
    noBoard:
      'Hittade ingen 2048-spelplan i bilden. Använd en skärmbild som visar hela spelplanen.',
    failed: 'Något gick fel när bilden lästes. Försök med en annan skärmbild.',
    notImage: 'Filen är inte en bild.',
    tooLarge: 'Bilden är för stor (över 25 MB).',
    cannotOpen: 'Bilden kunde inte öppnas.',
    noCanvas: 'Den här webbläsaren kan inte läsa bildens pixlar.',
  },
  palette: {
    label: 'Värde på brickan som ska läggas ut',
    erase: 'Radera',
    eraseTitle: 'Tryck på brickor på spelplanen för att radera dem',
    placeTitle: 'Tryck på rutor på spelplanen för att lägga ut {value}',
  },
  proposal: {
    best: 'Bästa drag: svep **{direction}**.',
    next: 'Gör det draget och tryck sedan på den **markerade** spelplanen där den nya brickan dök upp.',
    capWarn: '{next} går inte längre att undvika – det här draget bildar den och avslutar spelet.',
    now: 'Nu',
    tapSpot: 'Tryck där den nya brickan är ↓',
    boardBefore: 'Spelplanen före draget',
    boardAfter: 'Spelplanen efter draget: tryck där den nya brickan dök upp',
    cellHint: 'Tryck: en ny {value} här. Långt tryck eller högerklick: en {alt}',
    newTileValue: 'Den nya brickans värde',
    tapHint: 'Ett tryck lägger ut **{value}**, ett långt tryck (eller högerklick) lägger ut **{alt}**.',
    selectorLabel: 'Den nya brickans värde',
    selectorTitle: 'Den nya brickan är en {value}',
  },
  gameOver: {
    title: 'Du har inga drag kvar',
    finalBoard: 'Slutlig spelplan',
    restart: 'Börja om',
    restartTitle: 'Starta ett nytt spel',
  },
  leave: {
    title: 'Lämna det här spelet?',
    message: 'Din nuvarande spelplan och dina framsteg går förlorade.',
    restart: 'Börja om',
    leave: 'Lämna',
    cancel: 'Avbryt',
    cancelTitle: 'Stanna i det här spelet',
  },
  advanced: {
    summary: 'Avancerade inställningar',
    summaryTitle: 'Ställ in den högsta bricka som AI får bilda',
    label: 'Högsta tal före spelets slut',
    noLimit: 'Ingen gräns',
    hintNoLimit: 'Ingen gräns: AI spelar fullt ut för högsta möjliga bricka.',
    hintCap:
      'AI spelar upp till {cap} och bildar {next}, som avslutar spelet, bara när inget annat drag finns.',
  },
  footer: {
    language: 'Språk',
    search: 'Sök språk',
    noMatch: 'Inget matchande språk',
  },
};

export default sv;
