import type { Messages } from './en';

/**
 * Filipino, written the way phone apps in the Philippines are: everyday
 * English loanwords (tile, board, i-tap, i-swipe) inside Filipino sentences.
 */
const fil: Messages = {
  meta: {
    title: '2048 AI Solver – Pinakamahusay na susunod na galaw sa 2048, isang tap bawat galaw',
    description:
      'Libreng AI para sa 2048 na nagsasabi sa iyo ng pinakamahusay na galaw sa larong nilalaro mo. Ilagay ang iyong board nang isang beses, pagkatapos ay i-tap lang kung saan lumilitaw ang bawat bagong tile. Gumagana sa iyong browser.',
  },
  tagline:
    'Ilagay ang iyong board – tumitingin ang AI ng ilang galaw sa unahan at hinahanap ang pinakamahusay na galaw para sa iyo.',
  directions: { up: 'pataas', down: 'pababa', left: 'pakaliwa', right: 'pakanan' },
  directionLabels: { up: 'Pataas', down: 'Pababa', left: 'Pakaliwa', right: 'Pakanan' },
  topbar: {
    homeTitle: 'Bumalik sa simulang screen',
    undo: 'I-undo ang huling galaw',
    menu: 'Bumalik sa menu',
    restart: 'I-restart ang laro',
  },
  landing: {
    start: 'Magsimula',
    startTitle: 'Bagong laro: i-tap ang iyong unang dalawang tile at makuha ang pinakamahusay na galaw',
    continue: 'Ituloy ang laro',
    continueTitle: 'Naglalaro ka na? Kopyahin ang iyong board o mag-import ng screenshot nito',
    hintLimit:
      'Bilang default, naglalaro ang AI hanggang **1024** at iniiwasan nitong bumuo ng 2048, na tumatapos sa laro sa maraming bersyon. Mababago mo ito sa **Mga advanced na setting**.',
    hintContinue:
      'Nasa gitna ka na ng laro? Gamitin ang **Ituloy ang laro** para buuin muli ang kasalukuyan mong board, o mag-import ng screenshot nito.',
    github: 'Source code sa GitHub',
    donate: 'Suportahan ang proyektong ito',
    donateTitle: 'Mag-donate ng kahit anong halaga sa pamamagitan ng monobank',
  },
  demo: {
    label: 'Demo',
    play: 'I-play ang demo',
    pause: 'I-pause ang demo',
    swipe: 'i-swipe {direction}',
  },
  info: {
    howHeading: 'Paano ito gumagana',
    steps: [
      '**Ilagay ang iyong board.** Bagong laro? I-tap ang iyong unang dalawang tile. Naglalaro ka na? Gamitin ang **Ituloy ang laro** para kopyahin ang iyong board.',
      '**Mag-swipe sa direksyong itinuturo ng AI** sa totoong laro mo.',
      '**I-tap kung saan lumitaw ang bagong tile.** Isang tap bawat galaw – ang AI na ang bahala sa iba.',
    ],
    faqHeading: 'Mga tanong',
    faq: [
      {
        q: 'Anong klaseng AI ito?',
        a: 'Isang search algorithm na naglalaro ng laro, hindi chatbot. Para sa bawat posibleng direksyon, tumitingin ito ng ilang galaw sa unahan, kinukuha ang average sa lahat ng kahon kung saan puwedeng lumitaw ang susunod na 2 o 4 (expectimax search), at binibigyan ng score ang bawat posisyon gamit ang heuristic mula sa kilalang 2048 AI ni nneonneo.',
      },
      {
        q: 'Anong estratehiya ang sinusunod nito?',
        a: 'Ang klasiko: panatilihin ang pinakamalaking tile sa isang sulok at ihanay ang iba sa tabi nito nang pababa ang halaga, habang nag-iiwan ng bakanteng kahon at mga tile na handang pagsamahin. Ang panonood sa mga galaw na pinipili nito ay mabilis na paraan para gumaling ka rin sa 2048.',
      },
      {
        q: 'Gagana ba ito sa 2048 game ko?',
        a: 'Oo, kung ito ang karaniwang 4×4 na laro kung saan may lumalabas na 2 o 4 pagkatapos ng bawat galaw: ang orihinal na web version at karamihan ng mga app sa phone.',
      },
      {
        q: 'Kaya ba nitong basahin ang board ko mula sa screenshot?',
        a: 'Oo. Piliin ang **Ituloy ang laro**, pagkatapos ay mag-import ng screenshot ng laro mo (o i-paste ito). Nababasa nito ang orihinal na 2048 at ang play2048.co, sa light o dark mode. Suriin ang board bago maghanap ng galaw: may outline ang mga tile na hindi ito sigurado.',
      },
      {
        q: 'Libre ba ito? Ipinapadala ba kahit saan ang board ko?',
        a: 'Libre ito, walang sign-up at walang ads. Buong-buong tumatakbo ang AI sa browser mo, kaya hindi kailanman umaalis ang board mo sa iyong device. Binabasa rin sa device mo ang mga screenshot at hindi kailanman ina-upload.',
      },
    ],
  },
  board: {
    yourBoard: 'Ang iyong board',
    row: 'hilera {row}: {cells}',
    empty: 'bakante',
    emptyCell: 'Bakanteng kahon',
    tile: 'Tile {value}',
    cell: '{what} sa hilera {row}, hanay {col}',
    flagged: '{label} (pakisuri)',
  },
  status: {
    calculating: 'Kinakalkula ang pinakamahusay na galaw…',
    bestMove: 'Pinakamahusay na galaw: i-swipe {direction}.',
    outOfMoves: 'Wala ka nang galaw.',
  },
  setup: {
    lead: 'Ilagay ang iyong unang dalawang tile (pareho silang **2**): i-tap ang dalawang bakanteng kahon.',
    progress: '{count}/{total} nailagay.',
    cellHint: 'Maglagay ng 2 dito',
  },
  continueGame: {
    instruction:
      'Buuin muli ang kasalukuyan mong laro: mag-import ng screenshot nito, o pumili ng halaga at i-tap ang mga kahon para punan ang iyong board. I-tap ang kahong may laman para baguhin ito, o piliin ang **Burahin** para alisan ito ng laman.',
    clearCell: 'Alisan ng laman ang kahong ito',
    placeValue: 'Maglagay ng {value} dito',
    solve: 'Hanapin ang pinakamahusay na galaw',
    solveTitle: 'Kunin ang pinakamahusay na galaw para sa board na ito',
  },
  importShot: {
    button: 'Mag-import ng screenshot',
    reading: 'Binabasa ang screenshot…',
    title:
      'Punan ang board mula sa screenshot ng iyong laro. Binabasa ito sa device na ito at hindi kailanman ina-upload.',
    pasteHint: 'o i-paste ito gamit ang Ctrl+V',
    readUnsure:
      'Mga nabasang tile: {tiles}. Suriin ang mga may outline ({unsure}), ayusin ang mga mali, at saka maghanap ng galaw.',
    readOk:
      'Mga nabasang tile: {tiles}. Tiyaking tugma ang mga ito sa laro mo, at saka maghanap ng galaw.',
    capLifted: 'May {top} na sa laro mo, kaya naka-off na ang limit sa pinakamalaking tile.',
    noBoard:
      'Walang nakitang 2048 board sa larawang iyon. Gumamit ng screenshot na nagpapakita ng buong board.',
    failed: 'Nagkaproblema sa pagbasa ng larawang iyon. Sumubok ng ibang screenshot.',
    notImage: 'Hindi larawan ang file na iyon.',
    tooLarge: 'Masyadong malaki ang larawang iyon (higit sa 25 MB).',
    cannotOpen: 'Hindi mabuksan ang larawang iyon.',
    noCanvas: 'Hindi kayang basahin ng browser na ito ang mga pixel ng larawan.',
  },
  palette: {
    label: 'Halaga ng tile na ilalagay',
    erase: 'Burahin',
    eraseTitle: 'I-tap ang mga tile sa board para burahin ang mga ito',
    placeTitle: 'I-tap ang mga kahon sa board para maglagay ng {value}',
  },
  proposal: {
    best: 'Pinakamahusay na galaw: i-swipe **{direction}**.',
    next: 'Gawin ang galaw na iyon, pagkatapos ay i-tap sa **naka-highlight** na board kung saan lumitaw ang bagong tile.',
    capWarn: 'Hindi na maiiwasan ang {next} – mabubuo ito sa galaw na ito at matatapos ang laro.',
    now: 'Ngayon',
    tapSpot: 'I-tap ang puwesto ng bagong tile ↓',
    boardBefore: 'Board bago ang galaw',
    boardAfter: 'Board pagkatapos ng galaw: i-tap kung saan lumitaw ang bagong tile',
    cellHint: 'Tap: bagong {value} dito. Long-press o right-click: {alt}',
    newTileValue: 'Halaga ng bagong tile',
    tapHint:
      'Ang tap ay naglalagay ng **{value}**; ang long-press (o right-click) ay naglalagay ng **{alt}**.',
    selectorLabel: 'Halaga ng bagong tile',
    selectorTitle: 'Ang bagong tile ay {value}',
  },
  gameOver: {
    title: 'Wala ka nang galaw',
    finalBoard: 'Huling board',
    restart: 'Magsimula muli',
    restartTitle: 'Magsimula ng bagong laro',
  },
  leave: {
    title: 'Iwan ang larong ito?',
    message: 'Mawawala ang kasalukuyan mong board at progreso.',
    restart: 'Magsimula muli',
    leave: 'Umalis',
    cancel: 'Kanselahin',
    cancelTitle: 'Manatili sa larong ito',
  },
  advanced: {
    summary: 'Mga advanced na setting',
    summaryTitle: 'Itakda ang pinakamataas na tile na puwedeng buuin ng AI',
    label: 'Pinakamataas na numero bago matapos ang laro',
    noLimit: 'Walang limit',
    hintNoLimit: 'Walang limit: buong lakas na naglalaro ang AI para sa pinakamataas na tile.',
    hintCap:
      'Naglalaro ang AI hanggang {cap} at bubuuin lang nito ang {next}, na tumatapos sa laro, kapag wala nang ibang galaw.',
  },
  footer: {
    language: 'Wika',
    search: 'Maghanap ng wika',
    noMatch: 'Walang tumutugmang wika',
  },
};

export default fil;
