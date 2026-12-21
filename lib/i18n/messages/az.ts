import type { Messages } from './en';

/**
 * Azerbaijani suffixes follow the sound of the word before them, so no suffix
 * is attached to a `{placeholder}` number; the sentences are built around it
 * ("{top} kafeli", "{cap} dəyərinə qədər").
 */
const az: Messages = {
  meta: {
    title: '2048 AI Solver – 2048-də ən yaxşı növbəti gediş, hər gedişə bir toxunuş',
    description:
      'Oynadığın 2048 oyunu üçün ən yaxşı gedişi göstərən pulsuz süni intellekt. Lövhəni bir dəfə daxil et, sonra yalnız hər yeni kafelin çıxdığı yerə toxun. Brauzerdə işləyir.',
  },
  tagline:
    'Lövhəni daxil et – süni intellekt bir neçə gediş irəlini hesablayır və sənin üçün ən yaxşı gedişi tapır.',
  directions: { up: 'yuxarı', down: 'aşağı', left: 'sola', right: 'sağa' },
  directionLabels: { up: 'Yuxarı', down: 'Aşağı', left: 'Sola', right: 'Sağa' },
  topbar: {
    homeTitle: 'Başlanğıc ekranına qayıt',
    undo: 'Son gedişi geri al',
    menu: 'Menyuya qayıt',
    restart: 'Oyunu yenidən başlat',
  },
  landing: {
    start: 'Başla',
    startTitle: 'Yeni oyun: ilk iki kafelinə toxun və ən yaxşı gedişi gör',
    continue: 'Oyuna davam et',
    continueTitle: 'Artıq oynayırsan? Lövhəni köçür və ya onun ekran şəklini idxal et',
    hintLimit:
      'Standart olaraq süni intellekt **1024**-ə qədər oynayır və bir çox versiyada oyunu bitirən 2048 kafelini yaratmaqdan çəkinir. Bunu **Əlavə ayarlar** bölməsində dəyişə bilərsən.',
    hintContinue:
      'Oyunun ortasındasan? Hazırkı lövhəni yenidən qurmaq üçün **Oyuna davam et** düyməsindən istifadə et və ya onun ekran şəklini idxal et.',
    github: 'GitHub-da mənbə kodu',
    donate: 'Bu layihəni dəstəklə',
    donateTitle: 'monobank vasitəsilə istənilən məbləğdə ianə et',
  },
  demo: {
    label: 'Demo',
    play: 'Demonu oynat',
    pause: 'Demonu dayandır',
    swipe: '{direction} sürüşdür',
  },
  info: {
    howHeading: 'Necə işləyir?',
    steps: [
      '**Lövhəni daxil et.** Yeni oyun? İlk iki kafelinə toxun. Artıq oynayırsan? Lövhəni köçürmək üçün **Oyuna davam et** düyməsindən istifadə et.',
      'Əsl oyununda **süni intellektin göstərdiyi istiqamətə sürüşdür**.',
      '**Yeni kafelin çıxdığı yerə toxun.** Hər gedişə bir toxunuş – qalanını süni intellekt edir.',
    ],
    faqHeading: 'Suallar',
    faq: [
      {
        q: 'Bu necə süni intellektdir?',
        a: 'Çatbot deyil, oyun oynayan axtarış alqoritmidir. Hər mümkün istiqamət üçün bir neçə gediş irəlini hesablayır, növbəti 2 və ya 4-ün çıxa biləcəyi bütün xanalar üzrə orta qiyməti götürür (expectimax axtarışı) və hər vəziyyəti nneonneo-nun məşhur 2048 süni intellektindəki heuristika ilə qiymətləndirir.',
      },
      {
        q: 'Hansı strategiyanı izləyir?',
        a: 'Klassik strategiyanı: ən böyük kafeli bir küncdə saxlayır, digərlərini isə onun yanına böyükdən kiçiyə doğru düzür, eyni zamanda boş xanalar və birləşməyə hazır kafellər saxlayır. Hansı gedişləri seçdiyini izləməklə 2048-də özün də tez irəliləyəcəksən.',
      },
      {
        q: '2048 oyunumla işləyəcək?',
        a: 'Bəli, əgər hər gedişdən sonra 2 və ya 4 əlavə olunan standart 4×4 oyundursa: orijinal veb versiya və mobil tətbiqlərin əksəriyyəti.',
      },
      {
        q: 'Lövhəmi ekran şəklindən oxuya bilərmi?',
        a: 'Bəli. **Oyuna davam et** seçimini et, sonra oyununun ekran şəklini idxal et (və ya yapışdır). Orijinal 2048-i və play2048.co-nu açıq və tünd rejimdə oxuyur. Gediş axtarmazdan əvvəl lövhəni yoxla: əmin olmadığı kafellərin ətrafı çərçivəyə alınır.',
      },
      {
        q: 'Pulsuzdur? Lövhəm haraya isə göndərilir?',
        a: 'Pulsuzdur, qeydiyyat və reklam yoxdur. Süni intellekt tamamilə brauzerində işləyir, ona görə də lövhən heç vaxt cihazını tərk etmir. Ekran şəkilləri də cihazında oxunur və heç vaxt yüklənmir.',
      },
    ],
  },
  board: {
    yourBoard: 'Lövhən',
    row: 'sətir {row}: {cells}',
    empty: 'boş',
    emptyCell: 'Boş xana',
    tile: 'Kafel {value}',
    cell: '{what}, sətir {row}, sütun {col}',
    flagged: '{label} (yoxla)',
  },
  status: {
    calculating: 'Ən yaxşı gediş hesablanır…',
    bestMove: 'Ən yaxşı gediş: {direction} sürüşdür.',
    outOfMoves: 'Gediş qalmadı.',
  },
  setup: {
    lead: 'İlk iki kafelini yerləşdir (hər ikisi **2**): iki boş xanaya toxun.',
    progress: 'Yerləşdirildi: {count}/{total}.',
    cellHint: 'Bura 2 qoy',
  },
  continueGame: {
    instruction:
      'Hazırkı oyununu yenidən qur: onun ekran şəklini idxal et və ya bir dəyər seçib xanalara toxunaraq lövhəni doldur. Dəyişmək üçün dolu xanaya toxun və ya təmizləmək üçün **Sil** seçimini et.',
    clearCell: 'Bu xananı təmizlə',
    placeValue: 'Bura {value} qoy',
    solve: 'Ən yaxşı gedişi tap',
    solveTitle: 'Bu lövhə üçün ən yaxşı gedişi göstər',
  },
  importShot: {
    button: 'Ekran şəklini idxal et',
    reading: 'Ekran şəkli oxunur…',
    title: 'Lövhəni oyununun ekran şəklindən doldur. Şəkil bu cihazda oxunur və heç vaxt yüklənmir.',
    pasteHint: 'və ya Ctrl+V ilə yapışdır',
    readUnsure:
      'Oxunan kafel sayı: {tiles}. Çərçivəli kafelləri ({unsure}) yoxla, səhvləri düzəlt, sonra gediş axtar.',
    readOk: 'Oxunan kafel sayı: {tiles}. Oyununla uyğun gəldiyini yoxla, sonra gediş axtar.',
    capLifted: 'Oyununda artıq {top} kafeli var, ona görə də ən böyük kafel limiti söndürüldü.',
    noBoard:
      'Bu şəkildə 2048 lövhəsi tapılmadı. Bütün lövhəni göstərən ekran şəklindən istifadə et.',
    failed: 'Şəkil oxunarkən xəta baş verdi. Başqa ekran şəkli sına.',
    notImage: 'Bu fayl şəkil deyil.',
    tooLarge: 'Şəkil çox böyükdür (25 MB-dan çox).',
    cannotOpen: 'Şəkli açmaq mümkün olmadı.',
    noCanvas: 'Bu brauzer şəklin piksellərini oxuya bilmir.',
  },
  palette: {
    label: 'Qoyulacaq kafelin dəyəri',
    erase: 'Sil',
    eraseTitle: 'Silmək üçün lövhədəki kafellərə toxun',
    placeTitle: '{value} qoymaq üçün lövhədəki xanalara toxun',
  },
  proposal: {
    best: 'Ən yaxşı gediş: **{direction}** sürüşdür.',
    next: 'Bu gedişi et, sonra **vurğulanmış** lövhədə yeni kafelin çıxdığı yerə toxun.',
    capWarn: '{next} kafelindən artıq qaçmaq mümkün deyil: bu gediş onu yaradır və oyunu bitirir.',
    now: 'İndi',
    tapSpot: 'Yeni kafelin yerinə toxun ↓',
    boardBefore: 'Gedişdən əvvəlki lövhə',
    boardAfter: 'Gedişdən sonrakı lövhə: yeni kafelin çıxdığı yerə toxun',
    cellHint: 'Toxun: bura yeni {value}. Uzun bas və ya sağ klik: {alt}',
    newTileValue: 'Yeni kafelin dəyəri',
    tapHint: 'Toxunmaq **{value}**, uzun basmaq (və ya sağ klik) **{alt}** qoyur.',
    selectorLabel: 'Yeni kafelin dəyəri',
    selectorTitle: 'Yeni kafel: {value}',
  },
  gameOver: {
    title: 'Gediş qalmadı',
    finalBoard: 'Son lövhə',
    restart: 'Yenidən başlat',
    restartTitle: 'Yeni oyuna başla',
  },
  leave: {
    title: 'Bu oyundan çıxılsın?',
    message: 'Hazırkı lövhən və irəliləyişin itəcək.',
    restart: 'Yenidən başlat',
    leave: 'Çıx',
    cancel: 'Ləğv et',
    cancelTitle: 'Bu oyunda qal',
  },
  advanced: {
    summary: 'Əlavə ayarlar',
    summaryTitle: 'Süni intellektin yarada biləcəyi ən böyük kafeli seç',
    label: 'Oyun bitməzdən əvvəl ən böyük ədəd',
    noLimit: 'Limitsiz',
    hintNoLimit: 'Limitsiz: süni intellekt mümkün olan ən böyük kafel üçün sonadək oynayır.',
    hintCap:
      'Süni intellekt {cap} dəyərinə qədər oynayır və oyunu bitirən {next} kafelini yalnız başqa gediş qalmadıqda yaradır.',
  },
  footer: {
    language: 'Dil',
    search: 'Dil axtar',
    noMatch: 'Uyğun dil yoxdur',
  },
};

export default az;
