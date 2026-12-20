const { getDb, getDbPath } = require('./database');

const SEED_QUESTIONS = [
  // ==================== 10 SOAL ASAM & BASA (KERTAS LAKMUS) ====================
  {
    category: 'asam_basa',
    difficulty: 'mudah',
    question_text: 'Apa yang terjadi pada kertas lakmus biru ketika dicelupkan ke dalam larutan cuka?',
    explanation: 'Cuka mengandung asam asetat (CH₃COOH) sehingga bersifat asam. Larutan asam mengubah kertas lakmus biru menjadi merah, sedangkan lakmus merah tetap merah.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Berubah warna menjadi merah' },
      { key: 'B', text: 'Tetap berwarna biru' },
      { key: 'C', text: 'Berubah warna menjadi hijau' },
      { key: 'D', text: 'Berubah warna menjadi kuning' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'mudah',
    question_text: 'Jika kertas lakmus merah dicelupkan ke dalam air sabun detergen, warna kertas akan menjadi...',
    explanation: 'Air sabun detergen bersifat basa. Ciri utama larutan basa adalah mengubah kertas lakmus merah menjadi biru, sedangkan lakmus biru tetap biru.',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Tetap merah' },
      { key: 'B', text: 'Berubah menjadi biru' },
      { key: 'C', text: 'Menjadi tidak berwarna' },
      { key: 'D', text: 'Berubah menjadi oranye' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'sedang',
    question_text: 'Siti menguji obat maag dengan kertas lakmus merah dan biru. Hasil yang tepat adalah...',
    explanation: 'Obat maag mengandung zat basa lemah (seperti magnesium hidroksida) untuk menetralkan kelebihan asam lambung. Lakmus merah berubah menjadi biru dan lakmus biru tetap biru.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Lakmus merah tetap merah, lakmus biru menjadi merah' },
      { key: 'B', text: 'Kedua kertas lakmus berubah menjadi merah' },
      { key: 'C', text: 'Lakmus merah menjadi biru, lakmus biru tetap biru' },
      { key: 'D', text: 'Kedua kertas lakmus tidak berubah warna' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'mudah',
    question_text: 'Pasangan bahan sehari-hari di bawah ini yang keduanya bersifat ASAM adalah...',
    explanation: 'Larutan lemon dan larutan jeruk sama-sama mengandung asam sitrat sehingga bersifat asam. Sementara sabun mandi, pasta gigi, dan detergen umumnya bersifat basa.',
    correct_option_key: 'D',
    options: [
      { key: 'A', text: 'Air sabun mandi dan larutan pasta gigi' },
      { key: 'B', text: 'Obat maag dan cuka' },
      { key: 'C', text: 'Air sabun detergen dan larutan jeruk' },
      { key: 'D', text: 'Larutan lemon dan larutan jeruk' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'sedang',
    question_text: 'Mengapa kertas lakmus merah dan biru sama-sama tidak berubah warna dalam air murni?',
    explanation: 'Air murni (H₂O) bersifat netral (pH sekitar 7) karena konsentrasi ion H⁺ dan OH⁻ seimbang. Zat netral tidak mengubah warna kertas lakmus merah maupun biru.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Karena air murni bersifat netral (pH sekitar 7)' },
      { key: 'B', text: 'Karena air murni tidak bisa membasahi kertas lakmus' },
      { key: 'C', text: 'Karena air murni bersifat sangat asam' },
      { key: 'D', text: 'Karena kertas lakmus rusak saat terkena air' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'sedang',
    question_text: 'Larutan pasta gigi bersifat basa ringan. Mengapa sifat ini bermanfaat bagi kesehatan gigi?',
    explanation: 'Bakteri di mulut menghasilkan asam dari sisa makanan yang dapat merusak email gigi. Pasta gigi yang bersifat basa ringan membantu menetralkan asam tersebut.',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Karena dapat menambah kadar asam di mulut' },
      { key: 'B', text: 'Karena dapat menetralkan asam penyebab gigi berlubang' },
      { key: 'C', text: 'Karena membuat kertas lakmus biru menjadi merah' },
      { key: 'D', text: 'Karena pasta gigi tidak larut dalam air' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'mudah',
    question_text: 'Ketika larutan jeruk diuji menggunakan kertas lakmus merah, hasil yang tampak adalah...',
    explanation: 'Larutan jeruk mengandung asam sitrat dan asam askorbat (vitamin C) sehingga bersifat asam. Pada larutan asam, kertas lakmus merah akan tetap berwarna merah.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Kertas lakmus merah tetap merah' },
      { key: 'B', text: 'Kertas lakmus merah berubah menjadi biru' },
      { key: 'C', text: 'Kertas lakmus merah berubah menjadi ungu tua' },
      { key: 'D', text: 'Kertas lakmus merah menjadi putih pucat' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'sedang',
    question_text: 'Seorang siswa mencelupkan kertas lakmus merah ke dalam larutan sabun mandi. Karena sabun mandi bersifat basa, maka...',
    explanation: 'Sabun mandi dibuat melalui reaksi saponifikasi (lemak + basa), sehingga larutannya bersifat basa dan mengubah kertas lakmus merah menjadi biru.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Warnanya tetap merah karena sabun tidak bereaksi' },
      { key: 'B', text: 'Warnanya berubah menjadi kuning bening' },
      { key: 'C', text: 'Bagian yang tercelup berubah menjadi biru' },
      { key: 'D', text: 'Kertas langsung hancur membentuk busa gas CO₂' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'sedang',
    question_text: 'Dalam praktikum IPA SMP, larutan shampo umumnya diuji sebagai basa ringan. Manakah pernyataan yang benar?',
    explanation: 'Sebagai basa ringan, larutan shampo mengubah kertas lakmus merah menjadi biru dan membiarkan kertas lakmus biru tetap biru (meski beberapa produk modern ber-pH mendekati netral).',
    correct_option_key: 'D',
    options: [
      { key: 'A', text: 'Lakmus biru berubah menjadi merah' },
      { key: 'B', text: 'Lakmus merah tetap merah dan lakmus biru berubah merah' },
      { key: 'C', text: 'Larutan shampo memiliki pH di bawah 3' },
      { key: 'D', text: 'Lakmus merah berubah biru dan lakmus biru tetap biru' },
    ],
  },
  {
    category: 'asam_basa',
    difficulty: 'sulit',
    question_text: 'Zat manakah di bawah ini yang memiliki pH paling rendah (paling asam) di antara pilihan berikut?',
    explanation: 'Larutan lemon memiliki perkiraan pH ≈ 2,3 sehingga paling asam dibandingkan jeruk (≈ 3,5), air murni (≈ 7,0), dan air sabun detergen (≈ 10,5).',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Larutan jeruk (pH ≈ 3,5)' },
      { key: 'B', text: 'Larutan lemon (pH ≈ 2,3)' },
      { key: 'C', text: 'Air murni (pH ≈ 7,0)' },
      { key: 'D', text: 'Air sabun detergen (pH ≈ 10,5)' },
    ],
  },

  // ==================== 10 SOAL PENCAMPURAN ZAT ====================
  {
    category: 'pencampuran',
    difficulty: 'mudah',
    question_text: 'Gas apa yang terbentuk dan menyebabkan gelembung busa saat cuka dicampur dengan baking soda?',
    explanation: 'Reaksi antara asam asetat (cuka) dan natrium bikarbonat (baking soda) menghasilkan gas karbon dioksida (CO₂), air, dan natrium asetat. Gelembung busa tersebut adalah gas CO₂.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Gas oksigen (O₂)' },
      { key: 'B', text: 'Gas nitrogen (N₂)' },
      { key: 'C', text: 'Gas karbon dioksida (CO₂)' },
      { key: 'D', text: 'Gas helium (He)' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'mudah',
    question_text: 'Saat garam dapur dicampurkan dan diaduk ke dalam air, garam terlihat menghilang. Perubahan ini disebut...',
    explanation: 'Garam dapur larut merata di dalam air membentuk campuran homogen (larutan). Ini adalah perubahan fisika karena tidak membentuk zat baru dan garam dapat diperoleh kembali melalui penguapan.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Pelarutan (membentuk campuran homogen)' },
      { key: 'B', text: 'Pembakaran (menghasilkan abu dan api)' },
      { key: 'C', text: 'Pengendapan (membentuk lapisan minyak)' },
      { key: 'D', text: 'Netralisasi asam dan basa' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'sedang',
    question_text: 'Mengapa minyak selalu berada di lapisan atas ketika dicampurkan dengan air?',
    explanation: 'Minyak tidak larut dalam air karena perbedaan kepolaran (air polar, minyak nonpolar). Minyak mengapung di atas karena massa jenis minyak lebih kecil daripada air.',
    correct_option_key: 'D',
    options: [
      { key: 'A', text: 'Karena minyak memiliki rasa yang berbeda' },
      { key: 'B', text: 'Karena minyak bereaksi menghasilkan gas' },
      { key: 'C', text: 'Karena massa jenis minyak lebih besar daripada air' },
      { key: 'D', text: 'Karena tidak bercampur dan massa jenis minyak lebih kecil daripada air' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'sulit',
    question_text: 'Dari tiga eksperimen utama di Lab Pencampuran, manakah yang merupakan reaksi kimia karena menghasilkan zat baru?',
    explanation: 'Cuka + baking soda adalah reaksi kimia karena menghasilkan zat baru berupa gas CO₂, air, dan garam natrium asetat. Garam + air dan air + minyak hanya perubahan fisika.',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Garam + Air' },
      { key: 'B', text: 'Cuka + Baking Soda' },
      { key: 'C', text: 'Air + Minyak' },
      { key: 'D', text: 'Ketiganya merupakan reaksi kimia' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'mudah',
    question_text: 'Apa yang terjadi ketika cuka dicampurkan dengan air putih biasa?',
    explanation: 'Cuka dan air sama-sama polar sehingga bercampur sempurna (homogen). Proses ini disebut pengenceran dan membuat tingkat keasaman cuka menjadi lebih rendah.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Bercampur sempurna dan keasaman cuka menjadi lebih encer' },
      { key: 'B', text: 'Terbentuk dua lapisan terpisah seperti minyak dan air' },
      { key: 'C', text: 'Terbentuk banyak busa gas karbon dioksida' },
      { key: 'D', text: 'Cuka berubah menjadi bubuk putih' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'sedang',
    question_text: 'Mengapa garam dapur tetap bisa larut saat dimasukkan ke dalam cuka dapur, tetapi tidak menghasilkan busa?',
    explanation: 'Cuka dapur mengandung sekitar 95% air sehingga dapat melarutkan garam. Tidak ada busa karena garam dapur (NaCl) bersifat netral, tidak bereaksi dengan asam seperti baking soda.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Karena garam bersifat basa kuat' },
      { key: 'B', text: 'Karena cuka hanya berisi minyak murni' },
      { key: 'C', text: 'Karena cuka mengandung banyak air dan garam bersifat netral' },
      { key: 'D', text: 'Karena garam langsung menguap saat terkena cuka' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'sedang',
    question_text: 'Campuran cuka dan minyak goreng sering dipakai sebagai saus salad (vinaigrette). Setelah didiamkan, campuran ini akan...',
    explanation: 'Cuka berbasis air (polar) sedangkan minyak bersifat nonpolar, sehingga setelah didiamkan minyak kembali memisah dan mengapung di lapisan atas cuka.',
    correct_option_key: 'D',
    options: [
      { key: 'A', text: 'Membeku menjadi padatan putih' },
      { key: 'B', text: 'Menghasilkan gas berbau manis' },
      { key: 'C', text: 'Menyatu permanen menjadi larutan jernih' },
      { key: 'D', text: 'Memisah menjadi dua lapisan dengan minyak di atas cuka' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'sedang',
    question_text: 'Ketika baking soda dilarutkan dalam air murni, sifat larutan yang terbentuk adalah...',
    explanation: 'Baking soda (natrium bikarbonat, NaHCO₃) larut dalam air membentuk larutan basa lemah (pH ≈ 8,4) yang terasa agak licin dan agak keruh jika berlebih.',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Asam kuat dengan pH di bawah 2' },
      { key: 'B', text: 'Basa lemah dengan pH sekitar 8,4' },
      { key: 'C', text: 'Campuran gas berwarna kuning' },
      { key: 'D', text: 'Endapan minyak di permukaan air' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'mudah',
    question_text: 'Mengapa bubuk baking soda dan kristal garam dapur yang dicampur kering tidak bereaksi kimia?',
    explanation: 'Pada keadaan padat kering tanpa pelarut (air) atau zat asam (cuka), partikel-partikel zat tidak bergerak bebas sehingga tidak terjadi reaksi kimia — hanya campuran fisik zat padat.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Karena keduanya berbentuk zat padat kering tanpa pelarut atau asam' },
      { key: 'B', text: 'Karena garam dapat menyerap seluruh panas' },
      { key: 'C', text: 'Karena kedua bahan tersebut sebenarnya sama persis' },
      { key: 'D', text: 'Karena suhunya harus di bawah 0°C agar bereaksi' },
    ],
  },
  {
    category: 'pencampuran',
    difficulty: 'sulit',
    question_text: 'Apa yang terjadi saat kristal garam dapur atau baking soda dimasukkan ke dalam minyak goreng?',
    explanation: 'Minyak goreng bersifat nonpolar sehingga tidak mampu melarutkan zat ionik/polar seperti garam dapur maupun baking soda. Akibatnya, butiran padat tersebut tetap utuh dan mengendap di dasar gelas.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Langsung larut sempurna tanpa sisa' },
      { key: 'B', text: 'Bereaksi cepat menghasilkan gas oksigen' },
      { key: 'C', text: 'Tidak larut dan mengendap di dasar gelas' },
      { key: 'D', text: 'Berubah menjadi air murni' },
    ],
  },
];

function seedDatabase({ force = false } = {}) {
  const db = getDb();
  const countRow = db.prepare('SELECT COUNT(*) as total FROM quiz_questions').get();

  if (countRow.total > 0 && !force) {
    return { seeded: false, total: countRow.total, dbPath: getDbPath() };
  }

  db.exec('BEGIN TRANSACTION');
  try {
    if (force) {
      db.exec('DELETE FROM quiz_options');
      db.exec('DELETE FROM quiz_questions');
    }

    const insertQuestion = db.prepare(`
      INSERT INTO quiz_questions (category, difficulty, question_text, explanation, correct_option_key)
      VALUES (?, ?, ?, ?, ?)
    `);

    const insertOption = db.prepare(`
      INSERT INTO quiz_options (question_id, option_key, option_text)
      VALUES (?, ?, ?)
    `);

    for (const q of SEED_QUESTIONS) {
      const result = insertQuestion.run(
        q.category,
        q.difficulty,
        q.question_text,
        q.explanation,
        q.correct_option_key
      );
      const questionId = result.lastInsertRowid;

      for (const opt of q.options) {
        insertOption.run(questionId, opt.key, opt.text);
      }
    }

    db.exec('COMMIT');
    return { seeded: true, total: SEED_QUESTIONS.length, dbPath: getDbPath() };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

if (require.main === module) {
  require('dotenv').config();
  const force = process.argv.includes('--force');
  const res = seedDatabase({ force });
  console.log(
    res.seeded
      ? `Database berhasil di-seed dengan ${res.total} soal (${res.dbPath})`
      : `Database sudah memiliki ${res.total} soal. Gunakan --force untuk reset (${res.dbPath})`
  );
}

module.exports = { seedDatabase, SEED_QUESTIONS };
