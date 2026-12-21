import type { Messages } from './en';

/**
 * Finnish case endings follow how a number is read aloud ("1024:ään",
 * "2048:aa"), so none is attached to a `{placeholder}` number; a noun next to
 * it ("laatta {value}", "lukuun {cap}") carries the ending instead.
 */
const fi: Messages = {
  meta: {
    title: '2048 AI Solver – paras seuraava siirto 2048:ssa, yksi napautus siirtoa kohden',
    description:
      'Ilmainen 2048-tekoäly, joka kertoo parhaan siirron pelissä, jota pelaat juuri nyt. Syötä pelilauta kerran ja napauta sen jälkeen vain kohtaa, johon uusi laatta ilmestyy. Toimii selaimessa.',
  },
  tagline:
    'Syötä pelilautasi – tekoäly laskee useita siirtoja eteenpäin ja löytää sinulle parhaan siirron.',
  directions: { up: 'ylös', down: 'alas', left: 'vasemmalle', right: 'oikealle' },
  directionLabels: { up: 'Ylös', down: 'Alas', left: 'Vasemmalle', right: 'Oikealle' },
  topbar: {
    homeTitle: 'Takaisin aloitusnäyttöön',
    undo: 'Kumoa viimeisin siirto',
    menu: 'Takaisin valikkoon',
    restart: 'Aloita peli alusta',
  },
  landing: {
    start: 'Aloita',
    startTitle: 'Uusi peli: napauta kahta ensimmäistä laattaasi ja saat parhaan siirron',
    continue: 'Jatka peliä',
    continueTitle: 'Pelaatko jo? Kopioi pelilautasi tai tuo siitä kuvakaappaus',
    hintLimit:
      'Oletuksena tekoäly pelaa **1024**:ään asti eikä tee 2048-laattaa, joka päättää pelin monissa versioissa. Voit muuttaa tämän kohdassa **Lisäasetukset**.',
    hintContinue:
      'Kesken pelin? Luo nykyinen pelilautasi uudelleen kohdasta **Jatka peliä** tai tuo siitä kuvakaappaus.',
    github: 'Lähdekoodi GitHubissa',
    donate: 'Tue projektia',
    donateTitle: 'Lahjoita haluamasi summa monobankin kautta',
  },
  demo: {
    label: 'Demo',
    play: 'Toista demo',
    pause: 'Keskeytä demo',
    swipe: 'pyyhkäise {direction}',
  },
  info: {
    howHeading: 'Näin se toimii',
    steps: [
      '**Syötä pelilautasi.** Uusi peli? Napauta kahta ensimmäistä laattaasi. Pelaatko jo? Kopioi pelilautasi kohdasta **Jatka peliä**.',
      '**Pyyhkäise siihen suuntaan, jonka tekoäly näyttää**, oikeassa pelissäsi.',
      '**Napauta kohtaa, johon uusi laatta ilmestyi.** Yksi napautus siirtoa kohden – tekoäly hoitaa loput.',
    ],
    faqHeading: 'Kysymyksiä',
    faq: [
      {
        q: 'Millainen tekoäly tämä on?',
        a: 'Peliä pelaava hakualgoritmi, ei chatbot. Jokaiselle mahdolliselle suunnalle se laskee useita siirtoja eteenpäin, ottaa keskiarvon kaikista ruuduista, joihin seuraava 2 tai 4 voi ilmestyä (expectimax-haku), ja pisteyttää jokaisen aseman nneonneon tunnetun 2048-tekoälyn heuristiikalla.',
      },
      {
        q: 'Mitä strategiaa se noudattaa?',
        a: 'Klassista: suurin laatta pidetään kulmassa ja muut asetetaan sen viereen laskevaan järjestykseen, samalla kun ruutuja pidetään vapaina ja yhdistämisiä valmiina. Seuraamalla, mitä siirtoja se valitsee, opit nopeasti pelaamaan 2048:aa paremmin itse.',
      },
      {
        q: 'Toimiiko se minun 2048-pelini kanssa?',
        a: 'Kyllä, jos kyseessä on tavallinen 4×4-peli, jossa jokaisen siirron jälkeen ilmestyy 2 tai 4: alkuperäinen selainversio ja useimmat puhelinsovellukset.',
      },
      {
        q: 'Osaako se lukea pelilautani kuvakaappauksesta?',
        a: 'Kyllä. Valitse **Jatka peliä** ja tuo kuvakaappaus pelistäsi (tai liitä se). Se tunnistaa alkuperäisen 2048:n ja play2048.co:n, vaaleassa ja tummassa tilassa. Tarkista pelilauta ennen kuin etsit siirtoa: laatat, joista se ei ollut varma, on kehystetty.',
      },
      {
        q: 'Onko se ilmainen? Lähetetäänkö pelilautani jonnekin?',
        a: 'On ilmainen, ilman rekisteröitymistä ja ilman mainoksia. Tekoäly toimii kokonaan selaimessasi, joten pelilautasi ei koskaan lähde laitteeltasi. Myös kuvakaappaukset luetaan laitteellasi, eikä niitä koskaan ladata minnekään.',
      },
    ],
  },
  board: {
    yourBoard: 'Pelilautasi',
    row: 'rivi {row}: {cells}',
    empty: 'tyhjä',
    emptyCell: 'Tyhjä ruutu',
    tile: 'Laatta {value}',
    cell: '{what}, rivi {row}, sarake {col}',
    flagged: '{label} (tarkista)',
  },
  status: {
    calculating: 'Lasketaan parasta siirtoa…',
    bestMove: 'Paras siirto: pyyhkäise {direction}.',
    outOfMoves: 'Siirtoja ei ole enää jäljellä.',
  },
  setup: {
    lead: 'Aseta kaksi ensimmäistä laattaasi (molemmat ovat **2**): napauta kahta tyhjää ruutua.',
    progress: 'Asetettu {count}/{total}.',
    cellHint: 'Aseta tähän 2',
  },
  continueGame: {
    instruction:
      'Luo käynnissä oleva pelisi uudelleen: tuo siitä kuvakaappaus tai valitse arvo ja täytä pelilauta napauttamalla ruutuja. Napauta täytettyä ruutua muuttaaksesi sitä tai valitse **Poista** tyhjentääksesi sen.',
    clearCell: 'Tyhjennä tämä ruutu',
    placeValue: 'Aseta tähän {value}',
    solve: 'Etsi paras siirto',
    solveTitle: 'Näytä tämän pelilaudan paras siirto',
  },
  importShot: {
    button: 'Tuo kuvakaappaus',
    reading: 'Luetaan kuvakaappausta…',
    title:
      'Täytä pelilauta pelisi kuvakaappauksesta. Se luetaan tällä laitteella, eikä sitä koskaan ladata minnekään.',
    pasteHint: 'tai liitä se näppäimillä Ctrl+V',
    readUnsure:
      'Luettuja laattoja: {tiles}. Tarkista kehystetyt ({unsure}), korjaa väärät ja etsi sitten siirto.',
    readOk: 'Luettuja laattoja: {tiles}. Tarkista, että ne vastaavat peliäsi, ja etsi sitten siirto.',
    capLifted: 'Pelissäsi on jo laatta {top}, joten suurimman laatan raja on nyt pois päältä.',
    noBoard:
      'Kuvasta ei löytynyt 2048-pelilautaa. Käytä kuvakaappausta, jossa koko pelilauta näkyy.',
    failed: 'Kuvan lukemisessa tapahtui virhe. Kokeile toista kuvakaappausta.',
    notImage: 'Tiedosto ei ole kuva.',
    tooLarge: 'Kuva on liian suuri (yli 25 Mt).',
    cannotOpen: 'Kuvaa ei voitu avata.',
    noCanvas: 'Tämä selain ei pysty lukemaan kuvan pikseleitä.',
  },
  palette: {
    label: 'Asetettavan laatan arvo',
    erase: 'Poista',
    eraseTitle: 'Poista laattoja napauttamalla niitä pelilaudalla',
    placeTitle: 'Aseta laatta {value} napauttamalla ruutuja pelilaudalla',
  },
  proposal: {
    best: 'Paras siirto: pyyhkäise **{direction}**.',
    next: 'Tee tämä siirto ja napauta sitten **korostetulla** pelilaudalla kohtaa, johon uusi laatta ilmestyi.',
    capWarn: 'Laattaa {next} ei voi enää välttää: tämä siirto muodostaa sen ja päättää pelin.',
    now: 'Nyt',
    tapSpot: 'Napauta uuden laatan kohtaa ↓',
    boardBefore: 'Pelilauta ennen siirtoa',
    boardAfter: 'Pelilauta siirron jälkeen: napauta kohtaa, johon uusi laatta ilmestyi',
    cellHint:
      'Napautus: uusi laatta {value} tähän. Pitkä painallus tai hiiren oikea painike: laatta {alt}',
    newTileValue: 'Uuden laatan arvo',
    tapHint:
      'Napautus asettaa laatan **{value}**, pitkä painallus (tai hiiren oikea painike) laatan **{alt}**.',
    selectorLabel: 'Uuden laatan arvo',
    selectorTitle: 'Uusi laatta on {value}',
  },
  gameOver: {
    title: 'Siirtoja ei ole enää jäljellä',
    finalBoard: 'Lopullinen pelilauta',
    restart: 'Aloita alusta',
    restartTitle: 'Aloita uusi peli',
  },
  leave: {
    title: 'Poistutaanko tästä pelistä?',
    message: 'Nykyinen pelilautasi ja edistymisesi menetetään.',
    restart: 'Aloita alusta',
    leave: 'Poistu',
    cancel: 'Peruuta',
    cancelTitle: 'Jatka tätä peliä',
  },
  advanced: {
    summary: 'Lisäasetukset',
    summaryTitle: 'Määritä suurin laatta, jonka tekoäly saa muodostaa',
    label: 'Suurin luku ennen pelin loppua',
    noLimit: 'Ei rajaa',
    hintNoLimit: 'Ei rajaa: tekoäly pelaa täysillä mahdollisimman suureen laattaan.',
    hintCap:
      'Tekoäly pelaa lukuun {cap} asti ja muodostaa pelin päättävän laatan {next} vain, jos muuta siirtoa ei ole.',
  },
  footer: {
    language: 'Kieli',
    search: 'Etsi kieltä',
    noMatch: 'Ei vastaavaa kieltä',
  },
};

export default fi;
