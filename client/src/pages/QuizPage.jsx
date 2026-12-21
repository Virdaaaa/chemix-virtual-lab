import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Play, Trophy, XCircle } from 'lucide-react';
import ChemiMascot from '../components/ChemiMascot';
import { api } from '../services/api';

const CATEGORIES = [
  { id: 'semua', label: 'Semua Topik (20 Soal)' },
  { id: 'asam_basa', label: 'Asam & Basa — Lakmus (10 Soal)' },
  { id: 'fisika_kimia', label: 'Perubahan Fisika & Kimia (10 Soal)' },
];

export default function QuizPage({ onNavigate, onShowResult, onToast }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing'
  const [playerName, setPlayerName] = useState('');
  const [category, setCategory] = useState('semua');

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState('');
  const [feedback, setFeedback] = useState(null); // { correct, correctOptionKey, explanation }
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setErrorMsg('');
  }, [category]);

  const startQuiz = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const qs = await api.getQuizQuestions(category, 20);
      if (!qs || qs.length === 0) {
        setErrorMsg('Belum ada soal tersedia pada kategori ini.');
        setLoading(false);
        return;
      }
      setQuestions(qs);
      setCurrentIndex(0);
      setSelectedKey('');
      setFeedback(null);
      setAnswers([]);
      setPhase('playing');
    } catch (err) {
      setErrorMsg(
        `Tidak dapat memuat soal dari backend API (${err.message}). Pastikan server backend berjalan di port 3001.`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = async (optionKey) => {
    if (feedback || loading) return;
    const currentQ = questions[currentIndex];
    setSelectedKey(optionKey);
    setLoading(true);
    try {
      const res = await api.checkQuizAnswer(currentQ.id, optionKey);
      setFeedback(res);
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQ.id,
          selectedKey: optionKey,
          correct: res.correct,
        },
      ]);
    } catch (err) {
      onToast(err.message || 'Gagal memeriksa jawaban.');
      setSelectedKey('');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedKey('');
      setFeedback(null);
      return;
    }

    // Submit & hitung skor akhir di server + simpan ke SQLite
    setLoading(true);
    try {
      const finalResult = await api.submitQuiz({
        playerName: playerName.trim() || 'Peneliti Muda',
        category,
        answers: answers.map((a) => ({
          questionId: a.questionId,
          selectedKey: a.selectedKey,
        })),
      });
      onToast(`Skor ${finalResult.score} berhasil disimpan ke SQLite!`);
      onShowResult({ type: 'quiz', payload: finalResult });
    } catch (err) {
      onToast(err.message || 'Gagal menyimpan hasil kuis.');
    } finally {
      setLoading(false);
    }
  };

  // ============== LAYAR AWAL KUIS ==============
  if (phase === 'intro') {
    return (
      <div className="quiz-container fade-in">
        <button
          type="button"
          className="btn btn-soft btn-sm"
          onClick={() => onNavigate('lab-selection')}
          style={{ alignSelf: 'flex-start' }}
        >
          <ArrowLeft size={15} /> Kembali ke Pilih Lab
        </button>

        <section className="card" style={{ textAlign: 'center', padding: '32px 26px' }}>
          <span className="badge badge-cream">
            <Trophy size={14} /> Tantangan Kimia
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
            <ChemiMascot mood="excited" size={126} />
          </div>
          <h1 className="page-title">Siap Uji Pengetahuan Kimiamu?</h1>
          <p className="page-subtitle" style={{ maxWidth: 520, margin: '8px auto 22px' }}>
            Soal diambil langsung dari database <strong>SQLite</strong>. Setiap jawaban langsung mendapat
            umpan balik &amp; penjelasan ilmiah dari CHEMI!
          </p>

          <div style={{ maxWidth: 420, margin: '0 auto 20px', textAlign: 'left', display: 'grid', gap: 14 }}>
            <label style={{ display: 'grid', gap: 6, fontWeight: 700, fontSize: '0.9rem' }}>
              Nama Panggilan (opsional, tanpa login):
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Contoh: Dinda / Budi"
                maxLength={40}
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--border-soft)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.98rem',
                  color: 'var(--text-dark)',
                  outline: 'none',
                }}
              />
            </label>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>Pilih Kategori Soal:</div>
              <div style={{ display: 'grid', gap: 8 }}>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`option-btn ${category === cat.id ? 'selected' : ''}`}
                    style={{ padding: '11px 15px' }}
                  >
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: category === cat.id ? 'var(--baby-blue-dark)' : 'var(--border-soft)',
                        flexShrink: 0,
                      }}
                    />
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {errorMsg && (
            <div
              className="feedback-box wrong"
              style={{ maxWidth: 500, margin: '0 auto 16px', textAlign: 'left', fontSize: '0.9rem' }}
            >
              <strong>Oops:</strong> {errorMsg}
            </div>
          )}

          <button
            type="button"
            className="btn btn-mint btn-lg"
            onClick={startQuiz}
            disabled={loading}
          >
            <Play size={19} /> {loading ? 'Memuat Soal...' : 'Mulai Kuis Sekarang'}
          </button>
        </section>
      </div>
    );
  }

  // ============== LAYAR SOAL (1 SOAL PER LAYAR) ==============
  const currentQ = questions[currentIndex];
  const progressPct = Math.round(((currentIndex + (feedback ? 1 : 0)) / questions.length) * 100);
  const correctSoFar = answers.filter((a) => a.correct).length;

  return (
    <div className="quiz-container fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <button
          type="button"
          className="btn btn-soft btn-sm"
          onClick={() => setPhase('intro')}
        >
          <ArrowLeft size={15} /> Keluar Kuis
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="badge badge-lavender">
            Soal {currentIndex + 1} / {questions.length}
          </span>
          <span className="badge badge-mint">Benar: {correctSoFar}</span>
        </div>
      </div>

      <div className="quiz-progress-bar" aria-label={`Progres kuis ${progressPct}%`}>
        <div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <section className="card" style={{ padding: '26px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <span className={`badge ${currentQ.category === 'asam_basa' ? 'badge-lavender' : 'badge-blue'}`}>
            {currentQ.category === 'asam_basa' ? 'Asam & Basa (Lakmus)' : 'Perubahan Fisika & Kimia'}
          </span>
          <span className="badge badge-cream" style={{ textTransform: 'capitalize' }}>
            Tingkat: {currentQ.difficulty}
          </span>
        </div>

        <h2 style={{ fontSize: 'clamp(1.15rem, 2.5vw, 1.45rem)', marginBottom: 20 }}>
          {currentQ.questionText}
        </h2>

        <div className="option-list">
          {currentQ.options.map((opt) => {
            let cls = 'option-btn';
            if (feedback) {
              if (opt.key === feedback.correctOptionKey) cls += ' correct';
              else if (opt.key === selectedKey && !feedback.correct) cls += ' wrong';
            } else if (opt.key === selectedKey) {
              cls += ' selected';
            }

            return (
              <button
                key={opt.key}
                type="button"
                className={cls}
                disabled={Boolean(feedback) || loading}
                onClick={() => handleSelectOption(opt.key)}
              >
                <span className="option-key">{opt.key}</span>
                <span style={{ flex: 1 }}>{opt.text}</span>
                {feedback && opt.key === feedback.correctOptionKey && (
                  <CheckCircle2 size={20} color="#1f6e52" />
                )}
                {feedback && opt.key === selectedKey && !feedback.correct && (
                  <XCircle size={20} color="#b03a57" />
                )}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className={`feedback-box ${feedback.correct ? 'correct' : 'wrong'}`} style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <ChemiMascot mood={feedback.correct ? 'excited' : 'oops'} size={66} />
              <div>
                <h4 style={{ color: feedback.correct ? 'var(--mint-dark)' : 'var(--cotton-pink-dark)' }}>
                  {feedback.correct
                    ? 'Hebat! Jawabanmu Benar!'
                    : `Kurang Tepat — Kunci Jawaban: ${feedback.correctOptionKey}`}
                </h4>
                <p style={{ fontSize: '0.92rem', marginTop: 4 }}>{feedback.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {feedback && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNext}
              disabled={loading}
            >
              {currentIndex + 1 < questions.length ? (
                <>Soal Berikutnya <ArrowRight size={18} /></>
              ) : (
                <>Lihat Skor Akhir <Trophy size={18} /></>
              )}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
