import React from 'react';
import { ArrowRight, Beaker, FlaskConical, Sparkles, Trophy, BookOpen, ShieldCheck } from 'lucide-react';
import ChemiMascot from '../components/ChemiMascot';

export default function LandingPage({ onNavigate }) {
  return (
    <div className="fade-in">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div>
          <span className="badge badge-lavender">
            <Sparkles size={14} /> Laboratorium Kimia Virtual Interaktif
          </span>
          <h1 className="hero-title">
            Belajar Kimia Jadi Seru di <span className="highlight-blue">CHEM</span>
            <span className="highlight-pink">IX</span>!
          </h1>
          <p className="hero-subtitle">
            <strong>Mix, Explore &amp; Discover!</strong> Amati <strong>perubahan fisika &amp; kimia</strong>{' '}
            di sekitar kita, uji larutan sehari-hari memakai <strong>kertas lakmus merah &amp; biru</strong>,
            dan taklukkan kuis kimia seru bersama <strong>CHEMI</strong> — langsung dari browser, aman tanpa bahan berbahaya.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('lab-selection')}
            >
              Mulai Eksperimen <ArrowRight size={20} />
            </button>
            <button
              type="button"
              className="btn btn-soft btn-lg"
              onClick={() => onNavigate('acid-base-lab')}
            >
              Coba Uji Lakmus
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 22, color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 700 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={17} color="#48ab85" /> 100% Aman &amp; Virtual
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <BookOpen size={17} color="#5b8fe0" /> Materi IPA SMP
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={17} color="#8f6fdc" /> Tanpa Login
            </span>
          </div>
        </div>

        <div className="hero-visual-card">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
            <ChemiMascot mood="excited" size={178} />
          </div>
          <div className="chemi-speech" style={{ textAlign: 'left', marginBottom: 14 }}>
            <strong>CHEMI:</strong> “Halo, ilmuwan muda! Siap menyelidiki perubahan fisika &amp; kimia,
            menguji asam-basa dengan kertas lakmus, dan meraih skor tertinggi?”
          </div>
          <div className="hero-stats-strip">
            <div className="hero-stat-pill">
              <span>13</span>
              Peristiwa Fisika &amp; Kimia
            </div>
            <div className="hero-stat-pill">
              <span>9</span>
              Larutan Uji Lakmus
            </div>
            <div className="hero-stat-pill">
              <span>20</span>
              Soal Kuis
            </div>
          </div>
        </div>
      </section>

      {/* PREVIEW 3 FITUR */}
      <section style={{ padding: '26px 0 42px' }}>
        <div className="section-header">
          <span className="badge badge-blue">Fitur Utama CHEMIX</span>
          <h2>Tiga Zona Seru untuk Bereksperimen</h2>
          <p>Pilih aktivitas favoritmu dan pelajari konsep sains melalui simulasi visual interaktif.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card blue-theme">
            <div className="icon-circle" style={{ background: '#ffffff' }}>
              <FlaskConical size={28} color="#2f5fa1" />
            </div>
            <h3>Perubahan Fisika &amp; Kimia</h3>
            <p style={{ color: 'var(--text-muted)', flex: 1 }}>
              Praktikkan langsung <strong>13 peristiwa sehari-hari</strong> — kupas apel, nyalakan lilin,
              masak nasi rice cooker, gergaji kayu, hingga besi berkarat dan fermentasi!
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onNavigate('changes-lab')}
            >
              Mulai Simulasi <ArrowRight size={16} />
            </button>
          </article>

          <article className="feature-card lavender-theme">
            <div className="icon-circle" style={{ background: '#ffffff' }}>
              <Beaker size={28} color="#5f459e" />
            </div>
            <h3>Detektor Asam &amp; Basa</h3>
            <p style={{ color: 'var(--text-muted)', flex: 1 }}>
              Uji 9 larutan sehari-hari — mulai dari cuka, lemon, jeruk, obat maag, sabun, shampo, hingga pasta gigi
              memakai <strong>kertas lakmus merah &amp; biru</strong>!
            </p>
            <button
              type="button"
              className="btn btn-lavender btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onNavigate('acid-base-lab')}
            >
              Mulai Uji <ArrowRight size={16} />
            </button>
          </article>

          <article className="feature-card cream-theme">
            <div className="icon-circle" style={{ background: '#ffffff' }}>
              <Trophy size={28} color="#8e5f08" />
            </div>
            <h3>Tantangan Kimia</h3>
            <p style={{ color: 'var(--text-muted)', flex: 1 }}>
              Jawab kuis pilihan ganda satu soal per layar dengan umpan balik langsung, penjelasan ilmiah,
              dan skor akhir yang tersimpan otomatis di database SQLite.
            </p>
            <button
              type="button"
              className="btn btn-cream btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onNavigate('quiz')}
            >
              Main Kuis <ArrowRight size={16} />
            </button>
          </article>
        </div>
      </section>

      {/* CARA KERJA */}
      <section style={{ padding: '20px 0 36px' }}>
        <div className="section-header">
          <span className="badge badge-mint">Cara Kerja</span>
          <h2>Empat Langkah Mudah Belajar di CHEMIX</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--baby-blue-light)', color: 'var(--baby-blue-dark)' }}>
              1
            </div>
            <h4>Pilih Laboratorium</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 6 }}>
              Tentukan ingin menjelajahi perubahan fisika-kimia, uji kertas lakmus, atau ikut kuis.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--lavender-light)', color: 'var(--lavender-dark)' }}>
              2
            </div>
            <h4>Lakukan Aksi</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 6 }}>
              Geser simulasi perubahan zat, tebak klasifikasinya, dan celupkan kertas lakmus.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--cotton-pink-light)', color: 'var(--cotton-pink-dark)' }}>
              3
            </div>
            <h4>Amati Perubahan</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 6 }}>
              Lihat es mencair, besi berkarat, apel kecokelatan, atau perubahan warna lakmus secara langsung.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--mint-light)', color: 'var(--mint-dark)' }}>
              4
            </div>
            <h4>Pahami Konsep</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 6 }}>
              Baca penjelasan ilmiah bersama CHEMI dan cek ringkasan di Halaman Hasil.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
