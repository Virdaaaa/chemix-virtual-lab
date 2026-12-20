export const INGREDIENTS = [
  {
    id: 'cuka',
    name: 'Cuka',
    formula: 'CH₃COOH',
    state: 'cair',
    color: '#FFB899',
    bottleTint: '#FFE5D8',
    accent: '#D96B3A',
    capColor: '#E57A52',
    iconType: 'vinegar_bottle',
    emoji: '🍶',
    shortDesc: 'Cairan asam dapur',
  },
  {
    id: 'baking_soda',
    name: 'Baking Soda',
    formula: 'NaHCO₃',
    state: 'padat',
    color: '#C7B0F2',
    bottleTint: '#EFE8FD',
    accent: '#7D58C9',
    capColor: '#9675DF',
    iconType: 'powder_jar',
    emoji: '🧂',
    shortDesc: 'Bubuk basa lemah',
  },
  {
    id: 'air',
    name: 'Air',
    formula: 'H₂O',
    state: 'cair',
    color: '#88C4FF',
    bottleTint: '#E0F0FF',
    accent: '#2E78C9',
    capColor: '#4E9AE8',
    iconType: 'water_flask',
    emoji: '💧',
    shortDesc: 'Pelarut universal netral',
  },
  {
    id: 'garam',
    name: 'Garam Dapur',
    formula: 'NaCl',
    state: 'padat',
    color: '#7CE0BF',
    bottleTint: '#E1FAF1',
    accent: '#1F8F6D',
    capColor: '#48C29C',
    iconType: 'salt_shaker',
    emoji: '✨',
    shortDesc: 'Kristal natrium klorida',
  },
  {
    id: 'minyak',
    name: 'Minyak Goreng',
    formula: 'Lipid',
    state: 'cair',
    color: '#FFD94D',
    bottleTint: '#FFF4C2',
    accent: '#C48F00',
    capColor: '#E6B422',
    iconType: 'oil_carafe',
    emoji: '🫗',
    shortDesc: 'Cairan nonpolar ringan',
  },
];

export const FEATURED_RECIPE_IDS = ['cuka_baking_soda', 'garam_air', 'air_minyak'];

