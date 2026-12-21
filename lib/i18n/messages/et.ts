import type { Messages } from './en';

/**
 * Estonian case endings follow how a number is read aloud ("1024-ni"), so none
 * is attached to a `{placeholder}` number; a noun next to it ("plaat {value}",
 * "arvuni {cap}") carries the ending instead.
 */
const et: Messages = {
  meta: {
    title: '2048 AI Solver – parim järgmine käik 2048-s, üks puudutus käigu kohta',
    description:
      'Tasuta 2048 tehisaru, mis ütleb sulle parima käigu mängus, mida parajasti mängid. Sisesta mängulaud üks kord ja puuduta seejärel ainult kohta, kuhu ilmub uus plaat. Töötab brauseris.',
  },
  tagline: 'Sisesta oma mängulaud – tehisaru arvutab mitu käiku ette ja leiab sulle parima käigu.',
  directions: { up: 'üles', down: 'alla', left: 'vasakule', right: 'paremale' },
  directionLabels: { up: 'Üles', down: 'Alla', left: 'Vasakule', right: 'Paremale' },
  topbar: {
    homeTitle: 'Tagasi avakuvale',
    undo: 'Võta viimane käik tagasi',
    menu: 'Tagasi menüüsse',
    restart: 'Alusta mängu uuesti',
  },
  landing: {
    start: 'Alusta',
    startTitle: 'Uus mäng: puuduta oma kahte esimest plaati ja saa parim käik',
    continue: 'Jätka mängu',
    continueTitle: 'Mängid juba? Kopeeri oma mängulaud või impordi sellest ekraanipilt',
    hintLimit:
      'Vaikimisi mängib tehisaru **1024**-ni ega loo 2048 plaati, mis paljudes versioonides mängu lõpetab. Seda saad muuta jaotises **Täpsemad seaded**.',
    hintContinue:
      'Mäng pooleli? Kasuta nuppu **Jätka mängu**, et oma praegune mängulaud uuesti luua, või impordi sellest ekraanipilt.',
    github: 'Lähtekood GitHubis',
    donate: 'Toeta projekti',
    donateTitle: 'Anneta monobanki kaudu mis tahes summa',
  },
  demo: {
    label: 'Demo',
    play: 'Esita demo',
    pause: 'Peata demo',
    swipe: 'libista {direction}',
  },
  info: {
    howHeading: 'Kuidas see töötab',
    steps: [
      '**Sisesta oma mängulaud.** Uus mäng? Puuduta oma kahte esimest plaati. Mängid juba? Kasuta nuppu **Jätka mängu**, et mängulaud üle kanda.',
      '**Libista sinna, kuhu tehisaru näitab**, oma päris mängus.',
      '**Puuduta kohta, kuhu ilmus uus plaat.** Üks puudutus käigu kohta – tehisaru teeb ülejäänu.',
    ],
    faqHeading: 'Küsimused',
    faq: [
      {
        q: 'Mis tehisaru see on?',
        a: 'Mängu mängiv otsingualgoritm, mitte vestlusrobot. Iga võimaliku suuna jaoks arvutab see mitu käiku ette, võtab keskmise üle kõigi ruutude, kuhu järgmine 2 või 4 võib ilmuda (expectimax-otsing), ja hindab iga seisu nneonneo tuntud 2048 tehisaru heuristikaga.',
      },
      {
        q: 'Millist strateegiat see järgib?',
        a: 'Klassikalist: suurimat plaati hoitakse nurgas ja teised reastatakse selle kõrvale kahanevas järjekorras, jättes samal ajal ruute vabaks ja ühendusi valmis. Jälgides, milliseid käike see valib, saad kiiresti ise 2048-s paremaks.',
      },
      {
        q: 'Kas see töötab minu 2048 mänguga?',
        a: 'Jah, kui see on tavaline 4×4 mäng, kus pärast iga käiku ilmub 2 või 4: algne veebiversioon ja enamik telefonirakendusi.',
      },
      {
        q: 'Kas see oskab mu mängulauda ekraanipildilt lugeda?',
        a: 'Jah. Vali **Jätka mängu** ja impordi oma mängu ekraanipilt (või kleebi see). See tunneb ära algse 2048 ja play2048.co, nii heledas kui ka tumedas režiimis. Enne käigu otsimist kontrolli mängulauda: plaadid, milles see kindel polnud, on raamitud.',
      },
      {
        q: 'Kas see on tasuta? Kas mu mängulaud saadetakse kuhugi?',
        a: 'See on tasuta, ilma registreerimise ja reklaamideta. Tehisaru töötab täielikult sinu brauseris, nii et mängulaud ei lahku kunagi sinu seadmest. Ka ekraanipildid loetakse sinu seadmes ja neid ei laadita kunagi üles.',
      },
    ],
  },
  board: {
    yourBoard: 'Sinu mängulaud',
    row: 'rida {row}: {cells}',
    empty: 'tühi',
    emptyCell: 'Tühi ruut',
    tile: 'Plaat {value}',
    cell: '{what}, rida {row}, veerg {col}',
    flagged: '{label} (kontrolli)',
  },
  status: {
    calculating: 'Arvutan parimat käiku…',
    bestMove: 'Parim käik: libista {direction}.',
    outOfMoves: 'Käike pole enam.',
  },
  setup: {
    lead: 'Aseta oma kaks esimest plaati (mõlemad on **2**): puuduta kahte tühja ruutu.',
    progress: 'Asetatud {count}/{total}.',
    cellHint: 'Aseta siia 2',
  },
  continueGame: {
    instruction:
      'Loo pooleli olev mäng uuesti: impordi sellest ekraanipilt või vali väärtus ja täida mängulaud ruute puudutades. Täidetud ruudu muutmiseks puuduta seda, tühjendamiseks vali **Kustuta**.',
    clearCell: 'Tühjenda see ruut',
    placeValue: 'Aseta siia {value}',
    solve: 'Leia parim käik',
    solveTitle: 'Näita selle mängulaua parimat käiku',
  },
  importShot: {
    button: 'Impordi ekraanipilt',
    reading: 'Loen ekraanipilti…',
    title:
      'Täida mängulaud oma mängu ekraanipildi põhjal. See loetakse selles seadmes ja seda ei laadita kunagi üles.',
    pasteHint: 'või kleebi see klahvidega Ctrl+V',
    readUnsure:
      'Loetud plaate: {tiles}. Kontrolli raamitud plaate ({unsure}), paranda valed ja otsi siis käik.',
    readOk: 'Loetud plaate: {tiles}. Kontrolli, et need vastavad sinu mängule, ja otsi siis käik.',
    capLifted: 'Sinu mängus on juba plaat {top}, seega suurima plaadi piirang on nüüd välja lülitatud.',
    noBoard:
      'Sellelt pildilt ei leitud 2048 mängulauda. Kasuta ekraanipilti, kus on näha kogu mängulaud.',
    failed: 'Pildi lugemisel läks midagi valesti. Proovi mõnda teist ekraanipilti.',
    notImage: 'See fail ei ole pilt.',
    tooLarge: 'Pilt on liiga suur (üle 25 MB).',
    cannotOpen: 'Pilti ei õnnestunud avada.',
    noCanvas: 'See brauser ei suuda pildi piksleid lugeda.',
  },
  palette: {
    label: 'Asetatava plaadi väärtus',
    erase: 'Kustuta',
    eraseTitle: 'Puuduta mängulaual plaate, et need kustutada',
    placeTitle: 'Puuduta mängulaual ruute, et asetada plaat {value}',
  },
  proposal: {
    best: 'Parim käik: libista **{direction}**.',
    next: 'Tee see käik ja puuduta siis **esiletõstetud** mängulaual kohta, kuhu ilmus uus plaat.',
    capWarn: 'Plaati {next} ei saa enam vältida: see käik loob selle ja lõpetab mängu.',
    now: 'Praegu',
    tapSpot: 'Puuduta uue plaadi kohta ↓',
    boardBefore: 'Mängulaud enne käiku',
    boardAfter: 'Mängulaud pärast käiku: puuduta kohta, kuhu ilmus uus plaat',
    cellHint: 'Puudutus: siia uus plaat {value}. Pikk vajutus või paremklõps: plaat {alt}',
    newTileValue: 'Uue plaadi väärtus',
    tapHint: 'Puudutus asetab plaadi **{value}**, pikk vajutus (või paremklõps) plaadi **{alt}**.',
    selectorLabel: 'Uue plaadi väärtus',
    selectorTitle: 'Uus plaat on {value}',
  },
  gameOver: {
    title: 'Käike pole enam',
    finalBoard: 'Lõplik mängulaud',
    restart: 'Alusta uuesti',
    restartTitle: 'Alusta uut mängu',
  },
  leave: {
    title: 'Kas lahkuda sellest mängust?',
    message: 'Praegune mängulaud ja edenemine lähevad kaotsi.',
    restart: 'Alusta uuesti',
    leave: 'Lahku',
    cancel: 'Tühista',
    cancelTitle: 'Jää sellesse mängu',
  },
  advanced: {
    summary: 'Täpsemad seaded',
    summaryTitle: 'Määra suurim plaat, mida tehisaru võib luua',
    label: 'Suurim arv enne mängu lõppu',
    noLimit: 'Piiranguta',
    hintNoLimit: 'Piiranguta: tehisaru mängib täiel rinnal võimalikult suure plaadi peale.',
    hintCap:
      'Tehisaru mängib arvuni {cap} ja loob mängu lõpetava plaadi {next} ainult siis, kui muud käiku pole.',
  },
  footer: {
    language: 'Keel',
    search: 'Otsi keelt',
    noMatch: 'Sobivat keelt pole',
  },
};

export default et;
