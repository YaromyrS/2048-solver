import type { Messages } from './en';

/** Malaysian Malay (Bahasa Melayu). */
const ms: Messages = {
  meta: {
    title: '2048 AI Solver – langkah terbaik seterusnya dalam 2048, satu ketikan setiap langkah',
    description:
      'AI percuma untuk 2048 yang memberitahu anda langkah terbaik dalam permainan yang sedang anda main. Masukkan papan anda sekali, kemudian hanya ketik tempat setiap jubin baharu muncul. Berjalan dalam pelayar anda.',
  },
  tagline:
    'Masukkan papan anda – AI mengira beberapa langkah ke hadapan dan mencari langkah terbaik untuk anda.',
  directions: { up: 'ke atas', down: 'ke bawah', left: 'ke kiri', right: 'ke kanan' },
  directionLabels: { up: 'Atas', down: 'Bawah', left: 'Kiri', right: 'Kanan' },
  topbar: {
    homeTitle: 'Kembali ke skrin mula',
    undo: 'Buat asal langkah terakhir',
    menu: 'Kembali ke menu',
    restart: 'Mulakan semula permainan',
  },
  landing: {
    start: 'Mula',
    startTitle: 'Permainan baharu: ketik dua jubin pertama anda dan dapatkan langkah terbaik',
    continue: 'Teruskan permainan',
    continueTitle: 'Sudah bermain? Salin papan anda atau import tangkapan skrinnya',
    hintLimit:
      'Secara lalai, AI bermain hingga **1024** dan mengelak daripada membentuk 2048, yang menamatkan permainan dalam banyak versi. Anda boleh menukarnya dalam **Tetapan lanjutan**.',
    hintContinue:
      'Sedang di tengah permainan? Gunakan **Teruskan permainan** untuk membina semula papan semasa anda, atau import tangkapan skrinnya.',
    github: 'Kod sumber di GitHub',
    donate: 'Sokong projek ini',
    donateTitle: 'Derma sebarang jumlah melalui monobank',
  },
  demo: {
    label: 'Demo',
    play: 'Mainkan demo',
    pause: 'Jeda demo',
    swipe: 'leret {direction}',
  },
  info: {
    howHeading: 'Cara ia berfungsi',
    steps: [
      '**Masukkan papan anda.** Permainan baharu? Ketik dua jubin pertama anda. Sudah bermain? Gunakan **Teruskan permainan** untuk menyalin papan anda.',
      '**Leret ke arah yang ditunjukkan AI** dalam permainan sebenar anda.',
      '**Ketik tempat jubin baharu muncul.** Satu ketikan setiap langkah – selebihnya diuruskan oleh AI.',
    ],
    faqHeading: 'Soalan',
    faq: [
      {
        q: 'AI jenis apakah ini?',
        a: 'Algoritma carian yang bermain permainan ini, bukan chatbot. Untuk setiap arah yang mungkin, ia mengira beberapa langkah ke hadapan, mengambil purata bagi semua petak tempat 2 atau 4 seterusnya boleh muncul (carian expectimax), dan menilai setiap kedudukan dengan heuristik daripada AI 2048 terkenal oleh nneonneo.',
      },
      {
        q: 'Strategi apakah yang diikutinya?',
        a: 'Strategi klasik: simpan jubin terbesar di satu penjuru dan susun jubin lain di sebelahnya mengikut tertib menurun, sambil mengekalkan petak kosong dan jubin yang sedia untuk digabungkan. Memerhatikan langkah yang dipilihnya ialah cara pantas untuk anda sendiri menjadi lebih mahir dalam 2048.',
      },
      {
        q: 'Adakah ia berfungsi dengan permainan 2048 saya?',
        a: 'Ya, jika ia permainan standard 4×4 yang menambah 2 atau 4 selepas setiap langkah: versi web asal dan kebanyakan aplikasi telefon.',
      },
      {
        q: 'Bolehkah ia membaca papan saya daripada tangkapan skrin?',
        a: 'Boleh. Pilih **Teruskan permainan**, kemudian import tangkapan skrin permainan anda (atau tampalkannya). Ia boleh membaca 2048 asal dan play2048.co, dalam mod cerah atau gelap. Semak papan sebelum mencari langkah: jubin yang kurang pasti bacaannya akan bergaris sempadan.',
      },
      {
        q: 'Adakah ia percuma? Adakah papan saya dihantar ke mana-mana?',
        a: 'Percuma, tanpa pendaftaran dan tanpa iklan. AI berjalan sepenuhnya dalam pelayar anda, jadi papan anda tidak pernah meninggalkan peranti anda. Tangkapan skrin juga dibaca pada peranti anda dan tidak pernah dimuat naik.',
      },
    ],
  },
  board: {
    yourBoard: 'Papan anda',
    row: 'baris {row}: {cells}',
    empty: 'kosong',
    emptyCell: 'Petak kosong',
    tile: 'Jubin {value}',
    cell: '{what} di baris {row}, lajur {col}',
    flagged: '{label} (sila semak)',
  },
  status: {
    calculating: 'Mengira langkah terbaik…',
    bestMove: 'Langkah terbaik: leret {direction}.',
    outOfMoves: 'Anda sudah kehabisan langkah.',
  },
  setup: {
    lead: 'Letakkan dua jubin pertama anda (kedua-duanya **2**): ketik dua petak kosong.',
    progress: '{count}/{total} diletakkan.',
    cellHint: 'Letakkan 2 di sini',
  },
  continueGame: {
    instruction:
      'Bina semula permainan semasa anda: import tangkapan skrinnya, atau pilih nilai dan ketik petak untuk mengisi papan anda. Ketik petak yang berisi untuk menukarnya, atau pilih **Padam** untuk mengosongkannya.',
    clearCell: 'Kosongkan petak ini',
    placeValue: 'Letakkan {value} di sini',
    solve: 'Cari langkah terbaik',
    solveTitle: 'Dapatkan langkah terbaik untuk papan ini',
  },
  importShot: {
    button: 'Import tangkapan skrin',
    reading: 'Membaca tangkapan skrin…',
    title:
      'Isi papan daripada tangkapan skrin permainan anda. Ia dibaca pada peranti ini dan tidak pernah dimuat naik.',
    pasteHint: 'atau tampal dengan Ctrl+V',
    readUnsure:
      'Jubin dibaca: {tiles}. Semak yang bergaris sempadan ({unsure}), betulkan yang salah, kemudian cari langkah.',
    readOk: 'Jubin dibaca: {tiles}. Pastikan ia sepadan dengan permainan anda, kemudian cari langkah.',
    capLifted: 'Permainan anda sudah ada {top}, jadi had jubin terbesar kini dimatikan.',
    noBoard:
      'Tiada papan 2048 ditemui dalam imej itu. Gunakan tangkapan skrin yang menunjukkan seluruh papan.',
    failed: 'Berlaku ralat semasa membaca imej itu. Cuba tangkapan skrin lain.',
    notImage: 'Fail itu bukan imej.',
    tooLarge: 'Imej itu terlalu besar (melebihi 25 MB).',
    cannotOpen: 'Imej itu tidak dapat dibuka.',
    noCanvas: 'Pelayar ini tidak dapat membaca piksel imej.',
  },
  palette: {
    label: 'Nilai jubin untuk diletakkan',
    erase: 'Padam',
    eraseTitle: 'Ketik jubin pada papan untuk memadamnya',
    placeTitle: 'Ketik petak pada papan untuk meletakkan {value}',
  },
  proposal: {
    best: 'Langkah terbaik: leret **{direction}**.',
    next: 'Buat langkah itu, kemudian ketik tempat jubin baharu muncul pada papan yang **diserlahkan**.',
    capWarn: '{next} tidak dapat dielakkan lagi – langkah ini membentuknya dan menamatkan permainan.',
    now: 'Sekarang',
    tapSpot: 'Ketik tempat jubin baharu ↓',
    boardBefore: 'Papan sebelum langkah',
    boardAfter: 'Papan selepas langkah: ketik tempat jubin baharu muncul',
    cellHint: 'Ketik: {value} baharu di sini. Tekan lama atau klik kanan: {alt}',
    newTileValue: 'Nilai jubin baharu',
    tapHint: 'Ketikan meletakkan **{value}**; tekan lama (atau klik kanan) meletakkan **{alt}**.',
    selectorLabel: 'Nilai jubin baharu',
    selectorTitle: 'Jubin baharu ialah {value}',
  },
  gameOver: {
    title: 'Anda sudah kehabisan langkah',
    finalBoard: 'Papan akhir',
    restart: 'Mula semula',
    restartTitle: 'Mulakan permainan baharu',
  },
  leave: {
    title: 'Tinggalkan permainan ini?',
    message: 'Papan semasa dan kemajuan anda akan hilang.',
    restart: 'Mula semula',
    leave: 'Tinggalkan',
    cancel: 'Batal',
    cancelTitle: 'Kekal dalam permainan ini',
  },
  advanced: {
    summary: 'Tetapan lanjutan',
    summaryTitle: 'Tetapkan jubin tertinggi yang boleh dibentuk oleh AI',
    label: 'Nombor maksimum sebelum permainan tamat',
    noLimit: 'Tiada had',
    hintNoLimit: 'Tiada had: AI bermain habis-habisan untuk jubin tertinggi.',
    hintCap:
      'AI bermain hingga {cap} dan hanya membentuk {next}, yang menamatkan permainan, apabila tiada langkah lain.',
  },
  footer: {
    language: 'Bahasa',
    search: 'Cari bahasa',
    noMatch: 'Tiada bahasa yang sepadan',
  },
};

export default ms;
