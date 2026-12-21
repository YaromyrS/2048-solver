import type { Messages } from './en';

/** Romanian, with comma-below ș and ț (not the cedilla ş, ţ). */
const ro: Messages = {
  meta: {
    title: '2048 AI Solver – cea mai bună mutare în 2048, o atingere pe mutare',
    description:
      'AI gratuit pentru 2048 care îți arată cea mai bună mutare în jocul pe care îl joci acum. Introdu tabla o singură dată, apoi atinge doar locul unde apare fiecare piesă nouă. Funcționează în browser.',
  },
  tagline:
    'Introdu-ți tabla: AI-ul calculează câteva mutări înainte și îți găsește cea mai bună mutare.',
  directions: { up: 'în sus', down: 'în jos', left: 'la stânga', right: 'la dreapta' },
  directionLabels: { up: 'Sus', down: 'Jos', left: 'Stânga', right: 'Dreapta' },
  topbar: {
    homeTitle: 'Înapoi la ecranul de start',
    undo: 'Anulează ultima mutare',
    menu: 'Înapoi la meniu',
    restart: 'Reîncepe jocul',
  },
  landing: {
    start: 'Începe',
    startTitle: 'Joc nou: atinge primele două piese și află cea mai bună mutare',
    continue: 'Continuă jocul',
    continueTitle: 'Joci deja? Copiază-ți tabla sau importă o captură de ecran a ei',
    hintLimit:
      'Implicit, AI-ul joacă până la **1024** și evită să formeze un 2048, care în multe versiuni încheie jocul. Poți schimba asta în **Setări avansate**.',
    hintContinue:
      'Ești la jumătatea jocului? Folosește **Continuă jocul** ca să-ți refaci tabla actuală sau importă o captură de ecran a ei.',
    github: 'Codul sursă pe GitHub',
    donate: 'Susține acest proiect',
    donateTitle: 'Donează orice sumă prin monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Pornește demo-ul',
    pause: 'Pune demo-ul pe pauză',
    swipe: 'glisează {direction}',
  },
  info: {
    howHeading: 'Cum funcționează',
    steps: [
      '**Introdu-ți tabla.** Joc nou? Atinge primele două piese. Joci deja? Folosește **Continuă jocul** ca să-ți copiezi tabla.',
      '**Glisează în direcția indicată de AI** în jocul tău real.',
      '**Atinge locul unde a apărut piesa nouă.** O atingere pe mutare – AI-ul se ocupă de rest.',
    ],
    faqHeading: 'Întrebări',
    faq: [
      {
        q: 'Ce fel de AI este acesta?',
        a: 'Un algoritm de căutare care joacă jocul, nu un chatbot. Pentru fiecare direcție posibilă calculează câteva mutări înainte, face media peste toate locurile în care poate apărea următorul 2 sau 4 (căutare expectimax) și punctează fiecare poziție cu euristica din cunoscutul AI pentru 2048 al lui nneonneo.',
      },
      {
        q: 'Ce strategie urmează?',
        a: 'Pe cea clasică: ține cea mai mare piesă într-un colț și le aliniază pe celelalte lângă ea, în ordine descrescătoare, lăsând totodată pătrățele libere și combinări pregătite. Urmărind ce mutări alege, înveți repede să joci 2048 mai bine.',
      },
      {
        q: 'Funcționează cu jocul meu 2048?',
        a: 'Da, dacă este jocul standard de 4×4 în care după fiecare mutare apare un 2 sau un 4: versiunea web originală și majoritatea aplicațiilor de telefon.',
      },
      {
        q: 'Îmi poate citi tabla dintr-o captură de ecran?',
        a: 'Da. Alege **Continuă jocul** și importă o captură de ecran a jocului (sau lipește una). Recunoaște 2048 original și play2048.co, în modul luminos sau întunecat. Verifică tabla înainte de a căuta mutarea: piesele de care nu era sigur sunt conturate.',
      },
      {
        q: 'Este gratuit? Tabla mea e trimisă undeva?',
        a: 'Este gratuit, fără cont și fără reclame. AI-ul rulează în întregime în browserul tău, așa că tabla nu părăsește niciodată dispozitivul. Și capturile de ecran sunt citite pe dispozitiv și nu sunt încărcate nicăieri.',
      },
    ],
  },
  board: {
    yourBoard: 'Tabla ta',
    row: 'rândul {row}: {cells}',
    empty: 'gol',
    emptyCell: 'Pătrățel gol',
    tile: 'Piesa {value}',
    cell: '{what} pe rândul {row}, coloana {col}',
    flagged: '{label} (verifică)',
  },
  status: {
    calculating: 'Se calculează cea mai bună mutare…',
    bestMove: 'Cea mai bună mutare: glisează {direction}.',
    outOfMoves: 'Nu mai ai mutări.',
  },
  setup: {
    lead: 'Așază primele două piese (ambele sunt **2**): atinge două pătrățele goale.',
    progress: 'Așezate: {count}/{total}.',
    cellHint: 'Pune un 2 aici',
  },
  continueGame: {
    instruction:
      'Refă jocul în curs: importă o captură de ecran a lui sau alege o valoare și atinge pătrățelele ca să completezi tabla. Atinge un pătrățel ocupat ca să-l schimbi sau alege **Șterge** ca să-l golești.',
    clearCell: 'Golește acest pătrățel',
    placeValue: 'Pune {value} aici',
    solve: 'Găsește cea mai bună mutare',
    solveTitle: 'Arată cea mai bună mutare pentru această tablă',
  },
  importShot: {
    button: 'Importă captura de ecran',
    reading: 'Se citește captura…',
    title:
      'Completează tabla dintr-o captură de ecran a jocului tău. Este citită pe acest dispozitiv și nu este încărcată nicăieri.',
    pasteHint: 'sau lipește una cu Ctrl+V',
    readUnsure:
      'Piese citite: {tiles}. Verifică piesele conturate ({unsure}), corectează-le pe cele greșite, apoi caută mutarea.',
    readOk: 'Piese citite: {tiles}. Verifică dacă se potrivesc cu jocul tău, apoi caută mutarea.',
    capLifted: 'Jocul tău are deja un {top}, așa că limita celei mai mari piese a fost dezactivată.',
    noBoard:
      'Nu am găsit nicio tablă 2048 în această imagine. Folosește o captură de ecran care arată toată tabla.',
    failed: 'Ceva n-a mers la citirea imaginii. Încearcă altă captură de ecran.',
    notImage: 'Acest fișier nu este o imagine.',
    tooLarge: 'Imaginea este prea mare (peste 25 MB).',
    cannotOpen: 'Imaginea nu a putut fi deschisă.',
    noCanvas: 'Acest browser nu poate citi pixelii imaginii.',
  },
  palette: {
    label: 'Valoarea piesei de pus',
    erase: 'Șterge',
    eraseTitle: 'Atinge piesele de pe tablă ca să le ștergi',
    placeTitle: 'Atinge pătrățelele de pe tablă ca să pui {value}',
  },
  proposal: {
    best: 'Cea mai bună mutare: glisează **{direction}**.',
    next: 'Fă această mutare, apoi atinge pe tabla **evidențiată** locul unde a apărut piesa nouă.',
    capWarn: '{next} nu mai poate fi evitat: această mutare îl formează și încheie jocul.',
    now: 'Acum',
    tapSpot: 'Atinge locul piesei noi ↓',
    boardBefore: 'Tabla înainte de mutare',
    boardAfter: 'Tabla după mutare: atinge locul unde a apărut piesa nouă',
    cellHint: 'Atingere: un {value} nou aici. Apăsare lungă sau clic dreapta: un {alt}',
    newTileValue: 'Valoarea piesei noi',
    tapHint: 'Atingerea pune **{value}**; apăsarea lungă (sau clic dreapta) pune **{alt}**.',
    selectorLabel: 'Valoarea piesei noi',
    selectorTitle: 'Piesa nouă este un {value}',
  },
  gameOver: {
    title: 'Nu mai ai mutări',
    finalBoard: 'Tabla finală',
    restart: 'Reîncepe',
    restartTitle: 'Începe un joc nou',
  },
  leave: {
    title: 'Părăsești acest joc?',
    message: 'Tabla actuală și progresul tău se vor pierde.',
    restart: 'Reîncepe',
    leave: 'Părăsește',
    cancel: 'Anulează',
    cancelTitle: 'Rămâi în acest joc',
  },
  advanced: {
    summary: 'Setări avansate',
    summaryTitle: 'Alege cea mai mare piesă pe care o poate forma AI-ul',
    label: 'Numărul maxim înainte de finalul jocului',
    noLimit: 'Fără limită',
    hintNoLimit: 'Fără limită: AI-ul joacă din plin pentru cea mai mare piesă posibilă.',
    hintCap:
      'AI-ul joacă până la {cap} și formează {next}, care încheie jocul, doar când nu există altă mutare.',
  },
  footer: {
    language: 'Limbă',
    search: 'Caută o limbă',
    noMatch: 'Nicio limbă potrivită',
  },
};

export default ro;
