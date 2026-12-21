import type { Messages } from './en';

/**
 * Polish nouns after a number change their ending with the count, so counts
 * stand on their own ("Odczytane kafelki: 12") instead of before a noun.
 */
const pl: Messages = {
  meta: {
    title: '2048 AI Solver – najlepszy ruch w 2048, jedno dotknięcie na ruch',
    description:
      'Darmowe AI do 2048, które podpowiada najlepszy ruch w grze, w którą właśnie grasz. Wprowadź planszę raz, a potem dotykaj tylko miejsca, w którym pojawia się nowy kafelek. Działa w przeglądarce.',
  },
  tagline: 'Wprowadź planszę – AI liczy kilka ruchów naprzód i znajduje dla ciebie najlepszy.',
  directions: { up: 'w górę', down: 'w dół', left: 'w lewo', right: 'w prawo' },
  directionLabels: { up: 'Góra', down: 'Dół', left: 'Lewo', right: 'Prawo' },
  topbar: {
    homeTitle: 'Wróć do ekranu startowego',
    undo: 'Cofnij ostatni ruch',
    menu: 'Wróć do menu',
    restart: 'Zacznij grę od nowa',
  },
  landing: {
    start: 'Zacznij',
    startTitle: 'Nowa gra: dotknij dwóch pierwszych kafelków i zobacz najlepszy ruch',
    continue: 'Kontynuuj grę',
    continueTitle: 'Już grasz? Przepisz swoją planszę albo zaimportuj jej zrzut ekranu',
    hintLimit:
      'Domyślnie AI gra do **1024** i unika tworzenia kafelka 2048, który w wielu wersjach kończy grę. Możesz to zmienić w sekcji **Ustawienia zaawansowane**.',
    hintContinue:
      'Jesteś w trakcie gry? Użyj przycisku **Kontynuuj grę**, aby odtworzyć obecną planszę, albo zaimportuj jej zrzut ekranu.',
    github: 'Kod źródłowy na GitHubie',
    donate: 'Wesprzyj ten projekt',
    donateTitle: 'Wpłać dowolną kwotę przez monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Odtwórz demo',
    pause: 'Wstrzymaj demo',
    swipe: 'przesuń {direction}',
  },
  info: {
    howHeading: 'Jak to działa',
    steps: [
      '**Wprowadź planszę.** Nowa gra? Dotknij dwóch pierwszych kafelków. Już grasz? Użyj przycisku **Kontynuuj grę**, aby przepisać planszę.',
      '**Przesuń tak, jak wskaże AI**, w swojej prawdziwej grze.',
      '**Dotknij miejsca, w którym pojawił się nowy kafelek.** Jedno dotknięcie na ruch – resztą zajmie się AI.',
    ],
    faqHeading: 'Pytania',
    faq: [
      {
        q: 'Co to za AI?',
        a: 'Algorytm przeszukiwania stworzony do gry, a nie chatbot. Dla każdego możliwego kierunku liczy kilka ruchów naprzód, uśrednia wyniki po wszystkich miejscach, w których może pojawić się następna dwójka lub czwórka (przeszukiwanie expectimax), i ocenia każdą pozycję heurystyką ze znanego AI do 2048 autorstwa nneonneo.',
      },
      {
        q: 'Jaką strategię stosuje?',
        a: 'Klasyczną: trzyma największy kafelek w rogu, a pozostałe układa obok niego malejąco, zostawiając przy tym wolne pola i gotowe połączenia. Obserwowanie ruchów, które wybiera, to szybki sposób, żeby samemu grać lepiej w 2048.',
      },
      {
        q: 'Czy zadziała z moją grą 2048?',
        a: 'Tak, jeśli to standardowa gra 4×4, w której po każdym ruchu pojawia się dwójka lub czwórka: oryginalna wersja w przeglądarce i większość aplikacji na telefon.',
      },
      {
        q: 'Czy odczyta moją planszę ze zrzutu ekranu?',
        a: 'Tak. Wybierz **Kontynuuj grę** i zaimportuj zrzut ekranu swojej gry (albo go wklej). Odczytuje oryginalne 2048 i play2048.co, w trybie jasnym i ciemnym. Zanim poszukasz ruchu, sprawdź planszę: kafelki odczytane z niepewnością są obrysowane.',
      },
      {
        q: 'Czy to za darmo? Czy moja plansza jest gdzieś wysyłana?',
        a: 'Za darmo, bez rejestracji i bez reklam. AI działa w całości w przeglądarce, więc plansza nigdy nie opuszcza twojego urządzenia. Zrzuty ekranu też są odczytywane na urządzeniu i nigdy nie są wysyłane.',
      },
    ],
  },
  board: {
    yourBoard: 'Twoja plansza',
    row: 'wiersz {row}: {cells}',
    empty: 'puste',
    emptyCell: 'Puste pole',
    tile: 'Kafelek {value}',
    cell: '{what}, wiersz {row}, kolumna {col}',
    flagged: '{label} (sprawdź)',
  },
  status: {
    calculating: 'Obliczam najlepszy ruch…',
    bestMove: 'Najlepszy ruch: przesuń {direction}.',
    outOfMoves: 'Nie masz już ruchów.',
  },
  setup: {
    lead: 'Postaw dwa pierwsze kafelki (oba to **2**): dotknij dwóch pustych pól.',
    progress: 'Postawione: {count}/{total}.',
    cellHint: 'Postaw tu 2',
  },
  continueGame: {
    instruction:
      'Odtwórz obecną grę: zaimportuj jej zrzut ekranu albo wybierz wartość i dotykaj pól, aby wypełnić planszę. Dotknij zajętego pola, aby je zmienić, albo wybierz **Wymaż**, aby je wyczyścić.',
    clearCell: 'Wyczyść to pole',
    placeValue: 'Postaw tu {value}',
    solve: 'Znajdź najlepszy ruch',
    solveTitle: 'Pokaż najlepszy ruch dla tej planszy',
  },
  importShot: {
    button: 'Importuj zrzut ekranu',
    reading: 'Odczytuję zrzut ekranu…',
    title:
      'Wypełnij planszę na podstawie zrzutu ekranu swojej gry. Zrzut jest odczytywany na tym urządzeniu i nigdy nie jest wysyłany.',
    pasteHint: 'albo wklej go przez Ctrl+V',
    readUnsure:
      'Odczytane kafelki: {tiles}. Sprawdź obrysowane ({unsure}), popraw błędne, a potem szukaj ruchu.',
    readOk: 'Odczytane kafelki: {tiles}. Sprawdź, czy zgadzają się z twoją grą, a potem szukaj ruchu.',
    capLifted: 'W twojej grze jest już kafelek {top}, więc limit największego kafelka został wyłączony.',
    noBoard:
      'Na tym obrazie nie znaleziono planszy 2048. Użyj zrzutu ekranu, na którym widać całą planszę.',
    failed: 'Coś poszło nie tak przy odczytywaniu obrazu. Spróbuj z innym zrzutem ekranu.',
    notImage: 'Ten plik nie jest obrazem.',
    tooLarge: 'Obraz jest za duży (ponad 25 MB).',
    cannotOpen: 'Nie udało się otworzyć obrazu.',
    noCanvas: 'Ta przeglądarka nie potrafi odczytać pikseli obrazu.',
  },
  palette: {
    label: 'Wartość kafelka do postawienia',
    erase: 'Wymaż',
    eraseTitle: 'Dotykaj kafelków na planszy, aby je wymazać',
    placeTitle: 'Dotykaj pól na planszy, aby postawić {value}',
  },
  proposal: {
    best: 'Najlepszy ruch: przesuń **{direction}**.',
    next: 'Wykonaj ten ruch, a potem na **podświetlonej** planszy dotknij miejsca, w którym pojawił się nowy kafelek.',
    capWarn: 'Kafelka {next} nie da się już uniknąć: ten ruch go tworzy i kończy grę.',
    now: 'Teraz',
    tapSpot: 'Dotknij miejsca nowego kafelka ↓',
    boardBefore: 'Plansza przed ruchem',
    boardAfter: 'Plansza po ruchu: dotknij miejsca, w którym pojawił się nowy kafelek',
    cellHint: 'Dotknięcie: tu nowy kafelek {value}. Przytrzymanie lub prawy przycisk myszy: {alt}',
    newTileValue: 'Wartość nowego kafelka',
    tapHint:
      'Dotknięcie stawia **{value}**, przytrzymanie (lub prawy przycisk myszy) stawia **{alt}**.',
    selectorLabel: 'Wartość nowego kafelka',
    selectorTitle: 'Nowy kafelek to {value}',
  },
  gameOver: {
    title: 'Nie masz już ruchów',
    finalBoard: 'Plansza końcowa',
    restart: 'Zagraj od nowa',
    restartTitle: 'Zacznij nową grę',
  },
  leave: {
    title: 'Opuścić tę grę?',
    message: 'Obecna plansza i postęp zostaną utracone.',
    restart: 'Zacznij od nowa',
    leave: 'Wyjdź',
    cancel: 'Anuluj',
    cancelTitle: 'Zostań w tej grze',
  },
  advanced: {
    summary: 'Ustawienia zaawansowane',
    summaryTitle: 'Ustaw największy kafelek, jaki może utworzyć AI',
    label: 'Największa liczba przed końcem gry',
    noLimit: 'Bez limitu',
    hintNoLimit: 'Bez limitu: AI gra o jak największy kafelek.',
    hintCap:
      'AI gra do {cap}, a kafelek {next}, który kończy grę, tworzy tylko wtedy, gdy nie ma innego ruchu.',
  },
  footer: {
    language: 'Język',
    search: 'Znajdź język',
    noMatch: 'Brak pasującego języka',
  },
};

export default pl;
