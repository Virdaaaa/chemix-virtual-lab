import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Hand,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { CHANGE_SCENARIOS, getChangeScenarioById } from '../data/changesData';
import ChangeSceneSVG from '../components/lab/ChangeSceneSVG';
import ChemiMascot from '../components/ChemiMascot';
import { api } from '../services/api';

function shuffleList(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function ChangesLabPage({ onNavigate, onShowResult, onToast }) {
  const [mode, setMode] = useState('explore'); // 'explore' | 'sort'
  const [selectedId, setSelectedId] = useState(CHANGE_SCENARIOS[0].id);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Hands-on interaction state
  const [toolPos, setToolPos] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [actionPulse, setActionPulse] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  // Catatan hasil tebak tiap skenario { [id]: { guess, correct } }
  const [guessedMap, setGuessedMap] = useState({});

  // Mode Tantangan Klasifikasi Cepat
  const [sortQueue, setSortQueue] = useState(() => shuffleList(CHANGE_SCENARIOS));
  const [sortIndex, setSortIndex] = useState(0);
  const [sortFeedback, setSortFeedback] = useState(null);
  const [sortResults, setSortResults] = useState([]);
  const [streak, setStreak] = useState(0);

  const animRef = useRef(null);
  const stageRef = useRef(null);
  const lastPosRef = useRef(null);
  const holdRef = useRef(null);

  const scenario = getChangeScenarioById(selectedId);
  const currentGuess = guessedMap[scenario.id] || null;
  const answeredCount = Object.keys(guessedMap).length;
  const correctCount = Object.values(guessedMap).filter((g) => g.correct).length;
  const handsOnDone = progress >= 95;

  useEffect(() => {
    return () => {
      if (animRef.current) clearInterval(animRef.current);
      if (holdRef.current) clearInterval(holdRef.current);
    };
  }, []);

  const stopAllTimers = () => {
    if (animRef.current) {
      clearInterval(animRef.current);
      animRef.current = null;
    }
    if (holdRef.current) {
      clearInterval(holdRef.current);
      holdRef.current = null;
    }
    setIsPlaying(false);
  };

  const handleSelectScenario = (id) => {
    stopAllTimers();
    setSelectedId(id);
    setProgress(guessedMap[id] ? 100 : 0);
    setTapCount(0);
    setToolPos(null);
    setIsInteracting(false);
    setActionPulse(false);
  };

  const runAutoTo = (targetPct, speedStep = 3.2) => {
    stopAllTimers();
    setIsPlaying(true);
    animRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(targetPct, prev + speedStep);
        if (next >= targetPct) {
          stopAllTimers();
        }
        return Math.round(next);
      });
    }, 45);
  };

  const playFullSimulation = () => {
    if (progress >= 98) {
      setProgress(0);
      setTapCount(0);
      setTimeout(() => runAutoTo(100, 3.4), 30);
    } else {
      runAutoTo(100, 3.4);
    }
  };

  const pulseOnce = () => {
    setActionPulse(true);
    setTimeout(() => setActionPulse(false), 180);
  };

  const triggerTapStep = () => {
    if (progress >= 100) return;
    pulseOnce();
    const target = scenario.tapTarget || 5;
    const nextTap = Math.min(target, tapCount + 1);
    setTapCount(nextTap);
    const nextPct = Math.round((nextTap / target) * 100);
    setProgress(nextPct);
    if (nextPct >= 100) {
      onToast(`Eksperimen ${scenario.shortName} selesai! Sekarang tebak: Fisika atau Kimia?`);
    }
  };

  const startHoldProgress = () => {
    if (progress >= 100 || holdRef.current) return;
    setIsInteracting(true);
    holdRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 3.2);
        if (next >= 100) {
          if (holdRef.current) {
            clearInterval(holdRef.current);
            holdRef.current = null;
          }
          setIsInteracting(false);
          onToast(`Selesai! Sekarang tebak apakah ${scenario.shortName} Fisika atau Kimia.`);
        }
        return Math.round(next);
      });
    }, 45);
  };

  const stopHoldProgress = () => {
    if (holdRef.current) {
      clearInterval(holdRef.current);
      holdRef.current = null;
    }
    setIsInteracting(false);
  };

  // Konversi koordinat layar ke koordinat SVG viewBox (0..380, 0..230)
  const clientToSvgCoords = (clientX, clientY) => {
    const container = stageRef.current;
    if (!container) return { x: 190, y: 115 };
    const svgEl = container.querySelector('svg');
    if (!svgEl) return { x: 190, y: 115 };
    const r = svgEl.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 380;
    const y = ((clientY - r.top) / r.height) * 230;
    return { x, y };
  };

  const handleStagePointerDown = (e) => {
    if (scenario.interactionType === 'tap') {
      triggerTapStep();
      return;
    }
    if (scenario.interactionType === 'cook') {
      if (progress < 5) {
        pulseOnce();
        runAutoTo(100, 2.5);
        onToast('Rice cooker dinyalakan (COOK) — tunggu sampai nasi matang!');
      }
      return;
    }
    if (scenario.interactionType === 'hold') {
      startHoldProgress();
      return;
    }
    if (scenario.interactionType === 'peel' && progress >= 50 && progress < 100) {
      // Tahap 2 apel: oksidasi udara otomatis saat diketuk/dibiarkan
      runAutoTo(100, 2.8);
      onToast('Apel sudah terkupas! Sekarang udara O₂ mengubah warnanya...');
      return;
    }

    const pt = clientToSvgCoords(e.clientX, e.clientY);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsInteracting(true);
    setToolPos(pt);
    lastPosRef.current = pt;
  };

  const handleStagePointerMove = (e) => {
    if (!isInteracting) return;
    if (scenario.interactionType !== 'rub' && scenario.interactionType !== 'peel' && scenario.interactionType !== 'ignite') {
      return;
    }

    const pt = clientToSvgCoords(e.clientX, e.clientY);
    setToolPos(pt);
    const prev = lastPosRef.current || pt;
    const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
    lastPosRef.current = pt;

    if (scenario.interactionType === 'ignite') {
      const targetY = scenario.scene === 'candle_melt' ? 92 : 140;
      const hitFlame = Math.hypot(pt.x - 190, pt.y - targetY) < 42;
      if (hitFlame && progress < 15) {
        setIsInteracting(false);
        setToolPos(null);
        runAutoTo(100, 2.6);
        onToast(
          scenario.scene === 'candle_melt'
            ? 'Sumbu menyala! Amati lilin perlahan meleleh.'
            : 'Api menyala! Amati kayu/kertas berubah menjadi arang & abu.'
        );
      }
      return;
    }

    if (dist > 2 && scenario.interactionType === 'rub') {
      setProgress((curr) => {
        const next = Math.min(100, curr + dist * 0.16);
        if (next >= 100 && curr < 100) {
          onToast(`Berhasil! ${scenario.shortName} selesai dikerjakan.`);
        }
        return Math.round(next);
      });
    }

    if (dist > 2 && scenario.interactionType === 'peel' && progress < 50) {
      setProgress((curr) => {
        const next = Math.min(50, curr + dist * 0.18);
        if (next >= 50 && curr < 50) {
          setIsInteracting(false);
          setToolPos(null);
          runAutoTo(100, 1.9);
          onToast('Apel selesai dikupas! Sekarang lihat reaksi dengan udara O₂...');
        }
        return Math.round(next);
      });
    }
  };

  const handleStagePointerUp = () => {
    stopHoldProgress();
    setIsInteracting(false);
    lastPosRef.current = null;
    if (scenario.interactionType === 'ignite' && progress < 15) {
      setToolPos(null);
    }
  };

  const handlePrimaryAction = () => {
    if (progress >= 98) {
      stopAllTimers();
      setProgress(0);
      setTapCount(0);
      setToolPos(null);
      return;
    }
    if (scenario.interactionType === 'tap') {
      triggerTapStep();
      return;
    }
    if (scenario.interactionType === 'cook') {
      runAutoTo(100, 2.5);
      onToast('Rice cooker memasak beras (COOK → WARM)...');
      return;
    }
    if (scenario.interactionType === 'ignite') {
      runAutoTo(100, 2.6);
      return;
    }
    if (scenario.interactionType === 'peel') {
      if (progress < 50) {
        runAutoTo(50, 3.2);
        onToast('Mengupas apel... setelah selesai, amati oksidasi udara!');
      } else {
        runAutoTo(100, 2.4);
      }
      return;
    }
    playFullSimulation();
  };

  const handleExploreGuess = (guessType) => {
    if (currentGuess) return;
    const isCorrect = guessType === scenario.type;
    setGuessedMap((prev) => ({
      ...prev,
      [scenario.id]: { guess: guessType, correct: isCorrect },
    }));
    if (progress < 100) {
      runAutoTo(100, 3.6);
    }
    onToast(
      isCorrect
        ? `Benar! ${scenario.shortName} adalah ${scenario.label}.`
        : `Hampir tepat! ${scenario.shortName} termasuk ${scenario.label}.`
    );

    api
      .logExperiment({
        labType: 'changes',
        experimentKey: `change_${scenario.id}`,
        title: `Perubahan Zat: ${scenario.shortName}`,
        resultSummary: `${scenario.label} — ${scenario.beforeLabel} → ${scenario.afterLabel}`,
      })
      .catch(() => {});
  };

  const handleRevealAnswer = () => {
    if (currentGuess) return;
    setGuessedMap((prev) => ({
      ...prev,
      [scenario.id]: { guess: scenario.type, correct: true, revealed: true },
    }));
    if (progress < 100) runAutoTo(100, 3.6);
  };

  const handleResetExplore = () => {
    stopAllTimers();
    setGuessedMap({});
    setProgress(0);
    setTapCount(0);
    setToolPos(null);
    onToast('Semua catatan eksplorasi direset.');
  };

  const openReportPage = () => {
    const exploredList = CHANGE_SCENARIOS.filter((s) => Boolean(guessedMap[s.id]));
    if (exploredList.length === 0 && sortResults.length === 0) {
      onToast('Coba tebak minimal 1 peristiwa terlebih dahulu!');
      return;
    }

    const items =
      mode === 'sort' && sortResults.length > 0
        ? sortResults
        : exploredList.map((s) => ({
            id: s.id,
            title: s.title,
            shortName: s.shortName,
            emoji: s.emoji,
            afterEmoji: s.afterEmoji,
            type: s.type,
            label: s.label,
            guess: guessedMap[s.id].guess,
            correct: guessedMap[s.id].correct,
            processLine: s.processLine,
            explanation: s.explanation,
          }));

    onShowResult({
      type: 'changes',
      payload: {
        items,
        totalAvailable: CHANGE_SCENARIOS.length,
        mode,
      },
    });
  };

  // ====== MODE KLASIFIKASI CEPAT ======
  const startSortChallenge = () => {
    stopAllTimers();
    setMode('sort');
    setSortQueue(shuffleList(CHANGE_SCENARIOS));
    setSortIndex(0);
    setSortFeedback(null);
    setSortResults([]);
    setStreak(0);
  };

  const currentSortItem = sortQueue[sortIndex];

  const handleSortAnswer = (guessType) => {
    if (!currentSortItem || sortFeedback) return;
    const isCorrect = guessType === currentSortItem.type;
    setSortFeedback({ guess: guessType, correct: isCorrect });
    setStreak((prev) => (isCorrect ? prev + 1 : 0));
    setSortResults((prev) => [
      ...prev,
      {
        id: currentSortItem.id,
        title: currentSortItem.title,
        shortName: currentSortItem.shortName,
        emoji: currentSortItem.emoji,
        afterEmoji: currentSortItem.afterEmoji,
        type: currentSortItem.type,
        label: currentSortItem.label,
        guess: guessType,
        correct: isCorrect,
        processLine: currentSortItem.processLine,
        explanation: currentSortItem.explanation,
      },
    ]);
  };

  const handleSortNext = () => {
    if (sortIndex + 1 < sortQueue.length) {
      setSortIndex((prev) => prev + 1);
      setSortFeedback(null);
      return;
    }
    openReportPage();
  };

  const getChemiMessage = () => {
    if (currentGuess) {
      if (currentGuess.revealed) {
        return {
          mood: 'happy',
          text: `${scenario.shortName} adalah ${scenario.label}. Baca ciri-ciri dan penjelasannya di bawah ya!`,
        };
      }
      if (currentGuess.correct) {
        return {
          mood: 'excited',
          text: `Hebat! Tebakanmu benar! ${scenario.shortName} memang termasuk ${scenario.label}.`,
        };
      }
      return {
        mood: 'oops',
        text: `Belum tepat — ${scenario.shortName} sebenarnya termasuk ${scenario.label}. Yuk lihat alasannya!`,
      };
    }
    if (handsOnDone) {
      return {
        mood: 'excited',
        text: `Eksperimen selesai! Menurutmu, ${scenario.shortName} ini Perubahan Fisika atau Perubahan Kimia?`,
      };
    }
    return {
      mood: 'curious',
      text: scenario.actionPrompt || `Lakukan aksi untuk melihat perubahan ${scenario.shortName}!`,
    };
  };

  const chemiMsg = getChemiMessage();
  const isTapMode = scenario.interactionType === 'tap';
  const isHoldMode = scenario.interactionType === 'hold';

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
          <h1 className="page-title">Perubahan Fisika &amp; Kimia</h1>
          <p className="page-subtitle">
            Lakukan langsung <strong>13 eksperimen interaktif</strong> (kupas apel, nyalakan lilin, masak nasi, gergaji kayu, dan lainnya!), lalu tebak jenis perubahannya!
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <span className="badge badge-blue">
            Dijawab: {answeredCount}/{CHANGE_SCENARIOS.length}
          </span>
          <span className="badge badge-mint">Benar: {correctCount}</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={openReportPage}>
            <FileText size={16} /> Laporan Hasil
          </button>
        </div>
      </div>

      {/* SWITCH MODE */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
        <button
          type="button"
          className={`btn btn-sm ${mode === 'explore' ? 'btn-primary' : 'btn-soft'}`}
          onClick={() => setMode('explore')}
        >
          <Hand size={16} /> Mode Eksperimen Langsung
        </button>
        <button
          type="button"
          className={`btn btn-sm ${mode === 'sort' ? 'btn-lavender' : 'btn-soft'}`}
          onClick={startSortChallenge}
        >
          <Shuffle size={16} /> Tantangan Klasifikasi Cepat ({CHANGE_SCENARIOS.length} Kartu)
        </button>
      </div>

      {/* ==================== MODE 1: EKSPERIMEN LANGSUNG ==================== */}
      {mode === 'explore' && (
        <div className="lab-grid">
          <aside className="lab-sidebar">
            <section className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3>Daftar {CHANGE_SCENARIOS.length} Peristiwa</h3>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetExplore}
                    style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--cotton-pink-dark)' }}
                  >
                    Reset
                  </button>
                )}
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                7 Fisika &amp; 6 Kimia — label terbuka setelah kamu menebaknya!
              </p>

              <div className="change-list">
                {CHANGE_SCENARIOS.map((item) => {
                  const isActive = item.id === scenario.id;
                  const g = guessedMap[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectScenario(item.id)}
                      className={`change-item-btn ${isActive ? 'selected' : ''} ${g ? 'answered' : ''}`}
                    >
                      <span className="change-item-emoji">{item.emoji}</span>
                      <span style={{ flex: 1, fontWeight: 700, fontSize: '0.85rem', textAlign: 'left' }}>
                        {item.shortName}
                      </span>
                      {g ? (
                        <span className={`badge ${item.type === 'fisika' ? 'badge-blue' : 'badge-pink'}`} style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                          {item.type === 'fisika' ? 'Fisika' : 'Kimia'}
                        </span>
                      ) : (
                        <span className="badge badge-cream" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                          ?
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          </aside>

          <section className="lab-stage-card">
            <div className="chemi-bubble-box" style={{ padding: '10px 14px' }}>
              <ChemiMascot mood={chemiMsg.mood} size={74} />
              <div className="chemi-speech" style={{ fontSize: '0.9rem' }}>
                <strong>CHEMI:</strong> {chemiMsg.text}
              </div>
            </div>

            <div
              ref={stageRef}
              className="drop-zone"
              style={{
                minHeight: 300,
                gap: 8,
                cursor:
                  scenario.interactionType === 'rub' ||
                  scenario.interactionType === 'peel' ||
                  scenario.interactionType === 'ignite'
                    ? isInteracting
                      ? 'grabbing'
                      : 'grab'
                    : 'pointer',
              }}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
                <span className="badge badge-cream">
                  {scenario.emoji} {scenario.beforeLabel} → {scenario.afterEmoji} {scenario.afterLabel}
                </span>
                {isTapMode && progress < 100 && (
                  <span className="badge badge-lavender">
                    {tapCount}/{scenario.tapTarget} {scenario.tapUnit}
                  </span>
                )}
                {currentGuess && (
                  <span className={`badge ${scenario.type === 'fisika' ? 'badge-blue' : 'badge-pink'}`}>
                    {scenario.label}
                  </span>
                )}
              </div>

              <ChangeSceneSVG
                scene={scenario.scene}
                progress={progress}
                toolPos={toolPos}
                actionPulse={actionPulse}
                isInteracting={isInteracting}
                interactive
              />

              {/* Slider Proses (tetap tersedia sebagai kontrol halus/tinjau ulang) */}
              <div
                style={{ width: '100%', maxWidth: 440, padding: '0 8px' }}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>
                  <span>Sebelum</span>
                  <span>{progress}%</span>
                  <span>Sesudah</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => {
                    stopAllTimers();
                    const val = Number(e.target.value);
                    setProgress(val);
                    if (isTapMode && scenario.tapTarget) {
                      setTapCount(Math.round((val / 100) * scenario.tapTarget));
                    }
                  }}
                  className="process-slider"
                  aria-label="Atur progres perubahan zat"
                />
              </div>

              <div className="lab-controls" onPointerDown={(e) => e.stopPropagation()}>
                {isHoldMode ? (
                  <button
                    type="button"
                    className="btn btn-mint btn-sm"
                    onPointerDown={startHoldProgress}
                    onPointerUp={stopHoldProgress}
                    onPointerLeave={stopHoldProgress}
                    onPointerCancel={stopHoldProgress}
                    onClick={() => {
                      if (progress >= 98) {
                        stopAllTimers();
                        setProgress(0);
                      }
                    }}
                  >
                    <Hand size={16} /> {progress >= 98 ? 'Ulangi dari Awal' : scenario.actionVerb}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-mint btn-sm"
                    onClick={handlePrimaryAction}
                    disabled={isPlaying}
                  >
                    <Play size={16} />{' '}
                    {progress >= 98
                      ? 'Ulangi Eksperimen'
                      : isTapMode
                        ? `${scenario.actionVerb} (${tapCount}/${scenario.tapTarget})`
                        : scenario.interactionType === 'peel' && progress < 50
                          ? 'Bantu Kupas Apel'
                          : scenario.actionVerb}
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => {
                    stopAllTimers();
                    setProgress(0);
                    setTapCount(0);
                    setToolPos(null);
                  }}
                >
                  <RotateCcw size={15} /> Reset
                </button>
              </div>
            </div>

            {/* TEBAK DULU: FISIKA ATAU KIMIA */}
            <div className="card" style={{ background: 'var(--butter-cream-light)', borderColor: '#f0d78c' }}>
              <h3 style={{ marginBottom: 6 }}>
                Menurutmu, <em>{scenario.title}</em> termasuk...
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                Tebak apakah terbentuk zat baru atau hanya berubah wujud/bentuk saja!
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
                <button
                  type="button"
                  className={`classify-choice-btn fisika ${
                    currentGuess && scenario.type === 'fisika' ? 'correct' : ''
                  } ${currentGuess && currentGuess.guess === 'fisika' && !currentGuess.correct ? 'wrong' : ''}`}
                  disabled={Boolean(currentGuess)}
                  onClick={() => handleExploreGuess('fisika')}
                >
                  <span style={{ fontSize: '1.5rem' }}>🧊</span>
                  <div>
                    <strong>Perubahan Fisika</strong>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, opacity: 0.85 }}>
                      Tidak membentuk zat baru
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  className={`classify-choice-btn kimia ${
                    currentGuess && scenario.type === 'kimia' ? 'correct' : ''
                  } ${currentGuess && currentGuess.guess === 'kimia' && !currentGuess.correct ? 'wrong' : ''}`}
                  disabled={Boolean(currentGuess)}
                  onClick={() => handleExploreGuess('kimia')}
                >
                  <span style={{ fontSize: '1.5rem' }}>🔥</span>
                  <div>
                    <strong>Perubahan Kimia</strong>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, opacity: 0.85 }}>
                      Membentuk zat baru
                    </div>
                  </div>
                </button>
              </div>
              {!currentGuess && (
                <div style={{ marginTop: 10, textAlign: 'right' }}>
                  <button
                    type="button"
                    onClick={handleRevealAnswer}
                    style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--baby-blue-dark)', textDecoration: 'underline' }}
                  >
                    Lihat penjelasan langsung
                  </button>
                </div>
              )}
            </div>

            {/* PENJELASAN ILMIAH */}
            {currentGuess && (
              <div
                className="card fade-in"
                style={{
                  borderColor: scenario.borderColor,
                  background: `linear-gradient(135deg, ${scenario.bgSoft} 0%, #FFFFFF 100%)`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                  <span className={`badge ${scenario.type === 'fisika' ? 'badge-blue' : 'badge-pink'}`}>
                    {currentGuess.correct ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {scenario.label}
                  </span>
                  <span className="badge badge-cream">
                    {scenario.newSubstance ? 'Terbentuk Zat Baru' : 'Tidak Ada Zat Baru'}
                  </span>
                </div>

                <h2 style={{ marginBottom: 8 }}>{scenario.emoji} {scenario.title}</h2>
                <p style={{ marginBottom: 14 }}>{scenario.explanation}</p>

                <div className="clues-grid">
                  {scenario.clues.map((c) => (
                    <div key={c.label} className="clue-pill">
                      <span className="clue-label">{c.label}</span>
                      <strong className="clue-value">{c.value}</strong>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.86)', border: '1.5px solid var(--border-soft)', fontSize: '0.88rem', fontWeight: 700 }}>
                  Proses: {scenario.processLine}
                </div>
                <div style={{ marginTop: 10, padding: '10px 14px', borderRadius: 12, background: 'var(--butter-cream-light)', border: '1.5px solid var(--butter-cream)', fontSize: '0.88rem' }}>
                  <Sparkles size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> <strong>Tahukah Kamu?</strong> {scenario.funFact}
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== MODE 2: TANTANGAN KLASIFIKASI CEPAT ==================== */}
      {mode === 'sort' && currentSortItem && (
        <div className="quiz-container fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <span className="badge badge-lavender">
              Kartu {sortIndex + 1} / {sortQueue.length}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge badge-mint">
                Benar: {sortResults.filter((r) => r.correct).length}
              </span>
              {streak >= 2 && (
                <span className="badge badge-cream">
                  🔥 Streak {streak}x
                </span>
              )}
            </div>
          </div>

          <div className="quiz-progress-bar">
            <div
              className="quiz-progress-fill"
              style={{
                width: `${Math.round(((sortIndex + (sortFeedback ? 1 : 0)) / sortQueue.length) * 100)}%`,
              }}
            />
          </div>

          <section className="card" style={{ textAlign: 'center', padding: '28px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
              <ChangeSceneSVG scene={currentSortItem.scene} progress={sortFeedback ? 100 : 65} />
            </div>

            <h2 style={{ fontSize: 'clamp(1.25rem, 2.8vw, 1.65rem)', marginBottom: 6 }}>
              {currentSortItem.emoji} {currentSortItem.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              {currentSortItem.beforeLabel} → <strong>{currentSortItem.afterLabel}</strong>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              <button
                type="button"
                className={`classify-choice-btn fisika ${
                  sortFeedback && currentSortItem.type === 'fisika' ? 'correct' : ''
                } ${sortFeedback && sortFeedback.guess === 'fisika' && !sortFeedback.correct ? 'wrong' : ''}`}
                disabled={Boolean(sortFeedback)}
                onClick={() => handleSortAnswer('fisika')}
              >
                <span style={{ fontSize: '1.6rem' }}>🧊</span>
                <div style={{ textAlign: 'left' }}>
                  <strong>Perubahan Fisika</strong>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>Tidak ada zat baru</div>
                </div>
              </button>

              <button
                type="button"
                className={`classify-choice-btn kimia ${
                  sortFeedback && currentSortItem.type === 'kimia' ? 'correct' : ''
                } ${sortFeedback && sortFeedback.guess === 'kimia' && !sortFeedback.correct ? 'wrong' : ''}`}
                disabled={Boolean(sortFeedback)}
                onClick={() => handleSortAnswer('kimia')}
              >
                <span style={{ fontSize: '1.6rem' }}>🔥</span>
                <div style={{ textAlign: 'left' }}>
                  <strong>Perubahan Kimia</strong>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>Terbentuk zat baru</div>
                </div>
              </button>
            </div>

            {sortFeedback && (
              <div
                className={`feedback-box ${sortFeedback.correct ? 'correct' : 'wrong'}`}
                style={{ marginTop: 20, textAlign: 'left' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ChemiMascot mood={sortFeedback.correct ? 'excited' : 'oops'} size={66} />
                  <div>
                    <h4>
                      {sortFeedback.correct
                        ? `Tepat Sekali! Ini ${currentSortItem.label}.`
                        : `Belum Tepat — Jawaban benar: ${currentSortItem.label}.`}
                    </h4>
                    <p style={{ fontSize: '0.9rem', marginTop: 4 }}>{currentSortItem.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            {sortFeedback && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
                <button type="button" className="btn btn-primary" onClick={handleSortNext}>
                  {sortIndex + 1 < sortQueue.length ? (
                    'Kartu Berikutnya →'
                  ) : (
                    <>Lihat Skor Akhir <Trophy size={18} /></>
                  )}
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