export const MIXING_EXPERIMENTS = [
  // ============== 3 RESEP UTAMA ==============
  {
    id: 'cuka_baking_soda',
    pair: ['baking_soda', 'cuka'],
    featured: true,
    title: 'Cuka + Baking Soda',
    badge: 'Reaksi Kimia',
    badgeClass: 'badge-pink',
    reactionType: 'Reaksi Asam-Basa (Menghasilkan Gas CO₂)',
    resultColor: '#FFD9C2',
    visualMode: 'fizz',
    shortSummary: 'Terbentuk banyak gelembung busa gas karbon dioksida (CO₂) yang mendesis!',
    observation: [
      'Muncul gelembung dan busa putih yang naik dengan cepat.',
      'Terdengar bunyi desisan lembut saat gas keluar.',
      'Suhu gelas terasa sedikit lebih sejuk (reaksi endoterm ringan).',
    ],
    equation: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑',
    explanation:
      'Cuka mengandung asam asetat (CH₃COOH) dan baking soda adalah basa lemah (natrium bikarbonat, NaHCO₃). Ketika keduanya bertemu dan diaduk, terjadi reaksi kimia yang menghasilkan zat baru, yaitu garam natrium asetat, air, dan gas karbon dioksida (CO₂) yang tampak sebagai gelembung busa.',
    funFact:
      'Prinsip reaksi cuka dan baking soda ini dipakai untuk eksperimen gunung berapi mini dan membantu adonan kue mengembang!',
    callouts: [
      { y: 122, title: 'Gas CO₂', detail: 'Berbusa • Hasil reaksi kimia', bg: '#FFEDF1', border: '#E86D83', text: '#A6304E' },
      { y: 204, title: 'Cuka + Baking Soda', detail: 'Larutan natrium asetat + air', bg: '#FFF2EB', border: '#E59A73', text: '#8C4321' },
    ],
    chemiMood: 'excited',
    chemiLine: 'Wah! Lihat gelembung busanya! Itu adalah gas karbon dioksida (CO₂) yang baru terbentuk!',
  },
  {
    id: 'garam_air',
    pair: ['air', 'garam'],
    featured: true,
    title: 'Garam + Air',
    badge: 'Perubahan Fisika',
    badgeClass: 'badge-mint',
    reactionType: 'Pelarutan Homogen',
    resultColor: '#8ED5E8',
    visualMode: 'dissolve',
    shortSummary: 'Kristal garam larut merata di dalam air membentuk larutan jernih terasa asin.',
    observation: [
      'Butiran garam perlahan mengecil lalu tampak menghilang.',
      'Cairan tetap jernih tanpa terbentuk endapan atau lapisan terpisah.',
      'Air menjadi terasa asin karena ion garam tersebar merata.',
    ],
    equation: 'NaCl(s) + H₂O(l) → Na⁺(aq) + Cl⁻(aq)',
    explanation:
      'Garam dapur (NaCl) mudah larut dalam air karena molekul air yang bersifat polar menarik dan memisahkan ion Na⁺ serta Cl⁻ secara merata. Proses ini termasuk perubahan fisika karena tidak membentuk zat baru — jika air diuapkan, kristal garam bisa diperoleh kembali.',
    funFact:
      'Air laut rasanya asin karena mengandung sekitar 35 gram garam terlarut di setiap 1 liternya!',
    callouts: [
      { y: 196, title: 'Larutan Garam', detail: 'Bercampur rata • Homogen', bg: '#EAF8F1', border: '#57B892', text: '#1F6E52' },
    ],
    chemiMood: 'proud',
    chemiLine: 'Berhasil! Garamnya larut sempurna menjadi campuran homogen yang jernih.',
  },
  {
    id: 'air_minyak',
    pair: ['air', 'minyak'],
    featured: true,
    title: 'Air + Minyak',
    badge: 'Tidak Bercampur',
    badgeClass: 'badge-cream',
    reactionType: 'Campuran Heterogen (2 Lapisan)',
    resultColor: '#88C4FF',
    secondaryColor: '#FFD94D',
    bottomLabel: 'AIR (Lebih Berat)',
    topLabel: 'MINYAK (Ringan)',
    visualMode: 'layers',
    shortSummary: 'Air dan minyak tidak mau bersatu; minyak mengapung membentuk lapisan kuning di atas air.',
    observation: [
      'Saat diaduk, minyak sempat terpecah menjadi butiran kecil.',
      'Beberapa saat kemudian, minyak kembali berkumpul di lapisan atas.',
      'Terbentuk batas yang jelas antara air (bawah) dan minyak (atas).',
    ],
    equation: 'Tidak terjadi reaksi kimia (Air polar ≠ Minyak nonpolar)',
    explanation:
      'Air adalah molekul polar yang saling tarik-menarik kuat satu sama lain, sedangkan minyak bersifat nonpolar. Karena perbedaan kepolaran ini, keduanya tidak dapat larut bersama. Minyak berada di atas karena massa jenis minyak (~0,92 g/cm³) lebih kecil daripada air (~1,00 g/cm³).',
    funFact:
      'Itulah sebabnya mencuci piring berminyak butuh sabun! Sabun bertindak sebagai jembatan antara molekul air dan minyak.',
    callouts: [
      { y: 170, title: 'Minyak Goreng', detail: 'Tidak bercampur • Lebih ringan', bg: '#FFF6D1', border: '#E0B424', text: '#7D5500' },
      { y: 226, title: 'Air', detail: 'Tidak bercampur • Lebih berat', bg: '#E7F1FD', border: '#5A95E8', text: '#2457A0' },
    ],
    chemiMood: 'curious',
    chemiLine: 'Menarik sekali! Walaupun sudah dikocok, minyak tetap naik ke atas karena massa jenisnya lebih kecil.',
  },

  // ============== 7 KOMBINASI EKSPLORASI BEBAS ==============
  {
    id: 'cuka_air',
    pair: ['air', 'cuka'],
    featured: false,
    title: 'Cuka + Air',
    badge: 'Pengenceran',
    badgeClass: 'badge-blue',
    reactionType: 'Campuran Homogen (Larutan Asam Encer)',
    resultColor: '#BFAFD6',
    visualMode: 'dilute',
    shortSummary: 'Cuka dan air bercampur sempurna sehingga keasaman cuka menjadi lebih encer.',
    observation: [
      'Kedua cairan langsung menyatu tanpa membentuk lapisan.',
      'Warna campuran terlihat lebih pucat dan jernih merata.',
      'Aroma masam cuka menjadi lebih lembut karena konsentrasinya turun.',
    ],
    equation: 'CH₃COOH(aq) + H₂O(l) → Larutan CH₃COOH lebih encer',
    explanation:
      'Cuka dan air sama-sama bersifat polar sehingga mudah saling melarutkan (miscible). Proses ini disebut pengenceran dan termasuk perubahan fisika: tidak ada zat baru yang terbentuk, hanya jumlah partikel asam per volume yang berkurang sehingga pH naik mendekati netral.',
    funFact:
      'Cuka yang dijual di dapur sebenarnya sudah merupakan larutan asam asetat 5% yang diencerkan dengan 95% air!',
    callouts: [
      { y: 196, title: 'Cuka + Air', detail: 'Bercampur rata • Lebih encer', bg: '#E7F1FD', border: '#75A3DF', text: '#2C568F' },
    ],
    chemiMood: 'happy',
    chemiLine: 'Keren! Eksperimen bebasmu berhasil — cuka tercampur rata dan menjadi lebih encer di dalam air.',
  },
  {
    id: 'cuka_garam',
    pair: ['cuka', 'garam'],
    featured: false,
    title: 'Cuka + Garam',
    badge: 'Perubahan Fisika',
    badgeClass: 'badge-mint',
    reactionType: 'Pelarutan Garam dalam Larutan Asam',
    resultColor: '#C5D8C0',
    visualMode: 'dissolve',
    shortSummary: 'Garam dapur larut dalam cuka tanpa menghasilkan gelembung gas.',
    observation: [
      'Kristal garam perlahan menghilang setelah diaduk.',
      'Tidak muncul gelembung gas maupun busa seperti saat dengan baking soda.',
      'Campuran menjadi cairan jernih terasa masam dan asin.',
    ],
    equation: 'NaCl(s) + CH₃COOH(aq) → Na⁺(aq) + Cl⁻(aq) + CH₃COOH(aq)',
    explanation:
      'Karena cuka dapur sebagian besar berisi air (±95%), ion Na⁺ dan Cl⁻ dari garam tetap dapat larut dengan baik. Namun tidak terjadi reaksi kimia hebat karena garam dapur (NaCl) bersifat netral — berbeda dari baking soda yang bersifat basa.',
    funFact:
      'Campuran cuka dan garam sering dipakai sebagai pembersih alami untuk mengkilapkan benda berbahan tembaga atau kuningan!',
    callouts: [
      { y: 196, title: 'Cuka + Garam', detail: 'Garam larut rata • Tanpa busa', bg: '#EAF8F1', border: '#57B892', text: '#1F6E52' },
    ],
    chemiMood: 'happy',
    chemiLine: 'Bagus! Garamnya larut tanpa busa karena garam bersifat netral, tidak bereaksi seperti baking soda.',
  },
  {
    id: 'cuka_minyak',
    pair: ['cuka', 'minyak'],
    featured: false,
    title: 'Cuka + Minyak',
    badge: 'Tidak Bercampur',
    badgeClass: 'badge-cream',
    reactionType: 'Campuran Heterogen (2 Lapisan Vinaigrette)',
    resultColor: '#FFB899',
    secondaryColor: '#FFD94D',
    bottomLabel: 'CUKA (Lebih Berat)',
    topLabel: 'MINYAK (Ringan)',
    visualMode: 'layers',
    shortSummary: 'Minyak mengapung di atas cuka membentuk dua lapisan terpisah.',
    observation: [
      'Saat dikocok kuat, terbentuk butiran minyak sementara (emulsi sesaat).',
      'Saat didiamkan, minyak kembali naik ke bagian atas gelas.',
      'Terlihat batas jelas antara lapisan kuning minyak dan cuka di bawah.',
    ],
    equation: 'Tidak terjadi reaksi kimia (Cuka polar ≠ Minyak nonpolar)',
    explanation:
      'Cuka berbasis air sehingga bersifat polar, sedangkan minyak bersifat nonpolar. Karena berbeda kepolaran dan massa jenis minyak lebih kecil daripada cuka, keduanya tidak menyatu permanen dan membentuk dua lapisan terpisah.',
    funFact:
      'Ini adalah prinsip saus salad klasik (vinaigrette) — koki mengocok minyak dan cuka tepat sebelum disajikan!',
    callouts: [
      { y: 170, title: 'Minyak Goreng', detail: 'Tidak bercampur • Lebih ringan', bg: '#FFF6D1', border: '#E0B424', text: '#7D5500' },
      { y: 226, title: 'Cuka', detail: 'Tidak bercampur • Lebih berat', bg: '#FFEDE3', border: '#DF8B63', text: '#91421E' },
    ],
    chemiMood: 'curious',
    chemiLine: 'Aha! Seperti saus salad, minyak dan cuka selalu memisah jadi dua lapisan saat didiamkan!',
  },
  {
    id: 'baking_soda_air',
    pair: ['air', 'baking_soda'],
    featured: false,
    title: 'Baking Soda + Air',
    badge: 'Larutan Basa',
    badgeClass: 'badge-lavender',
    reactionType: 'Pelarutan Sebagian (Membentuk Larutan Basa Lemah)',
    resultColor: '#C2C7F2',
    visualMode: 'cloudy',
    shortSummary: 'Baking soda larut membentuk cairan agak keruh yang bersifat basa lemah.',
    observation: [
      'Sebagian besar bubuk baking soda larut setelah diaduk.',
      'Cairan terlihat sedikit keruh keunguan-putih jika jumlah bubuk cukup banyak.',
      'Larutan terasa agak licin dan tidak menghasilkan banyak gas.',
    ],
    equation: 'NaHCO₃(s) + H₂O(l) ⇌ Na⁺(aq) + HCO₃⁻(aq) (pH ≈ 8,4)',
    explanation:
      'Natrium bikarbonat (baking soda) larut cukup baik di dalam air dan menghasilkan larutan basa lemah (pH sekitar 8,4). Jika diuji dengan kertas lakmus merah, larutan ini akan mengubah warna lakmus merah menjadi biru!',
    funFact:
      'Larutan baking soda sering dipakai untuk menyerap bau tidak sedap di kulkas dan membersihkan permukaan dapur.',
    callouts: [
      { y: 196, title: 'Baking Soda + Air', detail: 'Larut sebagian • Basa lemah', bg: '#F2ECFD', border: '#9675DF', text: '#563B99' },
    ],
    chemiMood: 'proud',
    chemiLine: 'Eksperimen keren! Larutan ini bersifat basa lemah — cocok juga untuk uji kertas lakmus!',
  },
  {
    id: 'baking_soda_garam',
    pair: ['baking_soda', 'garam'],
    featured: false,
    title: 'Baking Soda + Garam',
    badge: 'Campuran Padat',
    badgeClass: 'badge-lavender',
    reactionType: 'Campuran Heterogen Zat Padat',
    resultColor: '#D6CCF5',
    secondaryColor: '#98E8CE',
    visualMode: 'solid_mix',
    shortSummary: 'Dua bubuk padat bercampur secara fisik tanpa terjadi reaksi kimia.',
    observation: [
      'Bubuk baking soda dan kristal garam saling bercampur di dasar gelas.',
      'Tidak ada perubahan warna, bau, panas, maupun gelembung gas.',
      'Secara mikroskopis, butiran kedua zat tetap terpisah dan bisa dikenali.',
    ],
    equation: 'Tidak terjadi reaksi kimia (padatan kering tanpa pelarut)',
    explanation:
      'Karena kedua bahan berbentuk zat padat kering dan tidak ada pelarut (seperti air) maupun zat asam (seperti cuka), ion-ionnya tidak bergerak bebas sehingga tidak terjadi reaksi kimia. Ini hanyalah campuran fisik zat padat.',
    funFact:
      'Dalam pembuatan roti atau kue, garam dan baking soda sering diayak bersama dalam keadaan kering sebelum dicampur bahan cair.',
    callouts: [
      { y: 224, title: 'Baking Soda + Garam', detail: 'Campuran padat • Tidak bereaksi', bg: '#F2ECFD', border: '#9675DF', text: '#563B99' },
    ],
    chemiMood: 'curious',
    chemiLine: 'Wah, tidak bereaksi ya! Zat padat kering butuh air atau asam untuk mulai bereaksi.',
  },
  {
    id: 'baking_soda_minyak',
    pair: ['baking_soda', 'minyak'],
    featured: false,
    title: 'Baking Soda + Minyak',
    badge: 'Tidak Larut',
    badgeClass: 'badge-cream',
    reactionType: 'Suspensi & Endapan (Polar dalam Nonpolar)',
    resultColor: '#FFE173',
    secondaryColor: '#C7B0F2',
    visualMode: 'suspension',
    shortSummary: 'Bubuk baking soda tidak larut dalam minyak dan mengendap di dasar gelas.',
    observation: [
      'Saat diaduk, bubuk melayang sebentar di dalam minyak (suspensi).',
      'Saat didiamkan, butiran baking soda turun membentuk endapan di dasar.',
      'Tidak muncul gelembung gas karena tidak ada air maupun asam.',
    ],
    equation: 'Tidak terjadi reaksi kimia (NaHCO₃ ionik/polar ≠ Minyak nonpolar)',
    explanation:
      'Baking soda adalah senyawa ionik yang menyukai pelarut polar seperti air, sedangkan minyak adalah cairan nonpolar. Akibatnya, minyak tidak mampu melarutkan baking soda sehingga bubuk tersebut mengendap di bagian bawah.',
    funFact:
      'Prinsip ini juga menjelaskan mengapa garam dan gula sulit larut di dalam minyak goreng dibandingkan di dalam air.',
    callouts: [
      { y: 176, title: 'Minyak Goreng', detail: 'Tidak melarutkan • Lebih ringan', bg: '#FFF6D1', border: '#E0B424', text: '#7D5500' },
      { y: 234, title: 'Baking Soda', detail: 'Mengendap • Lebih berat', bg: '#F2ECFD', border: '#9675DF', text: '#563B99' },
    ],
    chemiMood: 'curious',
    chemiLine: 'Lihat di dasar gelas! Baking soda mengendap karena tidak bisa larut dalam minyak.',
  },
  {
    id: 'garam_minyak',
    pair: ['garam', 'minyak'],
    featured: false,
    title: 'Garam + Minyak',
    badge: 'Tidak Larut',
    badgeClass: 'badge-cream',
    reactionType: 'Suspensi & Endapan Kristal',
    resultColor: '#FFE173',
    secondaryColor: '#7CE0BF',
    visualMode: 'suspension',
    shortSummary: 'Kristal garam tetap utuh dan mengendap di dasar minyak goreng.',
    observation: [
      'Butiran garam tidak menghilang meski diaduk terus-menerus.',
      'Kristal garam cepat tenggelam ke dasar gelas karena massa jenisnya lebih besar.',
      'Minyak tetap jernih kekuningan tanpa berubah rasa menjadi asin.',
    ],
    equation: 'Tidak terjadi reaksi kimia (NaCl ionik ≠ Minyak nonpolar)',
    explanation:
      'Minyak goreng bersifat nonpolar sehingga tidak memiliki kutub bermuatan yang bisa menarik ion Na⁺ dan Cl⁻ dari kristal garam. Karena itu garam tidak larut dan mengendap di dasar gelas akibat gaya gravitasi dan massa jenis yang lebih besar.',
    funFact:
      'Kalau kamu membumbui gorengan, garam lebih baik ditambahkan di permukaan makanan atau di air marinasi agar mudah meresap!',
    callouts: [
      { y: 176, title: 'Minyak Goreng', detail: 'Tidak melarutkan • Lebih ringan', bg: '#FFF6D1', border: '#E0B424', text: '#7D5500' },
      { y: 234, title: 'Garam Dapur', detail: 'Mengendap • Lebih berat', bg: '#EAF8F1', border: '#48C29C', text: '#1F6E52' },
    ],
    chemiMood: 'thinking',
    chemiLine: 'Menarik kan? Garam langsung larut di air, tapi di minyak tetap mengendap utuh di dasar!',
  },
];

export function findMixingResult(selectedIds) {
  if (selectedIds.length < 2) return null;
  const sorted = [...selectedIds].sort().join('|');
  return MIXING_EXPERIMENTS.find((exp) => [...exp.pair].sort().join('|') === sorted) || null;
}

export function getIngredientById(id) {
  return INGREDIENTS.find((item) => item.id === id) || null;
}
