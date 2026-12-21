import type { Messages } from './en';

const nl: Messages = {
  meta: {
    title: '2048 AI Solver – de beste volgende zet in 2048, één tik per zet',
    description:
      'Gratis 2048-AI die je de beste zet geeft voor het spel dat je nu speelt. Voer je bord één keer in en tik daarna alleen op de plek waar elke nieuwe tegel verschijnt. Werkt in je browser.',
  },
  tagline: 'Voer je bord in: AI rekent een paar zetten vooruit en vindt de beste zet voor je.',
  directions: { up: 'omhoog', down: 'omlaag', left: 'naar links', right: 'naar rechts' },
  directionLabels: { up: 'Omhoog', down: 'Omlaag', left: 'Links', right: 'Rechts' },
  topbar: {
    homeTitle: 'Terug naar het startscherm',
    undo: 'Laatste zet ongedaan maken',
    menu: 'Terug naar het menu',
    restart: 'Spel opnieuw starten',
  },
  landing: {
    start: 'Beginnen',
    startTitle: 'Nieuw spel: tik je eerste twee tegels aan en krijg de beste zet',
    continue: 'Spel voortzetten',
    continueTitle: 'Speel je al? Neem je bord over of importeer er een screenshot van',
    hintLimit:
      'Standaard speelt AI tot **1024** en vermijdt een 2048, die in veel versies het spel beëindigt. Je kunt dit wijzigen onder **Geavanceerde instellingen**.',
    hintContinue:
      'Al halverwege een spel? Gebruik **Spel voortzetten** om je huidige bord na te bouwen, of importeer er een screenshot van.',
    github: 'Broncode op GitHub',
    donate: 'Steun dit project',
    donateTitle: 'Doneer een bedrag naar keuze via monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Demo afspelen',
    pause: 'Demo pauzeren',
    swipe: 'veeg {direction}',
  },
  info: {
    howHeading: 'Zo werkt het',
    steps: [
      '**Voer je bord in.** Nieuw spel? Tik je eerste twee tegels aan. Speel je al? Gebruik **Spel voortzetten** om je bord over te nemen.',
      '**Veeg de kant op die AI aangeeft**, in je echte spel.',
      '**Tik op de plek waar de nieuwe tegel verscheen.** Eén tik per zet, AI doet de rest.',
    ],
    faqHeading: 'Vragen',
    faq: [
      {
        q: 'Wat voor AI is dit?',
        a: 'Een zoekalgoritme dat het spel speelt, geen chatbot. Voor elke mogelijke richting rekent het een paar zetten vooruit, neemt het het gemiddelde over alle plekken waar de volgende 2 of 4 kan verschijnen (expectimax-zoeken) en beoordeelt het elke stelling met de heuristiek van de bekende 2048-AI van nneonneo.',
      },
      {
        q: 'Welke strategie volgt het?',
        a: 'De klassieke: de grootste tegel in een hoek houden, de andere er aflopend naast op een rij zetten, en ondertussen vakjes vrij en samenvoegingen klaar houden. Kijken welke zetten het kiest is een snelle manier om zelf beter te worden in 2048.',
      },
      {
        q: 'Werkt het met mijn 2048-spel?',
        a: 'Ja, als het het standaard 4×4-spel is waarin na elke zet een 2 of 4 verschijnt: de originele webversie en de meeste apps voor de telefoon.',
      },
      {
        q: 'Kan het mijn bord uit een screenshot lezen?',
        a: 'Ja. Kies **Spel voortzetten** en importeer een screenshot van je spel (of plak er een). Het leest de originele 2048 en play2048.co, in lichte en donkere modus. Controleer het bord voordat je zoekt naar de beste zet: tegels waarover het twijfelde, zijn omlijnd.',
      },
      {
        q: 'Is het gratis? Wordt mijn bord ergens naartoe gestuurd?',
        a: 'Het is gratis, zonder account en zonder advertenties. AI draait volledig in je browser, dus je bord verlaat je apparaat nooit. Ook screenshots worden op je apparaat gelezen en nooit geüpload.',
      },
    ],
  },
  board: {
    yourBoard: 'Je bord',
    row: 'rij {row}: {cells}',
    empty: 'leeg',
    emptyCell: 'Leeg vakje',
    tile: 'Tegel {value}',
    cell: '{what} in rij {row}, kolom {col}',
    flagged: '{label} (controleren)',
  },
  status: {
    calculating: 'Beste zet berekenen…',
    bestMove: 'Beste zet: veeg {direction}.',
    outOfMoves: 'Je hebt geen zetten meer.',
  },
  setup: {
    lead: 'Zet je eerste twee tegels neer (allebei **2**): tik twee lege vakjes aan.',
    progress: '{count}/{total} geplaatst.',
    cellHint: 'Hier een 2 neerzetten',
  },
  continueGame: {
    instruction:
      'Bouw je huidige spel na: importeer er een screenshot van, of kies een waarde en tik vakjes aan om je bord te vullen. Tik een gevuld vakje aan om het te wijzigen, of kies **Wissen** om het leeg te maken.',
    clearCell: 'Dit vakje leegmaken',
    placeValue: 'Hier {value} neerzetten',
    solve: 'Beste zet zoeken',
    solveTitle: 'De beste zet voor dit bord tonen',
  },
  importShot: {
    button: 'Screenshot importeren',
    reading: 'Screenshot lezen…',
    title:
      'Vul het bord vanuit een screenshot van je spel. Het wordt op dit apparaat gelezen en nooit geüpload.',
    pasteHint: 'of plak er een met Ctrl+V',
    readUnsure:
      'Gelezen tegels: {tiles}. Controleer de omlijnde ({unsure}), verbeter wat niet klopt en zoek dan de beste zet.',
    readOk: 'Gelezen tegels: {tiles}. Controleer of ze met je spel overeenkomen en zoek dan de beste zet.',
    capLifted: 'Je spel heeft al een {top}, dus de tegellimiet staat nu uit.',
    noBoard:
      'Geen 2048-bord gevonden in deze afbeelding. Gebruik een screenshot waarop het hele bord te zien is.',
    failed: 'Er ging iets mis bij het lezen van deze afbeelding. Probeer een andere screenshot.',
    notImage: 'Dit bestand is geen afbeelding.',
    tooLarge: 'Deze afbeelding is te groot (meer dan 25 MB).',
    cannotOpen: 'Deze afbeelding kan niet worden geopend.',
    noCanvas: 'Deze browser kan de pixels van de afbeelding niet lezen.',
  },
  palette: {
    label: 'Waarde van de tegel om neer te zetten',
    erase: 'Wissen',
    eraseTitle: 'Tik tegels op het bord aan om ze te wissen',
    placeTitle: 'Tik vakjes op het bord aan om {value} neer te zetten',
  },
  proposal: {
    best: 'Beste zet: veeg **{direction}**.',
    next: 'Doe die zet en tik dan op het **gemarkeerde** bord op de plek waar de nieuwe tegel verscheen.',
    capWarn: 'De {next} valt niet meer te vermijden: deze zet maakt hem en beëindigt het spel.',
    now: 'Nu',
    tapSpot: 'Tik op de plek van de nieuwe tegel ↓',
    boardBefore: 'Bord vóór de zet',
    boardAfter: 'Bord na de zet: tik op de plek waar de nieuwe tegel verscheen',
    cellHint: 'Tik: hier een nieuwe {value}. Lang indrukken of rechtsklikken: een {alt}',
    newTileValue: 'Waarde van de nieuwe tegel',
    tapHint: 'Tikken zet een **{value}** neer; lang indrukken (of rechtsklikken) een **{alt}**.',
    selectorLabel: 'Waarde van de nieuwe tegel',
    selectorTitle: 'De nieuwe tegel is een {value}',
  },
  gameOver: {
    title: 'Je hebt geen zetten meer',
    finalBoard: 'Eindstand',
    restart: 'Opnieuw beginnen',
    restartTitle: 'Een nieuw spel beginnen',
  },
  leave: {
    title: 'Dit spel verlaten?',
    message: 'Je huidige bord en voortgang gaan verloren.',
    restart: 'Opnieuw beginnen',
    leave: 'Verlaten',
    cancel: 'Annuleren',
    cancelTitle: 'Bij dit spel blijven',
  },
  advanced: {
    summary: 'Geavanceerde instellingen',
    summaryTitle: 'Stel de hoogste tegel in die AI mag maken',
    label: 'Hoogste getal vóór het einde van het spel',
    noLimit: 'Geen limiet',
    hintNoLimit: 'Geen limiet: AI speelt voluit voor de hoogst mogelijke tegel.',
    hintCap:
      'AI speelt tot {cap} en maakt de {next}, die het spel beëindigt, alleen als er geen andere zet meer is.',
  },
  footer: {
    language: 'Taal',
    search: 'Taal zoeken',
    noMatch: 'Geen overeenkomende taal',
  },
};

export default nl;
