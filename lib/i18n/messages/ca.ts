import type { Messages } from './en';

const ca: Messages = {
  meta: {
    title: '2048 AI Solver – la millor jugada al 2048, un toc per jugada',
    description:
      'IA gratuïta per al 2048 que et diu la millor jugada a la partida que estàs jugant. Introdueix el tauler un cop i després només cal que toquis on apareix cada fitxa nova. Funciona al navegador.',
  },
  tagline:
    'Introdueix el teu tauler: la IA calcula diverses jugades per endavant i et troba la millor.',
  directions: { up: 'cap amunt', down: 'cap avall', left: 'cap a l’esquerra', right: 'cap a la dreta' },
  directionLabels: { up: 'Amunt', down: 'Avall', left: 'Esquerra', right: 'Dreta' },
  topbar: {
    homeTitle: 'Torna a la pantalla d’inici',
    undo: 'Desfés l’última jugada',
    menu: 'Torna al menú',
    restart: 'Reinicia la partida',
  },
  landing: {
    start: 'Comença',
    startTitle: 'Partida nova: toca les dues primeres fitxes i obtén la millor jugada',
    continue: 'Continua la partida',
    continueTitle: 'Ja estàs jugant? Copia el teu tauler o importa’n una captura de pantalla',
    hintLimit:
      'Per defecte, la IA juga fins a **1024** i evita formar un 2048, que en moltes versions acaba la partida. Ho pots canviar a **Configuració avançada**.',
    hintContinue:
      'Ja ets a mitja partida? Fes servir **Continua la partida** per recrear el tauler actual o importa’n una captura de pantalla.',
    github: 'Codi font a GitHub',
    donate: 'Dona suport a aquest projecte',
    donateTitle: 'Fes un donatiu de l’import que vulguis amb monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Reprodueix la demo',
    pause: 'Posa en pausa la demo',
    swipe: 'llisca {direction}',
  },
  info: {
    howHeading: 'Com funciona',
    steps: [
      '**Introdueix el teu tauler.** Partida nova? Toca les dues primeres fitxes. Ja estàs jugant? Fes servir **Continua la partida** per copiar el tauler.',
      '**Llisca cap on t’indiqui la IA** a la teva partida real.',
      '**Toca on ha aparegut la fitxa nova.** Un toc per jugada: la IA s’encarrega de la resta.',
    ],
    faqHeading: 'Preguntes',
    faq: [
      {
        q: 'Quina mena d’IA és?',
        a: 'Un algorisme de cerca que juga, no pas un xatbot. Per a cada direcció possible calcula diverses jugades per endavant, fa la mitjana de totes les caselles on pot aparèixer el proper 2 o 4 (cerca expectimax) i puntua cada posició amb l’heurística de la coneguda IA del 2048 de nneonneo.',
      },
      {
        q: 'Quina estratègia segueix?',
        a: 'La clàssica: mantenir la fitxa més gran en un racó i col·locar les altres al seu costat en ordre descendent, deixant caselles lliures i fusions a punt. Fixar-se en les jugades que tria és una manera ràpida de millorar tu mateix al 2048.',
      },
      {
        q: 'Funciona amb el meu joc del 2048?',
        a: 'Sí, si és el joc estàndard de 4×4 en què després de cada jugada apareix un 2 o un 4: la versió web original i la majoria d’aplicacions per a mòbil.',
      },
      {
        q: 'Pot llegir el meu tauler d’una captura de pantalla?',
        a: 'Sí. Tria **Continua la partida** i importa una captura de pantalla de la teva partida (o enganxa-la). Llegeix el 2048 original i play2048.co, en mode clar o fosc. Revisa el tauler abans de buscar la jugada: les fitxes de les quals no estava segura apareixen emmarcades.',
      },
      {
        q: 'És gratuït? S’envia el meu tauler a algun lloc?',
        a: 'És gratuït, sense registre i sense anuncis. La IA funciona completament al teu navegador, de manera que el tauler no surt mai del teu dispositiu. Les captures també es llegeixen al dispositiu i no es pugen mai enlloc.',
      },
    ],
  },
  board: {
    yourBoard: 'El teu tauler',
    row: 'fila {row}: {cells}',
    empty: 'buida',
    emptyCell: 'Casella buida',
    tile: 'Fitxa {value}',
    cell: '{what} a la fila {row}, columna {col}',
    flagged: '{label} (revisa-la)',
  },
  status: {
    calculating: 'S’està calculant la millor jugada…',
    bestMove: 'Millor jugada: llisca {direction}.',
    outOfMoves: 'Ja no et queden jugades.',
  },
  setup: {
    lead: 'Col·loca les dues primeres fitxes (totes dues són **2**): toca dues caselles buides.',
    progress: '{count}/{total} col·locades.',
    cellHint: 'Col·loca un 2 aquí',
  },
  continueGame: {
    instruction:
      'Recrea la partida en curs: importa’n una captura de pantalla o tria un valor i toca caselles per omplir el tauler. Toca una casella plena per canviar-la o tria **Esborra** per buidar-la.',
    clearCell: 'Buida aquesta casella',
    placeValue: 'Col·loca un {value} aquí',
    solve: 'Troba la millor jugada',
    solveTitle: 'Mostra la millor jugada per a aquest tauler',
  },
  importShot: {
    button: 'Importa una captura',
    reading: 'S’està llegint la captura…',
    title:
      'Omple el tauler a partir d’una captura de pantalla de la teva partida. Es llegeix en aquest dispositiu i no es puja mai enlloc.',
    pasteHint: 'o enganxa’n una amb Ctrl+V',
    readUnsure:
      'Fitxes llegides: {tiles}. Revisa les emmarcades ({unsure}), corregeix les errònies i després busca la jugada.',
    readOk: 'Fitxes llegides: {tiles}. Comprova que coincideixen amb la teva partida i després busca la jugada.',
    capLifted: 'La teva partida ja té un {top}, així que el límit de la fitxa més alta s’ha desactivat.',
    noBoard:
      'No s’ha trobat cap tauler del 2048 en aquesta imatge. Fes servir una captura que mostri el tauler sencer.',
    failed: 'Alguna cosa ha fallat en llegir la imatge. Prova amb una altra captura.',
    notImage: 'Aquest fitxer no és una imatge.',
    tooLarge: 'La imatge és massa gran (més de 25 MB).',
    cannotOpen: 'No s’ha pogut obrir la imatge.',
    noCanvas: 'Aquest navegador no pot llegir els píxels de la imatge.',
  },
  palette: {
    label: 'Valor de la fitxa que vols col·locar',
    erase: 'Esborra',
    eraseTitle: 'Toca fitxes del tauler per esborrar-les',
    placeTitle: 'Toca caselles del tauler per col·locar-hi {value}',
  },
  proposal: {
    best: 'Millor jugada: llisca **{direction}**.',
    next: 'Fes aquesta jugada i després toca al tauler **ressaltat** on ha aparegut la fitxa nova.',
    capWarn: 'Ja no es pot evitar el {next}: aquesta jugada el forma i acaba la partida.',
    now: 'Ara',
    tapSpot: 'Toca on ha sortit la fitxa nova ↓',
    boardBefore: 'Tauler abans de la jugada',
    boardAfter: 'Tauler després de la jugada: toca on ha aparegut la fitxa nova',
    cellHint: 'Toc: un {value} nou aquí. Pulsació llarga o clic dret: un {alt}',
    newTileValue: 'Valor de la fitxa nova',
    tapHint: 'Un toc col·loca **{value}**; una pulsació llarga (o clic dret) col·loca **{alt}**.',
    selectorLabel: 'Valor de la fitxa nova',
    selectorTitle: 'La fitxa nova és un {value}',
  },
  gameOver: {
    title: 'Ja no et queden jugades',
    finalBoard: 'Tauler final',
    restart: 'Torna a començar',
    restartTitle: 'Comença una partida nova',
  },
  leave: {
    title: 'Vols sortir d’aquesta partida?',
    message: 'Es perdran el tauler actual i el teu progrés.',
    restart: 'Torna a començar',
    leave: 'Surt',
    cancel: 'Cancel·la',
    cancelTitle: 'Continua amb aquesta partida',
  },
  advanced: {
    summary: 'Configuració avançada',
    summaryTitle: 'Tria la fitxa més alta que pot formar la IA',
    label: 'Nombre màxim abans del final de la partida',
    noLimit: 'Sense límit',
    hintNoLimit: 'Sense límit: la IA busca la fitxa més alta possible.',
    hintCap:
      'La IA juga fins a {cap} i només forma el {next}, que acaba la partida, quan no queda cap altra jugada.',
  },
  footer: {
    language: 'Idioma',
    search: 'Cerca un idioma',
    noMatch: 'Cap idioma coincideix',
  },
};

export default ca;
