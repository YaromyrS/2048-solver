import type { Messages } from './en';

/**
 * Lithuanian nouns after a number change with the count, so a count follows
 * a genitive plural label ("Nuskaityta plytelių: 12"), the usual Lithuanian UI
 * pattern, and a noun before a `{placeholder}` number keeps one fixed form
 * ("plytelė {value}").
 * "DI" (dirbtinis intelektas) is the usual Lithuanian word for AI.
 */
const lt: Messages = {
  meta: {
    title: '2048 AI Solver – geriausias kitas ėjimas 2048 žaidime, vienas palietimas ėjimui',
    description:
      'Nemokamas 2048 DI, kuris parodo geriausią ėjimą žaidime, kurį žaidžiate dabar. Įveskite lentą vieną kartą, o paskui tik palieskite vietą, kur atsiranda kiekviena nauja plytelė. Veikia naršyklėje.',
  },
  tagline:
    'Įveskite savo lentą – DI apskaičiuoja kelis ėjimus į priekį ir suranda jums geriausią ėjimą.',
  directions: { up: 'aukštyn', down: 'žemyn', left: 'į kairę', right: 'į dešinę' },
  directionLabels: { up: 'Aukštyn', down: 'Žemyn', left: 'Kairėn', right: 'Dešinėn' },
  topbar: {
    homeTitle: 'Grįžti į pradžios ekraną',
    undo: 'Atšaukti paskutinį ėjimą',
    menu: 'Grįžti į meniu',
    restart: 'Pradėti žaidimą iš naujo',
  },
  landing: {
    start: 'Pradėti',
    startTitle: 'Naujas žaidimas: palieskite pirmąsias dvi plyteles ir gaukite geriausią ėjimą',
    continue: 'Tęsti žaidimą',
    continueTitle: 'Jau žaidžiate? Perrašykite savo lentą arba importuokite jos ekrano kopiją',
    hintLimit:
      'Pagal numatytuosius nustatymus DI žaidžia iki **1024** ir vengia sudaryti plytelę 2048, nes daugelyje versijų ji baigia žaidimą. Tai galite pakeisti skiltyje **Išplėstiniai nustatymai**.',
    hintContinue:
      'Žaidimo viduryje? Mygtuku **Tęsti žaidimą** atkurkite dabartinę lentą arba importuokite jos ekrano kopiją.',
    github: 'Šaltinio kodas „GitHub“',
    donate: 'Paremkite šį projektą',
    donateTitle: 'Paaukokite bet kokią sumą per „monobank“',
  },
  demo: {
    label: 'Demonstracija',
    play: 'Paleisti demonstraciją',
    pause: 'Pristabdyti demonstraciją',
    swipe: 'braukite {direction}',
  },
  info: {
    howHeading: 'Kaip tai veikia',
    steps: [
      '**Įveskite savo lentą.** Naujas žaidimas? Palieskite pirmąsias dvi plyteles. Jau žaidžiate? Mygtuku **Tęsti žaidimą** perrašykite savo lentą.',
      '**Braukite ta kryptimi, kurią rodo DI**, savo tikrame žaidime.',
      '**Palieskite vietą, kur atsirado nauja plytelė.** Vienas palietimas ėjimui – visa kita padarys DI.',
    ],
    faqHeading: 'Klausimai',
    faq: [
      {
        q: 'Koks tai DI?',
        a: 'Žaidimą žaidžiantis paieškos algoritmas, o ne pokalbių robotas. Kiekvienai galimai krypčiai jis apskaičiuoja kelis ėjimus į priekį, suvidurkina visas vietas, kur gali atsirasti kitas 2 ar 4 (expectimax paieška), ir įvertina kiekvieną padėtį euristika iš žinomo nneonneo 2048 DI.',
      },
      {
        q: 'Kokios strategijos jis laikosi?',
        a: 'Klasikinės: didžiausią plytelę laiko kampe, o kitas rikiuoja šalia jos mažėjančia tvarka, kartu palikdamas laisvų langelių ir paruoštų sujungimų. Stebėdami, kokius ėjimus jis renkasi, greitai patys geriau žaisite 2048.',
      },
      {
        q: 'Ar jis veiks su mano 2048 žaidimu?',
        a: 'Taip, jei tai standartinis 4×4 žaidimas, kuriame po kiekvieno ėjimo atsiranda 2 arba 4: originali naršyklės versija ir dauguma telefono programėlių.',
      },
      {
        q: 'Ar jis gali nuskaityti mano lentą iš ekrano kopijos?',
        a: 'Taip. Pasirinkite **Tęsti žaidimą** ir importuokite savo žaidimo ekrano kopiją (arba ją įklijuokite). Jis atpažįsta originalų 2048 ir play2048.co, šviesiu ir tamsiu režimu. Prieš ieškodami ėjimo patikrinkite lentą: plytelės, dėl kurių jis nebuvo tikras, apvestos rėmeliu.',
      },
      {
        q: 'Ar tai nemokama? Ar mano lenta kur nors siunčiama?',
        a: 'Nemokama, be registracijos ir be reklamų. DI veikia tik jūsų naršyklėje, todėl lenta niekada nepalieka jūsų įrenginio. Ekrano kopijos taip pat nuskaitomos jūsų įrenginyje ir niekur neįkeliamos.',
      },
    ],
  },
  board: {
    yourBoard: 'Jūsų lenta',
    row: 'eilutė {row}: {cells}',
    empty: 'tuščia',
    emptyCell: 'Tuščias langelis',
    tile: 'Plytelė {value}',
    cell: '{what}, eilutė {row}, stulpelis {col}',
    flagged: '{label} (patikrinkite)',
  },
  status: {
    calculating: 'Skaičiuojamas geriausias ėjimas…',
    bestMove: 'Geriausias ėjimas: braukite {direction}.',
    outOfMoves: 'Ėjimų nebeliko.',
  },
  setup: {
    lead: 'Padėkite pirmąsias dvi plyteles (abi yra **2**): palieskite du tuščius langelius.',
    progress: 'Padėta: {count}/{total}.',
    cellHint: 'Padėti čia 2',
  },
  continueGame: {
    instruction:
      'Atkurkite dabartinį žaidimą: importuokite jo ekrano kopiją arba pasirinkite vertę ir liesdami langelius užpildykite lentą. Palieskite užpildytą langelį, kad jį pakeistumėte, arba pasirinkite **Ištrinti**, kad jį išvalytumėte.',
    clearCell: 'Išvalyti šį langelį',
    placeValue: 'Padėti čia {value}',
    solve: 'Rasti geriausią ėjimą',
    solveTitle: 'Rodyti geriausią ėjimą šiai lentai',
  },
  importShot: {
    button: 'Importuoti ekrano kopiją',
    reading: 'Nuskaitoma ekrano kopija…',
    title:
      'Užpildykite lentą pagal savo žaidimo ekrano kopiją. Ji nuskaitoma šiame įrenginyje ir niekur neįkeliama.',
    pasteHint: 'arba įklijuokite ją su Ctrl+V',
    readUnsure:
      'Nuskaityta plytelių: {tiles}. Patikrinkite apvestas rėmeliu ({unsure}), pataisykite klaidingas ir tada ieškokite ėjimo.',
    readOk:
      'Nuskaityta plytelių: {tiles}. Patikrinkite, ar jos atitinka jūsų žaidimą, ir tada ieškokite ėjimo.',
    capLifted:
      'Jūsų žaidime jau yra plytelė {top}, todėl didžiausios plytelės apribojimas dabar išjungtas.',
    noBoard:
      'Šiame paveikslėlyje nerasta 2048 lentos. Naudokite ekrano kopiją, kurioje matyti visa lenta.',
    failed: 'Nuskaitant paveikslėlį kažkas nepavyko. Pabandykite kitą ekrano kopiją.',
    notImage: 'Šis failas nėra paveikslėlis.',
    tooLarge: 'Paveikslėlis per didelis (daugiau nei 25 MB).',
    cannotOpen: 'Nepavyko atidaryti paveikslėlio.',
    noCanvas: 'Ši naršyklė negali nuskaityti paveikslėlio pikselių.',
  },
  palette: {
    label: 'Dedamos plytelės vertė',
    erase: 'Ištrinti',
    eraseTitle: 'Lieskite plyteles lentoje, kad jas ištrintumėte',
    placeTitle: 'Lieskite lentos langelius, kad padėtumėte {value}',
  },
  proposal: {
    best: 'Geriausias ėjimas: braukite **{direction}**.',
    next: 'Atlikite šį ėjimą, tada **paryškintoje** lentoje palieskite vietą, kur atsirado nauja plytelė.',
    capWarn:
      'Plytelės {next} išvengti nebeįmanoma: šis ėjimas ją sudaro ir baigia žaidimą.',
    now: 'Dabar',
    tapSpot: 'Palieskite naujos plytelės vietą ↓',
    boardBefore: 'Lenta prieš ėjimą',
    boardAfter: 'Lenta po ėjimo: palieskite vietą, kur atsirado nauja plytelė',
    cellHint:
      'Palietimas: čia nauja plytelė {value}. Ilgas paspaudimas arba dešinysis spustelėjimas: {alt}',
    newTileValue: 'Naujos plytelės vertė',
    tapHint:
      'Palietimas padeda **{value}**, ilgas paspaudimas (arba dešinysis spustelėjimas) padeda **{alt}**.',
    selectorLabel: 'Naujos plytelės vertė',
    selectorTitle: 'Nauja plytelė yra {value}',
  },
  gameOver: {
    title: 'Ėjimų nebeliko',
    finalBoard: 'Galutinė lenta',
    restart: 'Žaisti iš naujo',
    restartTitle: 'Pradėti naują žaidimą',
  },
  leave: {
    title: 'Palikti šį žaidimą?',
    message: 'Dabartinė lenta ir pažanga bus prarasta.',
    restart: 'Pradėti iš naujo',
    leave: 'Palikti',
    cancel: 'Atšaukti',
    cancelTitle: 'Likti šiame žaidime',
  },
  advanced: {
    summary: 'Išplėstiniai nustatymai',
    summaryTitle: 'Nustatyti didžiausią plytelę, kurią gali sudaryti DI',
    label: 'Didžiausias skaičius prieš žaidimo pabaigą',
    noLimit: 'Be apribojimo',
    hintNoLimit: 'Be apribojimo: DI žaidžia iš visų jėgų dėl kuo didesnės plytelės.',
    hintCap:
      'DI žaidžia iki {cap}, o žaidimą baigiančią plytelę {next} sudaro tik tada, kai nėra kito ėjimo.',
  },
  footer: {
    language: 'Kalba',
    search: 'Ieškoti kalbos',
    noMatch: 'Tokios kalbos nėra',
  },
};

export default lt;
