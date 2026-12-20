import React, { useState, useCallback } from 'react';
import { ArrowLeft, CheckCircle2, FileText, RotateCcw, Sparkles, Hand, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import { LITMUS_SOLUTIONS, getSolutionById } from '../data/litmusData';
import LitmusLabSVG, { HOME_POS, DIPPED_POS } from '../components/lab/LitmusLabSVG';
import ChemiMascot from '../components/ChemiMascot';
import { api } from '../services/api';

const makeInitialPositions = () => ({
  red: { ...HOME_POS.red },
  blue: { ...HOME_POS.blue },
});

export default function AcidBaseLabPage({ onNavigate, onShowResult, onToast }) {
  const [selectedSolutionId, setSelectedSolutionId] = useState(LITMUS_SOLUTIONS[0].id);
  const [dippedMap, setDippedMap] = useState({}); // { [solId]: { red: bool, blue: bool } }
  const [positions, setPositions] = useState(makeInitialPositions);
  const [wetDepth, setWetDepth] = useState({ red: 0, blue: 0 });
  const [loggedIds, setLoggedIds] = useState({});

  const solution = getSolutionById(selectedSolutionId);
  const currentTest = dippedMap[solution.id] || { red: false, blue: false };
  const hasAnyTest = currentTest.red || currentTest.blue;

  const testedSolutionsList = LITMUS_SOLUTIONS.filter((sol) => {
    const t = dippedMap[sol.id];
    return t && (t.red || t.blue);
  });

  const handleSelectSolution = (id) => {
    setSelectedSolutionId(id);
    // Saat pindah larutan, kertas kembali ke gantungan agar user menarik & mencelup sendiri!
    setPositions(makeInitialPositions());
    setWetDepth({ red: 0, blue: 0 });
  };

  const handleChangePosition = useCallback((color, nextPos) => {
    setPositions((prev) => ({ ...prev, [color]: nextPos }));
  }, []);

  const handleDipContact = useCallback(
    (color, depth) => {
      setWetDepth((prev) => ({
        ...prev,
        [color]: Math.max(prev[color] || 0, depth),
      }));

      setDippedMap((prev) => {
        const prevSol = prev[solution.id] || { red: false, blue: false };
        if (prevSol[color]) return prev;
        const updated = { ...prevSol, [color]: true };
        return { ...prev, [solution.id]: updated };
      });

      const logKey = `${solution.id}_${color}`;
      if (!loggedIds[logKey]) {
        setLoggedIds((prev) => ({ ...prev, [logKey]: true }));
        const colorName = color === 'red' ? 'Lakmus Merah' : 'Lakmus Biru';
        const resText = color === 'red' ? solution.redPaperText : solution.bluePaperText;
        onToast(`${colorName} dicelup: ${resText} (${solution.label})`);

        api
          .logExperiment({
            labType: 'litmus',
            experimentKey: `litmus_${solution.id}`,
            title: `Uji Lakmus: ${solution.name}`,
            resultSummary: `${solution.label} (${solution.phApprox}) — Merah: ${solution.redPaperText}, Biru: ${solution.bluePaperText}`,
          })
          .catch(() => {});
      }
    },
    [solution, loggedIds, onToast]
  );

  const handleDipAllButton = () => {
    setPositions({ red: { ...DIPPED_POS.red }, blue: { ...DIPPED_POS.blue } });
    handleDipContact('red', 48);
    handleDipContact('blue', 48);
  };

  const handleLiftPaper = () => {
    setPositions(makeInitialPositions());
  };

  const handleRetrySolution = () => {
    setPositions(makeInitialPositions());
    setWetDepth({ red: 0, blue: 0 });
    setDippedMap((prev) => {
      const next = { ...prev };
      delete next[solution.id];
      return next;
    });
    setLoggedIds((prev) => {
      const next = { ...prev };
      delete next[`${solution.id}_red`];
      delete next[`${solution.id}_blue`];
      return next;
    });
  };

  const handleResetAll = () => {
    setDippedMap({});
    setLoggedIds({});
    setPositions(makeInitialPositions());
    setWetDepth({ red: 0, blue: 0 });
    onToast('Semua catatan pengujian lakmus direset.');
  };

  const openReportPage = () => {
    if (testedSolutionsList.length === 0) {
      onToast('Celupkan minimal 1 kertas lakmus terlebih dahulu!');
      return;
    }
    onShowResult({
      type: 'litmus',
      payload: {
        testedSolutions: testedSolutionsList,
        totalAvailable: LITMUS_SOLUTIONS.length,
      },
    });
  };

  const getChemiGuide = () => {
    if (hasAnyTest) {
      if (solution.category === 'asam') {
        return {
          mood: 'excited',
          text: `${solution.name} bersifat ASAM! Kertas lakmus biru berubah merah, sedangkan lakmus merah tetap merah.`,
        };
      }
      if (solution.category === 'basa') {
        return {
          mood: 'proud',
          text: `${solution.name} bersifat BASA! Kertas lakmus merah berubah biru, sedangkan lakmus biru tetap biru.`,
        };
      }
      return {
        mood: 'curious',
        text: `${solution.name} bersifat NETRAL! Kedua kertas lakmus tidak mengalami perubahan warna.`,
      };
    }
    return {
      mood: 'happy',
      text: `Tarik & celupkan langsung kertas lakmus merah atau biru di atas gelas ke dalam ${solution.name}! Kamu juga bisa menariknya kembali ke atas untuk mengamati hasilnya.`,
    };
  };

  const chemiGuide = getChemiGuide();

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => onNavigate('lab-selection')}
            style={{ marginBottom: 10 }}
          >
            <ArrowLeft size={15} /> Kembali ke Pilih Lab
          </button>
          <h1 className="page-title">Detektor Asam &amp; Basa (Kertas Lakmus)</h1>
          <p className="page-subtitle">
            <strong>Tarik &amp; celupkan sendiri</strong> kertas lakmus merah dan biru ke dalam larutan untuk mengetahui sifat asam, basa, atau netral!
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <span className="badge badge-lavender">
            Diuji: {testedSolutionsList.length}/{LITMUS_SOLUTIONS.length} larutan
          </span>
          <button
            type="button"
            className="btn btn-lavender btn-sm"
            onClick={openReportPage}
          >
            <FileText size={16} /> Laporan Hasil
          </button>
        </div>
      </div>

      <div className="lab-grid">
        {/* SIDEBAR: 9 LARUTAN */}
        <aside className="lab-sidebar">
          <section className="card">
            <h3 style={{ marginBottom: 6 }}>Pilih Larutan Uji</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 12 }}>
              Tersedia larutan asam, basa, dan netral dari kehidupan sehari-hari.
            </p>

            <div className="solution-grid">
              {LITMUS_SOLUTIONS.map((sol) => {
                const isActive = sol.id === solution.id;
                const isTested = Boolean(dippedMap[sol.id]?.red || dippedMap[sol.id]?.blue);
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => handleSelectSolution(sol.id)}
                    className={`ingredient-btn ${isActive ? 'selected' : isTested ? 'tested' : ''}`}
                    style={{ padding: '10px 6px' }}
                    aria-label={`Pilih ${sol.name}`}
                  >
                    <div className="ingredient-dot" style={{ background: sol.liquidColor, width: 34, height: 34 }}>
                      {sol.emoji}
                    </div>
                    <span className="ingredient-label" style={{ fontSize: '0.76rem' }}>
                      {sol.name.replace('Larutan ', '').replace('Air ', '')}
                    </span>
                    {isTested && (
                      <span
                        className={`badge ${sol.category === 'asam' ? 'badge-pink' : sol.category === 'basa' ? 'badge-blue' : 'badge-mint'}`}
                        style={{ fontSize: '0.62rem', padding: '2px 6px' }}
                      >
                        <CheckCircle2 size={10} /> {sol.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: 'var(--cream-white)', border: '1.5px solid var(--border-soft)', fontSize: '0.82rem' }}>
              <strong>Aturan Cepat Lakmus:</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18, color: 'var(--text-muted)' }}>
                <li><strong>Asam:</strong> Biru → Merah, Merah tetap Merah</li>
                <li><strong>Basa:</strong> Merah → Biru, Biru tetap Biru</li>
                <li><strong>Netral:</strong> Keduanya tidak berubah</li>
              </ul>
            </div>
          </section>
        </aside>

        {/* PANGGUNG TARIK & CELUP KERTAS LAKMUS */}
        <section className="lab-stage-card">
          <div className="chemi-bubble-box" style={{ padding: '10px 14px' }}>
            <ChemiMascot mood={chemiGuide.mood} size={74} />
            <div className="chemi-speech" style={{ fontSize: '0.9rem' }}>
              <strong>CHEMI:</strong> {chemiGuide.text}
            </div>
          </div>

          <div className="drop-zone" style={{ minHeight: 375, gap: 6 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
              <span className="badge badge-cream">
                {solution.emoji} {solution.name}
              </span>
              <span className="badge badge-lavender">
                <Hand size={13} /> Tarik kertas merah / biru ke dalam cairan!
              </span>
            </div>

            <LitmusLabSVG
              solution={solution}
              positions={positions}
              onChangePosition={handleChangePosition}
              redTested={currentTest.red}
              blueTested={currentTest.blue}
              wetDepth={wetDepth}
              onDipContact={handleDipContact}
            />
          </div>

          {/* Kontrol Pendukung */}
          <div className="lab-controls">
            <button
              type="button"
              className="btn btn-lavender"
              onClick={handleDipAllButton}
            >
              <ArrowDownToLine size={18} /> Celupkan Keduanya (Cepat)
            </button>

            <button
              type="button"
              className="btn btn-soft"
              onClick={handleLiftPaper}
            >
              <ArrowUpFromLine size={17} /> Angkat Kertas
            </button>

            {hasAnyTest && (
              <button type="button" className="btn btn-soft" onClick={handleRetrySolution}>
                Uji Ulang Gelas Ini
              </button>
            )}

            <button type="button" className="btn btn-soft" onClick={handleResetAll}>
              <RotateCcw size={17} /> Reset Semua
            </button>
          </div>

          {/* PENJELASAN HASIL UJI */}
          {hasAnyTest && (
            <div
              className="card fade-in"
              style={{
                borderColor:
                  solution.category === 'asam'
                    ? 'var(--cotton-pink)'
                    : solution.category === 'basa'
                      ? 'var(--baby-blue)'
                      : 'var(--mint)',
                background:
                  solution.category === 'asam'
                    ? 'linear-gradient(135deg, #fff5f8 0%, #ffffff 100%)'
                    : solution.category === 'basa'
                      ? 'linear-gradient(135deg, #f2f7ff 0%, #ffffff 100%)'
                      : 'linear-gradient(135deg, #f2fcf7 0%, #ffffff 100%)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div>
                  <span
                    className={`badge ${
                      solution.category === 'asam'
                        ? 'badge-pink'
                        : solution.category === 'basa'
                          ? 'badge-blue'
                          : 'badge-mint'
                    }`}
                  >
                    Sifat: {solution.label.toUpperCase()} ({solution.phApprox})
                  </span>
                  <h2 style={{ marginTop: 6 }}>{solution.emoji} {solution.name}</h2>
                </div>
                <span className="badge badge-cream">{solution.keyIngredient}</span>
              </div>

              <div style={{ overflowX: 'auto', marginBottom: 12 }}>
                <table className="result-table">
                  <thead>
                    <tr>
                      <th>Kertas Penguji</th>
                      <th>Warna Awal</th>
                      <th>Warna Setelah Dicelup</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentTest.red && (
                      <tr>
                        <td><strong>Kertas Lakmus Merah</strong></td>
                        <td><span className="litmus-pill red">Merah</span></td>
                        <td>
                          <span className={`litmus-pill ${solution.redPaperResult}`}>
                            {solution.redPaperResult === 'red' ? 'Merah' : 'Biru'}
                          </span>
                        </td>
                        <td><strong>{solution.redPaperText}</strong></td>
                      </tr>
                    )}
                    {currentTest.blue && (
                      <tr>
                        <td><strong>Kertas Lakmus Biru</strong></td>
                        <td><span className="litmus-pill blue">Biru</span></td>
                        <td>
                          <span className={`litmus-pill ${solution.bluePaperResult}`}>
                            {solution.bluePaperResult === 'red' ? 'Merah' : 'Biru'}
                          </span>
                        </td>
                        <td><strong>{solution.bluePaperText}</strong></td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p style={{ marginBottom: 10 }}>
                <strong>Penjelasan Ilmiah:</strong> {solution.explanation}
              </p>
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: 'var(--butter-cream-light)',
                  border: '1.5px solid var(--butter-cream)',
                  fontSize: '0.88rem',
                }}
              >
                <Sparkles size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> <strong>Fakta Harian:</strong>{' '}
                {solution.dailyTip}
              </div>
            </div>
          )}

          {/* Ringkasan Mini */}
          {testedSolutionsList.length > 0 && (
            <div className="card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                <h3>Catatan Pengamatan ({testedSolutionsList.length}/{LITMUS_SOLUTIONS.length})</h3>
                <button type="button" className="btn btn-mint btn-sm" onClick={openReportPage}>
                  Lihat Ringkasan Lengkap
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {testedSolutionsList.map((sol) => (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => handleSelectSolution(sol.id)}
                    className={`badge ${sol.category === 'asam' ? 'badge-pink' : sol.category === 'basa' ? 'badge-blue' : 'badge-mint'}`}
                    style={{ cursor: 'pointer', border: 'none' }}
                  >
                    {sol.emoji} {sol.name}: {sol.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
