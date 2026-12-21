import type { Messages } from './en';

/**
 * Croatian nouns after a number change with the count, so counts stand on
 * their own ("Pročitane pločice: 12") instead of before a noun.
 */
const hr: Messages = {
  meta: {
    title: '2048 AI Solver – najbolji sljedeći potez u igri 2048, jedan dodir po potezu',
    description:
      'Besplatni AI za 2048 koji ti pokazuje najbolji potez u igri koju upravo igraš. Unesi ploču jednom, a zatim samo dodirni mjesto na kojem se pojavi nova pločica. Radi u pregledniku.',
  },
  tagline: 'Unesi svoju ploču – AI računa nekoliko poteza unaprijed i pronalazi ti najbolji.',
  directions: { up: 'gore', down: 'dolje', left: 'lijevo', right: 'desno' },
  directionLabels: { up: 'Gore', down: 'Dolje', left: 'Lijevo', right: 'Desno' },
  topbar: {
    homeTitle: 'Natrag na početni zaslon',
    undo: 'Poništi zadnji potez',
    menu: 'Natrag na izbornik',
    restart: 'Ponovno pokreni igru',
  },
  landing: {
    start: 'Započni',
    startTitle: 'Nova igra: dodirni svoje prve dvije pločice i dobij najbolji potez',
    continue: 'Nastavi igru',
    continueTitle: 'Već igraš? Prepiši svoju ploču ili uvezi njezinu snimku zaslona',
    hintLimit:
      'AI prema zadanim postavkama igra do **1024** i izbjegava stvoriti pločicu 2048, koja u mnogim verzijama završava igru. To možeš promijeniti u odjeljku **Napredne postavke**.',
    hintContinue:
      'Usred si igre? Gumbom **Nastavi igru** ponovno složi trenutačnu ploču ili uvezi njezinu snimku zaslona.',
    github: 'Izvorni kôd na GitHubu',
    donate: 'Podrži ovaj projekt',
    donateTitle: 'Doniraj bilo koji iznos putem monobanka',
  },
  demo: {
    label: 'Demo',
    play: 'Pokreni demo',
    pause: 'Pauziraj demo',
    swipe: 'povuci {direction}',
  },
  info: {
    howHeading: 'Kako to radi',
    steps: [
      '**Unesi svoju ploču.** Nova igra? Dodirni svoje prve dvije pločice. Već igraš? Gumbom **Nastavi igru** prepiši svoju ploču.',
      '**Povuci u smjeru koji pokaže AI** u svojoj pravoj igri.',
      '**Dodirni mjesto na kojem se pojavila nova pločica.** Jedan dodir po potezu – ostalo prepusti AI-ju.',
    ],
    faqHeading: 'Pitanja',
    faq: [
      {
        q: 'Kakav je ovo AI?',
        a: 'Algoritam pretraživanja koji igra igru, a ne chatbot. Za svaki mogući smjer računa nekoliko poteza unaprijed, uprosječuje rezultat preko svih polja na kojima se može pojaviti sljedeća 2 ili 4 (pretraživanje expectimax) i ocjenjuje svaku poziciju heuristikom iz poznatog AI-ja za 2048 autora nneonneo.',
      },
      {
        q: 'Koju strategiju slijedi?',
        a: 'Klasičnu: najveću pločicu drži u kutu, a ostale slaže pokraj nje silaznim redom, pritom ostavljajući slobodna polja i spremna spajanja. Promatranje poteza koje bira brz je način da i sam postaneš bolji u igri 2048.',
      },
      {
        q: 'Radi li s mojom igrom 2048?',
        a: 'Da, ako je to standardna igra 4×4 u kojoj se nakon svakog poteza pojavi 2 ili 4: izvorna web-verzija i većina aplikacija za mobitel.',
      },
      {
        q: 'Može li pročitati moju ploču sa snimke zaslona?',
        a: 'Može. Odaberi **Nastavi igru** i uvezi snimku zaslona svoje igre (ili je zalijepi). Prepoznaje izvornu igru 2048 i play2048.co, u svijetlom i tamnom načinu. Prije traženja poteza provjeri ploču: pločice u koje nije bio siguran uokvirene su.',
      },
      {
        q: 'Je li besplatno? Šalje li se moja ploča nekamo?',
        a: 'Besplatno je, bez registracije i bez oglasa. AI radi u potpunosti u tvom pregledniku, pa ploča nikad ne napušta tvoj uređaj. I snimke zaslona čitaju se na uređaju i nikad se ne učitavaju na internet.',
      },
    ],
  },
  board: {
    yourBoard: 'Tvoja ploča',
    row: 'redak {row}: {cells}',
    empty: 'prazno',
    emptyCell: 'Prazno polje',
    tile: 'Pločica {value}',
    cell: '{what}, redak {row}, stupac {col}',
    flagged: '{label} (provjeri)',
  },
  status: {
    calculating: 'Računam najbolji potez…',
    bestMove: 'Najbolji potez: povuci {direction}.',
    outOfMoves: 'Nemaš više poteza.',
  },
  setup: {
    lead: 'Postavi svoje prve dvije pločice (obje su **2**): dodirni dva prazna polja.',
    progress: 'Postavljeno: {count}/{total}.',
    cellHint: 'Postavi ovdje 2',
  },
  continueGame: {
    instruction:
      'Ponovno složi igru koju igraš: uvezi njezinu snimku zaslona ili odaberi vrijednost i dodiruj polja kako bi popunio ploču. Dodirni popunjeno polje da ga promijeniš ili odaberi **Obriši** da ga isprazniš.',
    clearCell: 'Isprazni ovo polje',
    placeValue: 'Postavi ovdje {value}',
    solve: 'Pronađi najbolji potez',
    solveTitle: 'Prikaži najbolji potez za ovu ploču',
  },
  importShot: {
    button: 'Uvezi snimku zaslona',
    reading: 'Čitam snimku zaslona…',
    title:
      'Popuni ploču iz snimke zaslona svoje igre. Snimka se čita na ovom uređaju i nikad se ne učitava na internet.',
    pasteHint: 'ili je zalijepi pomoću Ctrl+V',
    readUnsure:
      'Pročitane pločice: {tiles}. Provjeri uokvirene ({unsure}), ispravi pogrešne, a zatim potraži potez.',
    readOk: 'Pročitane pločice: {tiles}. Provjeri odgovaraju li tvojoj igri, a zatim potraži potez.',
    capLifted: 'Tvoja igra već ima pločicu {top}, pa je ograničenje najveće pločice sada isključeno.',
    noBoard:
      'Na ovoj slici nije pronađena ploča igre 2048. Upotrijebi snimku zaslona na kojoj se vidi cijela ploča.',
    failed: 'Nešto je pošlo po zlu pri čitanju slike. Pokušaj s drugom snimkom zaslona.',
    notImage: 'Ova datoteka nije slika.',
    tooLarge: 'Slika je prevelika (više od 25 MB).',
    cannotOpen: 'Sliku nije moguće otvoriti.',
    noCanvas: 'Ovaj preglednik ne može čitati piksele slike.',
  },
  palette: {
    label: 'Vrijednost pločice za postavljanje',
    erase: 'Obriši',
    eraseTitle: 'Dodiruj pločice na ploči da ih obrišeš',
    placeTitle: 'Dodiruj polja na ploči da postaviš {value}',
  },
  proposal: {
    best: 'Najbolji potez: povuci **{direction}**.',
    next: 'Odigraj taj potez, a zatim na **istaknutoj** ploči dodirni mjesto na kojem se pojavila nova pločica.',
    capWarn: 'Pločica {next} više se ne može izbjeći: ovaj je potez stvara i završava igru.',
    now: 'Sada',
    tapSpot: 'Dodirni mjesto nove pločice ↓',
    boardBefore: 'Ploča prije poteza',
    boardAfter: 'Ploča nakon poteza: dodirni mjesto na kojem se pojavila nova pločica',
    cellHint: 'Dodir: ovdje nova pločica {value}. Dugi pritisak ili desni klik: {alt}',
    newTileValue: 'Vrijednost nove pločice',
    tapHint: 'Dodir postavlja **{value}**, dugi pritisak (ili desni klik) postavlja **{alt}**.',
    selectorLabel: 'Vrijednost nove pločice',
    selectorTitle: 'Nova pločica je {value}',
  },
  gameOver: {
    title: 'Nemaš više poteza',
    finalBoard: 'Završna ploča',
    restart: 'Igraj ponovno',
    restartTitle: 'Započni novu igru',
  },
  leave: {
    title: 'Napustiti ovu igru?',
    message: 'Trenutačna ploča i napredak bit će izgubljeni.',
    restart: 'Kreni ispočetka',
    leave: 'Napusti',
    cancel: 'Odustani',
    cancelTitle: 'Ostani u ovoj igri',
  },
  advanced: {
    summary: 'Napredne postavke',
    summaryTitle: 'Postavi najveću pločicu koju AI smije stvoriti',
    label: 'Najveći broj prije kraja igre',
    noLimit: 'Bez ograničenja',
    hintNoLimit: 'Bez ograničenja: AI igra punom snagom za što veću pločicu.',
    hintCap:
      'AI igra do {cap}, a pločicu {next}, koja završava igru, stvara samo kad nema drugog poteza.',
  },
  footer: {
    language: 'Jezik',
    search: 'Pronađi jezik',
    noMatch: 'Nema odgovarajućeg jezika',
  },
};

export default hr;
