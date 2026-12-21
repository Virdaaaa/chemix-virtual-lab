import React from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, XCircle, FlaskConical, Beaker, Trophy } from 'lucide-react';
import ChemiMascot from '../components/ChemiMascot';

export default function ResultPage({ resultData, onNavigate }) {
  if (!resultData) {
    return (
      <div className="card fade-in" style={{ textAlign: 'center', padding: '44px 24px', maxWidth: 640, margin: '24px auto' }}>
        <ChemiMascot mood="curious" size={132} />
        <h2 style={{ marginTop: 14 }}>Belum Ada Hasil untuk Ditampilkan</h2>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 22px' }}>
          Lakukan salah satu eksperimen atau kerjakan Tantangan Kimia terlebih dahulu agar ringkasan hasilmu muncul di sini.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => onNavigate('lab-selection')}>
          Kembali ke Pilih Laboratorium
        </button>
      </div>
    );
  }

  // ============== HASIL KUIS ==============
  if (resultData.type === 'quiz') {
    const { score, correctAnswers, totalQuestions, playerName, review = [] } = resultData.payload;
    const isGreat = score >= 80;
    const isMid = score >= 60 && score < 80;

    return (
      <div className="fade-in" style={{ display: 'grid', gap: 22 }}>
        <section className="result-hero">
          <span className="badge badge-mint">
            <Trophy size={14} /> Hasil Tantangan Kimia
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
            <ChemiMascot mood={isGreat ? 'proud' : isMid ? 'happy' : 'thinking'} size={130} />
          </div>
          <h1 style={{ marginTop: 6 }}>
            {isGreat
              ? `Luar Biasa, ${playerName}!`
              : isMid
                ? `Bagus Sekali, ${playerName}!`
                : `Terus Semangat, ${playerName}!`}
          </h1>
          <div className="score-circle">
            <span className="score-value">{score}</span>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)' }}>SKOR AKHIR</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '1rem' }}>
            Kamu menjawab benar <strong>{correctAnswers}</strong> dari <strong>{totalQuestions}</strong> soal.
          </p>
          <p style={{ maxWidth: 620, margin: '8px auto 0', color: 'var(--text-muted)' }}>
            {isGreat
              ? 'Pemahamanmu tentang perubahan fisika-kimia dan uji asam-basa dengan kertas lakmus sangat mantap!'
              : isMid
                ? 'Kamu sudah memahami sebagian besar konsep kimia. Baca ulang ulasan di bawah untuk makin jago!'
                : 'Jangan khawatir, belajar sains dimulai dari mencoba! Ulas penjelasan CHEMI dan coba ulang eksperimennya.'}
          </p>
          <div className="lab-controls" style={{ marginTop: 22 }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('quiz')}>
              <RotateCcw size={17} /> Ulangi Kuis
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('lab-selection')}>
              <ArrowLeft size={17} /> Kembali ke Laboratorium
            </button>
          </div>
        </section>

        <section className="card">
          <h2 style={{ marginBottom: 14 }}>Ringkasan &amp; Pembahasan Jawaban</h2>
          <div className="review-list">
            {review.map((item, idx) => (
              <div key={item.questionId || idx} className={`review-item ${item.correct ? 'ok' : 'err'}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 6 }}>
                  <strong style={{ fontSize: '0.96rem' }}>
                    {idx + 1}. {item.questionText}
                  </strong>
                  <span className={`badge ${item.correct ? 'badge-mint' : 'badge-pink'}`} style={{ flexShrink: 0 }}>
                    {item.correct ? (
                      <><CheckCircle2 size={14} /> Benar</>
                    ) : (
                      <><XCircle size={14} /> Belum Tepat</>
                    )}
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  Jawabanmu: <strong>{item.selectedKey}. {item.selectedText}</strong>
                  {!item.correct && (
                    <> • Kunci benar: <strong style={{ color: 'var(--mint-dark)' }}>{item.correctOptionKey}. {item.correctOptionText}</strong></>
                  )}
                </div>
                <div style={{ fontSize: '0.88rem', background: 'var(--butter-cream-light)', padding: '8px 12px', borderRadius: 10 }}>
                  <strong>Penjelasan:</strong> {item.explanation}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ============== HASIL LAB PENCAMPURAN ==============
  if (resultData.type === 'mixing') {
    const exp = resultData.payload;
    return (
      <div className="fade-in" style={{ display: 'grid', gap: 22 }}>
        <section className="result-hero">
          <span className="badge badge-blue">
            <FlaskConical size={14} /> Laporan Lab Pencampuran
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
            <ChemiMascot mood={exp.chemiMood || 'proud'} size={130} />
          </div>
          <h1 style={{ marginTop: 8 }}>{exp.title}</h1>
          <span className={`badge ${exp.badgeClass}`} style={{ marginTop: 10, fontSize: '0.88rem' }}>
            {exp.reactionType}
          </span>
          <p style={{ maxWidth: 660, margin: '14px auto 0', fontSize: '1.02rem', fontWeight: 600 }}>
            {exp.shortSummary}
          </p>
          <div className="lab-controls" style={{ marginTop: 22 }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('mixing-lab')}>
              <RotateCcw size={17} /> Coba Campuran Lain
            </button>
            <button type="button" className="btn btn-lavender" onClick={() => onNavigate('acid-base-lab')}>
              Lanjut ke Uji Lakmus
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('lab-selection')}>
              <ArrowLeft size={17} /> Pilih Lab
            </button>
          </div>
        </section>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
          <section className="card">
            <h3 style={{ marginBottom: 10 }}>Hasil Pengamatan</h3>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
              {exp.observation.map((obs, i) => (
                <li key={i}>{obs}</li>
              ))}
            </ul>
            <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 12, background: 'var(--baby-blue-light)', fontWeight: 700, fontSize: '0.9rem' }}>
              Persamaan / Keterangan: {exp.equation}
            </div>
          </section>

          <section className="card">
            <h3 style={{ marginBottom: 10 }}>Penjelasan Ilmiah</h3>
            <p style={{ marginBottom: 12 }}>{exp.explanation}</p>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--butter-cream-light)', border: '1.5px solid var(--butter-cream)' }}>
              <strong><Sparkles size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Tahukah Kamu?</strong>{' '}
              {exp.funFact}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ============== HASIL PERUBAHAN FISIKA & KIMIA ==============
  if (resultData.type === 'changes') {
    const { items = [], totalAvailable = 13 } = resultData.payload;
    const correctCount = items.filter((item) => item.correct).length;
    const fisikaCount = items.filter((item) => item.type === 'fisika').length;
    const kimiaCount = items.filter((item) => item.type === 'kimia').length;
    const pct = items.length > 0 ? Math.round((correctCount / items.length) * 100) : 0;

    return (
      <div className="fade-in" style={{ display: 'grid', gap: 22 }}>
        <section className="result-hero">
          <span className="badge badge-blue">
            <Sparkles size={14} /> Laporan Perubahan Fisika &amp; Kimia
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
            <ChemiMascot mood={pct >= 80 ? 'proud' : pct >= 55 ? 'happy' : 'thinking'} size={130} />
          </div>
          <h1 style={{ marginTop: 8 }}>Ringkasan Klasifikasi Perubahan Zat</h1>
          <div className="score-circle">
            <span className="score-value">{pct}%</span>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-muted)' }}>AKURASI</span>
          </div>
          <p style={{ maxWidth: 640, margin: '0 auto 14px', color: 'var(--text-muted)', fontWeight: 700 }}>
            Kamu menyelesaikan <strong>{items.length}</strong> dari <strong>{totalAvailable}</strong> peristiwa
            dengan <strong>{correctCount}</strong> tebakan tepat!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span className="badge badge-blue">Fisika: {fisikaCount}</span>
            <span className="badge badge-pink">Kimia: {kimiaCount}</span>
          </div>
          <div className="lab-controls" style={{ marginTop: 22 }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('changes-lab')}>
              <RotateCcw size={17} /> Ulangi Simulasi
            </button>
            <button type="button" className="btn btn-lavender" onClick={() => onNavigate('acid-base-lab')}>
              Lanjut ke Uji Lakmus
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('lab-selection')}>
              <ArrowLeft size={17} /> Pilih Lab
            </button>
          </div>
        </section>

        <section className="card">
          <h2 style={{ marginBottom: 14 }}>Rincian &amp; Penjelasan Setiap Peristiwa</h2>
          <div className="review-list">
            {items.map((item, idx) => (
              <div key={item.id || idx} className={`review-item ${item.correct ? 'ok' : 'err'}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 6 }}>
                  <strong>
                    {item.emoji} {idx + 1}. {item.title}
                  </strong>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className={`badge ${item.type === 'fisika' ? 'badge-blue' : 'badge-pink'}`}>
                      {item.label}
                    </span>
                    <span className={`badge ${item.correct ? 'badge-mint' : 'badge-cream'}`}>
                      {item.correct ? 'Tepat' : 'Coba Lagi'}
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  Proses: <strong>{item.processLine}</strong>
                </div>
                <div style={{ fontSize: '0.88rem', background: 'var(--butter-cream-light)', padding: '8px 12px', borderRadius: 10 }}>
                  {item.explanation}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h3 style={{ marginBottom: 10 }}>Kesimpulan Cepat: Fisika vs Kimia</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--baby-blue-light)' }}>
              <strong style={{ color: 'var(--baby-blue-dark)' }}>Perubahan Fisika</strong>
              <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
                <strong>Tidak menghasilkan zat baru</strong> — hanya berubah wujud, bentuk, ukuran, atau larut sementara.
              </p>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--cotton-pink-light)' }}>
              <strong style={{ color: 'var(--cotton-pink-dark)' }}>Perubahan Kimia</strong>
              <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
                <strong>Menghasilkan zat baru</strong> dengan sifat berbeda (umumnya berubah warna, bau, suhu, atau timbul gas) dan sulit dikembalikan semula.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ============== HASIL DETEKTOR ASAM & BASA (KERTAS LAKMUS) ==============
  const { testedSolutions = [], totalAvailable = 9 } = resultData.payload;
  const countAsam = testedSolutions.filter((s) => s.category === 'asam').length;
  const countBasa = testedSolutions.filter((s) => s.category === 'basa').length;
  const countNetral = testedSolutions.filter((s) => s.category === 'netral').length;

  return (
    <div className="fade-in" style={{ display: 'grid', gap: 22 }}>
      <section className="result-hero">
        <span className="badge badge-lavender">
          <Beaker size={14} /> Laporan Uji Kertas Lakmus
        </span>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
          <ChemiMascot mood="proud" size={130} />
        </div>
        <h1 style={{ marginTop: 8 }}>Ringkasan Detektor Asam &amp; Basa</h1>
        <p style={{ maxWidth: 660, margin: '8px auto 16px', color: 'var(--text-muted)', fontWeight: 700 }}>
          Kamu telah menguji <strong>{testedSolutions.length}</strong> dari <strong>{totalAvailable}</strong> larutan
          menggunakan kertas lakmus merah dan biru!
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span className="badge badge-pink">Asam: {countAsam}</span>
          <span className="badge badge-blue">Basa: {countBasa}</span>
          <span className="badge badge-mint">Netral: {countNetral}</span>
        </div>

        <div className="lab-controls" style={{ marginTop: 22 }}>
          <button type="button" className="btn btn-lavender" onClick={() => onNavigate('acid-base-lab')}>
            <RotateCcw size={17} /> Uji Larutan Lagi
          </button>
          <button type="button" className="btn btn-mint" onClick={() => onNavigate('quiz')}>
            Lanjut ke Kuis Kimia
          </button>
          <button type="button" className="btn btn-soft" onClick={() => onNavigate('lab-selection')}>
            <ArrowLeft size={17} /> Pilih Lab
          </button>
        </div>
      </section>

      <section className="card" style={{ overflowX: 'auto' }}>
        <h2 style={{ marginBottom: 14 }}>Tabel Hasil Pengujian Kertas Lakmus</h2>
        <table className="result-table">
          <thead>
            <tr>
              <th>Larutan</th>
              <th>Lakmus Merah</th>
              <th>Lakmus Biru</th>
              <th>Sifat</th>
              <th>Zat Utama</th>
            </tr>
          </thead>
          <tbody>
            {testedSolutions.map((sol) => (
              <tr key={sol.id}>
                <td><strong>{sol.emoji} {sol.name}</strong></td>
                <td>
                  <span className={`litmus-pill ${sol.redPaperResult}`}>{sol.redPaperText}</span>
                </td>
                <td>
                  <span className={`litmus-pill ${sol.bluePaperResult}`}>{sol.bluePaperText}</span>
                </td>
                <td>
                  <span className={`badge ${sol.category === 'asam' ? 'badge-pink' : sol.category === 'basa' ? 'badge-blue' : 'badge-mint'}`}>
                    {sol.label} ({sol.phApprox})
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{sol.keyIngredient}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h3 style={{ marginBottom: 10 }}>Kesimpulan Pembelajaran Asam &amp; Basa</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--cotton-pink-light)' }}>
            <strong style={{ color: 'var(--cotton-pink-dark)' }}>Sifat Asam</strong>
            <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
              Lakmus <strong>biru → merah</strong>, lakmus <strong>merah tetap merah</strong>. Contoh: cuka, larutan lemon, larutan jeruk.
            </p>
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--baby-blue-light)' }}>
            <strong style={{ color: 'var(--baby-blue-dark)' }}>Sifat Basa</strong>
            <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
              Lakmus <strong>merah → biru</strong>, lakmus <strong>biru tetap biru</strong>. Contoh: air sabun detergen, sabun mandi, obat maag, shampo, pasta gigi.
            </p>
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--mint-light)' }}>
            <strong style={{ color: 'var(--mint-dark)' }}>Sifat Netral</strong>
            <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
              <strong>Kedua kertas lakmus tidak berubah warna</strong>. Contoh: air murni (pH ≈ 7).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
