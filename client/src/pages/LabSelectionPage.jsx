import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Beaker, FlaskConical, Trophy, Clock, History, Trash2 } from 'lucide-react';
import ChemiMascot from '../components/ChemiMascot';
import { api } from '../services/api';
import { FEATURES } from '../config/features';

export default function LabSelectionPage({ onNavigate, onToast }) {
  const [recentExperiments, setRecentExperiments] = useState([]);
  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [dbOnline, setDbOnline] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteAgreed, setDeleteAgreed] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([api.getExperimentHistory(4), api.getQuizResults(4)])
      .then(([expData, quizData]) => {
        if (!active) return;
        setRecentExperiments(expData || []);
        setRecentQuizzes(quizData || []);
        setDbOnline(true);
      })
      .catch(() => {
        if (!active) return;
        setDbOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!showDeleteModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !isDeleting) {
        setShowDeleteModal(false);
        setDeleteAgreed(false);
        setDeleteError('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showDeleteModal, isDeleting]);

  const openDeleteModal = () => {
    setDeleteAgreed(false);
    setDeleteError('');
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setShowDeleteModal(false);
    setDeleteAgreed(false);
    setDeleteError('');
  };

  const handleConfirmDeleteAll = async () => {
    if (!deleteAgreed || isDeleting) return;
    setIsDeleting(true);
    setDeleteError('');
    try {
      const res = await api.clearQuizResults();
      setRecentQuizzes([]);
      setShowDeleteModal(false);
      setDeleteAgreed(false);
      onToast?.(`Berhasil menghapus ${res.deletedCount} skor kuis dari SQLite.`);
    } catch (err) {
      setDeleteError(err.message || 'Gagal menghapus skor kuis. Pastikan backend aktif.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <span className="badge badge-blue">Pilih Laboratorium</span>
          <h1 className="page-title" style={{ marginTop: 6 }}>Mau Bereksperimen Apa Hari Ini?</h1>
          <p className="page-subtitle">
            Pilih salah satu laboratorium virtual di bawah ini untuk mulai mengeksplorasi sains.
          </p>
        </div>
        <span className={`badge ${dbOnline ? 'badge-mint' : 'badge-cream'}`}>
          {dbOnline ? '● Backend & SQLite Aktif' : '● Mode Offline (API belum aktif)'}
        </span>
      </div>

      {/* CHEMI Helper */}
      <div className="chemi-bubble-box" style={{ marginBottom: 24 }}>
        <ChemiMascot mood="happy" size={86} />
        <div className="chemi-speech">
          <strong>Tips CHEMI:</strong> Cobalah <em>Perubahan Fisika &amp; Kimia</em> dan <em>Detektor Asam &amp; Basa</em> terlebih dahulu,
          lalu uji pemahamanmu di <em>Tantangan Kimia</em>!
        </div>
      </div>

      {/* KARTU UTAMA */}
      <div className="feature-grid" style={{ marginBottom: 32 }}>
        <article className="feature-card blue-theme">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="icon-circle" style={{ background: '#ffffff' }}>
              <FlaskConical size={30} color="#2f5fa1" />
            </div>
            <span className="badge badge-blue">13 Peristiwa</span>
          </div>
          <h3>Perubahan Fisika &amp; Kimia</h3>
          <p style={{ color: 'var(--text-muted)', flex: 1 }}>
            Ikut langsung bereksperimen — <strong>kupas apel, nyalakan lilin, masak nasi, gergaji kayu</strong>,
            lalu tebak klasifikasinya dan mainkan <strong>Tantangan Klasifikasi Cepat</strong>!
          </p>
          <ul style={{ margin: '0 0 8px', paddingLeft: 18, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <li>7 Fisika: es, uap, larut, tumbuk, kayu, kapur barus, lilin</li>
            <li>6 Kimia: bakar, fermentasi, karat, busuk, apel, nasi</li>
            <li>Dilengkapi ciri-ciri &amp; penjelasan ilmiah</li>
          </ul>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('changes-lab')}
          >
            Mulai Perubahan Zat <ArrowRight size={18} />
          </button>
        </article>

        {FEATURES.SHOW_MIXING_LAB && (
          <article className="feature-card cream-theme">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="icon-circle" style={{ background: '#ffffff' }}>
                <FlaskConical size={30} color="#8e5f08" />
              </div>
              <span className="badge badge-cream">10 Kombinasi</span>
            </div>
            <h3>Lab Pencampuran</h3>
            <p style={{ color: 'var(--text-muted)', flex: 1 }}>
              Gabungkan bebas 2 bahan kimia di gelas kimia, seret botol untuk menuang, tahan untuk mencampur,
              lalu pelajari apakah terjadi reaksi kimia atau perubahan fisika!
            </p>
            <button
              type="button"
              className="btn btn-cream"
              onClick={() => onNavigate('mixing-lab')}
            >
              Masuk Lab Pencampuran <ArrowRight size={18} />
            </button>
          </article>
        )}

        <article className="feature-card lavender-theme">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="icon-circle" style={{ background: '#ffffff' }}>
              <Beaker size={30} color="#5f459e" />
            </div>
            <span className="badge badge-lavender">9 Larutan</span>
          </div>
          <h3>Detektor Asam &amp; Basa</h3>
          <p style={{ color: 'var(--text-muted)', flex: 1 }}>
            Celupkan <strong>kertas lakmus merah &amp; biru</strong> ke dalam larutan sehari-hari untuk
            menentukan sifat asam, basa, atau netral lengkap dengan penjelasannya!
          </p>
          <ul style={{ margin: '0 0 8px', paddingLeft: 18, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <li>Cuka, Lemon, Jeruk &amp; Air Murni</li>
            <li>Sabun Detergen, Sabun Mandi &amp; Shampo</li>
            <li>Obat Maag &amp; Pasta Gigi</li>
          </ul>
          <button
            type="button"
            className="btn btn-lavender"
            onClick={() => onNavigate('acid-base-lab')}
          >
            Masuk Uji Lakmus <ArrowRight size={18} />
          </button>
        </article>

        <article className="feature-card mint-theme">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="icon-circle" style={{ background: '#ffffff' }}>
              <Trophy size={30} color="#1f6e52" />
            </div>
            <span className="badge badge-mint">Skor SQLite</span>
          </div>
          <h3>Tantangan Kimia</h3>
          <p style={{ color: 'var(--text-muted)', flex: 1 }}>
            Kuis interaktif pilihan ganda seputar <strong>perubahan fisika &amp; kimia</strong> serta <strong>uji kertas lakmus</strong>.
            Lihat penjelasan di setiap jawaban dan kumpulkan nilai terbaikmu!
          </p>
          <ul style={{ margin: '0 0 8px', paddingLeft: 18, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <li>1 soal per layar fokus &amp; jelas</li>
            <li>Umpan balik &amp; penjelasan instan</li>
            <li>Skor tersimpan di database</li>
          </ul>
          <button
            type="button"
            className="btn btn-mint"
            onClick={() => onNavigate('quiz')}
          >
            Mulai Tantangan <ArrowRight size={18} />
          </button>
        </article>
      </div>

      {/* RIWAYAT SINGKAT DARI DATABASE */}
      {(recentExperiments.length > 0 || recentQuizzes.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
          <section className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <History size={20} color="#2f5fa1" /> Eksperimen Terakhir
            </h3>
            {recentExperiments.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>Belum ada eksperimen yang dicatat.</p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {recentExperiments.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background:
                        item.labType === 'litmus'
                          ? 'var(--lavender-light)'
                          : item.labType === 'changes'
                            ? 'var(--butter-cream-light)'
                            : 'var(--baby-blue-light)',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.resultSummary}</div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={20} color="#1f6e52" /> Skor Kuis Terbaru
              </h3>
              {recentQuizzes.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={openDeleteModal}
                  style={{
                    background: 'var(--cotton-pink-light)',
                    color: 'var(--cotton-pink-dark)',
                    border: '1.5px solid var(--cotton-pink)',
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                  }}
                >
                  <Trash2 size={14} /> Hapus Semua
                </button>
              )}
            </div>
            {recentQuizzes.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>Belum ada skor kuis yang tersimpan.</p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {recentQuizzes.map((q) => (
                  <div
                    key={q.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--mint-light)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{q.playerName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Benar {q.correctAnswers}/{q.totalQuestions}
                      </div>
                    </div>
                    <span className="badge badge-mint" style={{ fontSize: '0.92rem' }}>
                      {q.score}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS SEMUA SKOR KUIS */}
      {showDeleteModal &&
        createPortal(
          <div
            className="modal-overlay"
            onClick={closeDeleteModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-quiz-title"
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                <ChemiMascot mood="oops" size={96} />
              </div>
              <h2 id="delete-quiz-title" style={{ marginBottom: 8 }}>
                Hapus Semua Skor Kuis?
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Tindakan ini akan menghapus <strong>seluruh riwayat skor kuis terbaru</strong> yang
                tersimpan di database SQLite dan <strong>tidak dapat dibatalkan</strong>. Soal kuis
                (20 soal) dan riwayat eksperimen tidak ikut terhapus.
              </p>

              <label className="confirm-check-label">
                <input
                  type="checkbox"
                  checked={deleteAgreed}
                  onChange={(e) => setDeleteAgreed(e.target.checked)}
                  disabled={isDeleting}
                />
                <span>
                  Saya setuju dan yakin ingin menghapus semua skor kuis secara permanen.
                </span>
              </label>

              {deleteError && (
                <div
                  className="feedback-box wrong"
                  style={{ marginBottom: 14, fontSize: '0.86rem', textAlign: 'left', padding: '10px 12px' }}
                >
                  {deleteError}
                </div>
              )}

              <div className="lab-controls">
                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={closeDeleteModal}
                  disabled={isDeleting}
                >
                  Batal
                </button>
                <button
                  type="button"
                  className="btn btn-pink"
                  onClick={handleConfirmDeleteAll}
                  disabled={!deleteAgreed || isDeleting}
                >
                  <Trash2 size={16} /> {isDeleting ? 'Menghapus...' : 'Ya, Hapus Semua'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
