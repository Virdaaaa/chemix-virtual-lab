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

  // ==================== 10 SOAL PERUBAHAN FISIKA & KIMIA ====================
  {
    category: 'fisika_kimia',
    difficulty: 'mudah',
    question_text: 'Es batu yang mencair di ruangan terbuka atau air yang membeku di freezer termasuk perubahan fisika karena...',
    explanation: 'Pada es mencair dan air membeku hanya terjadi perubahan wujud (padat ↔ cair). Tidak ada zat baru yang terbentuk karena rumus kimianya tetap H₂O.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Hanya berubah wujud dan tidak membentuk zat baru' },
      { key: 'B', text: 'Menghasilkan gas karbon dioksida' },
      { key: 'C', text: 'Tidak dapat kembali ke wujud semula' },
      { key: 'D', text: 'Menghasilkan abu dan arang hitam' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'mudah',
    question_text: 'Kapur barus di dalam lemari pakaian lama-kelamaan mengecil dan habis tanpa mencair terlebih dahulu. Peristiwa ini disebut...',
    explanation: 'Perubahan wujud langsung dari padat menjadi gas disebut menyublim. Karena tidak menghasilkan zat baru, menyublim termasuk perubahan fisika.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Pembakaran (perubahan kimia)' },
      { key: 'B', text: 'Fermentasi (perubahan kimia)' },
      { key: 'C', text: 'Menyublim (perubahan fisika)' },
      { key: 'D', text: 'Perkaratan (perubahan kimia)' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'sedang',
    question_text: 'Saat lilin dinyalakan, batang lilin meleleh menjadi cair lalu membeku kembali ketika api dimatikan. Pelelehan lilin ini termasuk...',
    explanation: 'Lilin yang meleleh hanya berubah wujud dari padat menjadi cair dan dapat membeku kembali tanpa membentuk zat baru, sehingga pelelehan lilin termasuk perubahan fisika.',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Perubahan kimia karena menghasilkan zat baru' },
      { key: 'B', text: 'Perubahan fisika karena hanya berubah wujud dan membeku lagi' },
      { key: 'C', text: 'Fermentasi akibat bantuan mikroorganisme' },
      { key: 'D', text: 'Perkaratan karena terkena air hujan' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'mudah',
    question_text: 'Manakah perbandingan yang TEPAT mengenai pengolahan kayu di bawah ini?',
    explanation: 'Kayu dipotong dan dirakit jadi kursi hanya mengubah bentuk dan ukuran (perubahan fisika). Sedangkan kayu dibakar menghasilkan zat baru berupa arang, abu, dan asap (perubahan kimia).',
    correct_option_key: 'D',
    options: [
      { key: 'A', text: 'Kayu jadi kursi = kimia, kayu dibakar = fisika' },
      { key: 'B', text: 'Keduanya merupakan perubahan fisika' },
      { key: 'C', text: 'Keduanya merupakan perubahan kimia' },
      { key: 'D', text: 'Kayu jadi kursi = fisika, kayu dibakar = kimia' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'mudah',
    question_text: 'Beras yang ditumbuk menjadi tepung dan gula yang dilarutkan dalam air keduanya merupakan perubahan fisika karena...',
    explanation: 'Menumbuk beras hanya memperkecil ukuran butiran, dan melarutkan gula hanya menyebarkan partikelnya di air. Sifat asli zat tetap sama dan tidak terbentuk zat baru.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Tidak terbentuk zat baru dan sifat asli zat tetap sama' },
      { key: 'B', text: 'Terjadi reaksi oksidasi dengan oksigen di udara' },
      { key: 'C', text: 'Mengubah rasa dan bau secara permanen oleh bakteri' },
      { key: 'D', text: 'Menghasilkan api, cahaya, dan asap tebal' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'sedang',
    question_text: 'Beras mentah yang dimasak menggunakan rice cooker berubah menjadi nasi pulen yang harum dan tidak bisa kembali menjadi beras mentah. Peristiwa ini adalah...',
    explanation: 'Saat dimasak dengan air dan panas di rice cooker, pati dalam beras mengalami perubahan struktur kimia (gelatinisasi) sehingga sifat tekstur, aroma, dan rasanya berubah permanen — termasuk perubahan kimia.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Perubahan fisika karena air hanya menguap' },
      { key: 'B', text: 'Perubahan fisika karena warna beras tetap putih' },
      { key: 'C', text: 'Perubahan kimia karena terbentuk zat baru yang tidak dapat balik' },
      { key: 'D', text: 'Pengkristalan karena didinginkan oleh rice cooker' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'sedang',
    question_text: 'Dua zat utama yang menyebabkan paku besi berkarat saat dibiarkan di ruang terbuka adalah...',
    explanation: 'Perkaratan besi adalah reaksi kimia antara besi (Fe) dengan oksigen (O₂) dan air (H₂O) yang membentuk zat baru berupa karat (besi oksida) berwarna cokelat rapuh.',
    correct_option_key: 'B',
    options: [
      { key: 'A', text: 'Nitrogen dan cahaya lampu' },
      { key: 'B', text: 'Oksigen (O₂) dan air (H₂O)' },
      { key: 'C', text: 'Garam dapur dan minyak goreng' },
      { key: 'D', text: 'Kapur barus dan es batu' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'mudah',
    question_text: 'Singkong menjadi tape, kedelai menjadi tempe, dan susu menjadi yogurt/keju adalah contoh perubahan kimia melalui proses...',
    explanation: 'Fermentasi adalah perubahan kimia yang dibantu mikroorganisme baik (ragi, jamur Rhizopus, bakteri asam laktat) yang mengubah zat asal menjadi zat baru dengan rasa, bau, dan tekstur berbeda.',
    correct_option_key: 'D',
    options: [
      { key: 'A', text: 'Penguapan' },
      { key: 'B', text: 'Penyubliman' },
      { key: 'C', text: 'Pelarutan' },
      { key: 'D', text: 'Fermentasi' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'sedang',
    question_text: 'Mengapa irisan buah apel berubah warna menjadi kecokelatan beberapa saat setelah dikupas?',
    explanation: 'Bagian dalam apel yang dikupas bereaksi dengan oksigen (O₂) di udara dengan bantuan enzim alami apel (reaksi oksidasi), sehingga menghasilkan zat baru berwarna cokelat.',
    correct_option_key: 'A',
    options: [
      { key: 'A', text: 'Karena bereaksi secara kimia dengan oksigen (O₂) di udara' },
      { key: 'B', text: 'Karena air di dalam apel langsung membeku' },
      { key: 'C', text: 'Karena apel mengalami penyubliman seperti kapur barus' },
      { key: 'D', text: 'Karena gula di dalam apel larut sempurna' },
    ],
  },
  {
    category: 'fisika_kimia',
    difficulty: 'sulit',
    question_text: 'Pasangan peristiwa sehari-hari di bawah ini yang keduanya merupakan PERUBAHAN KIMIA adalah...',
    explanation: 'Buah/makanan membusuk (nasi basi) dan kertas dibakar jadi abu keduanya menghasilkan zat baru dengan sifat berbeda dan tidak bisa kembali semula. Air menguap, es mencair, dan kopi digiling adalah perubahan fisika.',
    correct_option_key: 'C',
    options: [
      { key: 'A', text: 'Air menguap dan es batu mencair' },
      { key: 'B', text: 'Biji kopi digiling dan kapur barus menyublim' },
      { key: 'C', text: 'Nasi basi membusuk dan kertas dibakar jadi abu' },
      { key: 'D', text: 'Gula dilarutkan dalam air dan kayu dirakit jadi meja' },
    ],
  },
];

function seedDatabase({ force = false } = {}) {
  const db = getDb();
  const countRow = db.prepare('SELECT COUNT(*) as total FROM quiz_questions').get();
  const oldRow = db
    .prepare("SELECT COUNT(*) as total FROM quiz_questions WHERE category = 'pencampuran'")
    .get();

  const shouldReseed = force || countRow.total === 0 || oldRow.total > 0;
  if (!shouldReseed) {
    return { seeded: false, total: countRow.total, dbPath: getDbPath() };
  }

  db.exec('BEGIN TRANSACTION');
  try {
    if (force || oldRow.total > 0) {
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
