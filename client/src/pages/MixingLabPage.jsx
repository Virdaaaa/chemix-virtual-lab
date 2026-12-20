import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Hand, RotateCcw, Smartphone, Sparkles, FileText, CheckCircle2, Beaker } from 'lucide-react';
import {
  INGREDIENTS,
  MIXING_EXPERIMENTS,
  FEATURED_RECIPE_IDS,
  findMixingResult,
  getIngredientById,
} from '../data/experiments';
import MixingSVG from '../components/lab/MixingSVG';
import IngredientBottleIcon from '../components/lab/IngredientBottleIcon';
import ChemiMascot from '../components/ChemiMascot';
import { api } from '../services/api';

const HOLD_DURATION_MS = 1300;

export default function MixingLabPage({ onNavigate, onShowResult, onToast }) {
  const [addedIds, setAddedIds] = useState([]);
  const [pouringIngredient, setPouringIngredient] = useState(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  // Floating Pointer Drag (smooth di desktop & layar sentuh!)
  const [dragState, setDragState] = useState(null); // { ingredient, x, y, moved }
  const dragStartRef = useRef(null);

  const [isMixing, setIsMixing] = useState(false);
  const [mixProgress, setMixProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [completedIds, setCompletedIds] = useState([]);
  const [shakeSupported, setShakeSupported] = useState(false);
  const [shakeListening, setShakeListening] = useState(false);

  const holdTimerRef = useRef(null);
  const holdStartRef = useRef(0);
  const dropZoneRef = useRef(null);

  const featuredRecipes = MIXING_EXPERIMENTS.filter((e) => FEATURED_RECIPE_IDS.includes(e.id));
  const readyToMix = addedIds.length === 2 && !result;

  useEffect(() => {
    setShakeSupported(typeof window !== 'undefined' && 'DeviceMotionEvent' in window);
    return () => {
      if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    };
  }, []);

  const addIngredient = useCallback(
    (id) => {
      if (pouringIngredient) return;
      if (result) {
        onToast('Klik "Reset Gelas" untuk memulai eksperimen baru.');
        return;
      }
      if (addedIds.includes(id)) {
        onToast('Bahan itu sudah ada di dalam gelas!');
        return;
      }
      if (addedIds.length >= 2) {
        onToast('Gelas sudah berisi 2 bahan. Tahan tombol untuk mencampur!');
        return;
      }

      const ing = getIngredientById(id);
      if (!ing) return;

      setPouringIngredient(ing);
      setTimeout(() => {
        setAddedIds((prev) => (prev.length < 2 && !prev.includes(id) ? [...prev, id] : prev));
        setPouringIngredient(null);
      }, 720);
    },
    [addedIds, result, pouringIngredient, onToast]
  );

  // Pointer Events Drag & Drop botol kimia dengan ikon botol miring mengikuti kursor/jari
  const isPointInDropZone = (clientX, clientY) => {
    const el = dropZoneRef.current;
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
  };

  const isDraggingBottle = Boolean(dragState);

  const handleBottlePointerDown = (e, ing) => {
    if (pouringIngredient) return;
    if (e.button !== undefined && e.button !== 0) return;
    dragStartRef.current = {
      id: ing.id,
      startX: e.clientX,
      startY: e.clientY,
    };
    setDragState({ ingredient: ing, x: e.clientX, y: e.clientY, moved: false });
  };

  useEffect(() => {
    if (!isDraggingBottle) return;

    const handleMove = (e) => {
      const start = dragStartRef.current;
      if (!start) return;
      const dist = Math.hypot(e.clientX - start.startX, e.clientY - start.startY);
      const moved = dist > 8;
      setDragState((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY, moved } : null));
      setIsDraggingOver(moved && isPointInDropZone(e.clientX, e.clientY));
    };

    const handleUp = (e) => {
      const start = dragStartRef.current;
      dragStartRef.current = null;
      const droppedInside = isPointInDropZone(e.clientX, e.clientY);
      const wasClick = start && Math.hypot(e.clientX - start.startX, e.clientY - start.startY) <= 8;

      setDragState(null);
      setIsDraggingOver(false);

      if (start && (droppedInside || wasClick)) {
        addIngredient(start.id);
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [isDraggingBottle, addIngredient]);

  const finalizeMix = useCallback(() => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsMixing(false);
    setMixProgress(100);

    const found = findMixingResult(addedIds);
    if (!found) return;

    setResult(found);
    setCompletedIds((prev) => (prev.includes(found.id) ? prev : [...prev, found.id]));
    onToast(`Eksperimen selesai: ${found.title}!`);

    api
      .logExperiment({
        labType: 'mixing',
        experimentKey: found.id,
        title: `Lab Campur: ${found.title}`,
        resultSummary: found.shortSummary,
      })
      .catch(() => {});
  }, [addedIds, onToast]);

  const startHoldMix = () => {
    if (!readyToMix || isMixing) return;
    setIsMixing(true);
    holdStartRef.current = Date.now();
    holdTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - holdStartRef.current;
      const pct = Math.min(100, Math.round((elapsed / HOLD_DURATION_MS) * 100));
      setMixProgress(pct);
      if (pct >= 100) {
        finalizeMix();
      }
    }, 40);
  };

  const stopHoldMix = () => {
    if (!isMixing) return;
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsMixing(false);
    if (mixProgress < 100) {
      setMixProgress(0);
      onToast('Tahan terus tombol hingga 100% untuk melihat reaksi!');
    }
  };

  const triggerShakeMix = useCallback(() => {
    if (!readyToMix || isMixing) return;
    setIsMixing(true);
    setMixProgress(32);
    setTimeout(() => setMixProgress(70), 260);
    setTimeout(() => finalizeMix(), 650);
  }, [readyToMix, isMixing, finalizeMix]);

  useEffect(() => {
    if (!shakeListening || !readyToMix) return;
    const handleMotion = (event) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;
      const magnitude = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
      if (magnitude > 28) {
        setShakeListening(false);
        triggerShakeMix();
      }
    };
    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [shakeListening, readyToMix, triggerShakeMix]);

  const toggleSensorShake = async () => {
    if (!readyToMix) return;
    if (shakeSupported && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const perm = await DeviceMotionEvent.requestPermission();
        if (perm === 'granted') {
          setShakeListening(true);
          onToast('Goyang perangkatmu untuk mencampur!');
          return;
        }
      } catch {}
    }
    triggerShakeMix();
  };

  const resetBeaker = () => {
    if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    setAddedIds([]);
    setPouringIngredient(null);
    setIsMixing(false);
    setMixProgress(0);
    setResult(null);
    setShakeListening(false);
  };

  const loadRecipe = (pair) => {
    resetBeaker();
    setTimeout(() => setAddedIds(pair), 50);
  };

  const getChemiStatus = () => {
    if (result) return { mood: result.chemiMood, text: result.chemiLine };
    if (isMixing) return { mood: 'excited', text: 'Terus tahan... bahan-bahannya sedang tercampur di gelas!' };
    if (pouringIngredient) {
      return {
        mood: 'excited',
        text: `Menuang ${pouringIngredient.name} (${pouringIngredient.formula}) ke dalam gelas kimia...`,
      };
    }
    if (addedIds.length === 2) {
      return {
        mood: 'happy',
        text: 'Dua bahan siap! Tekan & tahan "Tahan untuk Mencampur" atau tekan "Goyang Gelas" — semua kombinasi bisa diuji!',
      };
    }
    if (addedIds.length === 1) {
      return {
        mood: 'curious',
        text: `Bagus! ${getIngredientById(addedIds[0])?.name} sudah masuk. Seret atau klik 1 bahan lagi — bebas pilih apa saja!`,
      };
    }
    return {
      mood: 'happy',
      text: 'Seret botol bahan ke atas gelas kimia untuk menuang, atau cukup klik botolnya!',
    };
  };

  const chemiStatus = getChemiStatus();

  return (
    <div className="fade-in">
      {/* Botol lab melayang tepat di posisi kursor/jari (Portal ke document.body agar bebas offset transform parent) */}
      {dragState?.moved &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              transform: `translate3d(${dragState.x}px, ${dragState.y}px, 0) translate(-50%, -50%) scale(1.18)`,
              pointerEvents: 'none',
              zIndex: 9999,
              filter: 'drop-shadow(0 14px 18px rgba(53, 64, 82, 0.25))',
              willChange: 'transform',
            }}
          >
            <IngredientBottleIcon ingredient={dragState.ingredient} size={76} tilted={isDraggingOver} />
          </div>,
          document.body
        )}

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
          <h1 className="page-title">Lab Pencampuran</h1>
          <p className="page-subtitle">
            Bebas gabungkan <strong>semua 10 kombinasi</strong> bahan kimia! Seret botol ke gelas kimia, lalu tahan atau goyang untuk mencampur.
          </p>
        </div>
        <span className="badge badge-blue">
          Ditemukan: {completedIds.length}/{MIXING_EXPERIMENTS.length} kombinasi
        </span>
      </div>

      <div className="lab-grid">
        {/* SIDEBAR BAHAN DENGAN WARNA BERBEDA & IKON BOTOL */}
        <aside className="lab-sidebar">
          <section className="card">
            <h3 style={{ marginBottom: 6 }}>Rak Bahan Kimia</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 12 }}>
              Tahan &amp; seret botol ke atas gelas, atau klik langsung untuk menuang.
            </p>
            <div className="ingredient-shelf">
              {INGREDIENTS.map((ing) => {
                const isSelected = addedIds.includes(ing.id);
                const isBeingDragged = dragState?.moved && dragState?.ingredient.id === ing.id;
                return (
                  <button
                    key={ing.id}
                    type="button"
                    onPointerDown={(e) => handleBottlePointerDown(e, ing)}
                    className={`ingredient-btn ${isSelected ? 'selected' : ''}`}
                    style={{
                      background: isSelected ? ing.bottleTint : `linear-gradient(180deg, ${ing.bottleTint} 0%, #FFFFFF 70%)`,
                      borderColor: isSelected ? ing.accent : 'var(--border-soft)',
                      opacity: isBeingDragged ? 0.45 : 1,
                      cursor: 'grab',
                      touchAction: 'none',
                    }}
                    disabled={Boolean(pouringIngredient)}
                    aria-label={`Seret atau klik ${ing.name}`}
                  >
                    <IngredientBottleIcon ingredient={ing} size={52} />
                    <span className="ingredient-label" style={{ color: 'var(--text-dark)' }}>
                      {ing.name}
                    </span>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: ing.accent,
                        background: 'rgba(255,255,255,0.85)',
                        padding: '1px 8px',
                        borderRadius: 999,
                      }}
                    >
                      {ing.formula}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card">
            <h3 style={{ marginBottom: 4 }}>3 Resep Utama</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 10 }}>
              Atau coba bebas 7 kombinasi lainnya!
            </p>
            <div style={{ display: 'grid', gap: 8 }}>
              {featuredRecipes.map((exp) => {
                const done = completedIds.includes(exp.id);
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => loadRecipe(exp.pair)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1.5px solid ${done ? '#7ccca9' : 'var(--border-soft)'}`,
                      background: done ? 'var(--mint-light)' : 'var(--cream-white)',
                      textAlign: 'left',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                    }}
                  >
                    <span>{exp.title}</span>
                    {done ? (
                      <CheckCircle2 size={17} color="#1f6e52" />
                    ) : (
                      <span style={{ fontSize: '0.72rem', color: 'var(--baby-blue-dark)' }}>Muat</span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </aside>

        {/* PANGGUNG EKSPERIMEN */}
        <section className="lab-stage-card">
          <div className="chemi-bubble-box" style={{ padding: '10px 14px' }}>
            <ChemiMascot mood={chemiStatus.mood} size={74} />
            <div className="chemi-speech" style={{ fontSize: '0.9rem' }}>
              <strong>CHEMI:</strong> {chemiStatus.text}
            </div>
          </div>

          <div
            ref={dropZoneRef}
            className={`drop-zone ${isDraggingOver ? 'drag-over' : ''}`}
            style={{ gap: 6, minHeight: 356 }}
          >
            {/* Status bahan di ATAS gelas — rapi & tidak bertumpuk di dalam gelas! */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', minHeight: 30, alignItems: 'center' }}>
              {isDraggingOver ? (
                <span className="badge badge-blue" style={{ fontSize: '0.84rem' }}>
                  <Beaker size={14} /> Lepaskan botol untuk menuang ke gelas!
                </span>
              ) : addedIds.length === 0 ? (
                <span className="badge badge-cream" style={{ fontSize: '0.84rem' }}>
                  <Beaker size={14} /> Area Gelas Kosong — Seret atau klik 2 bahan untuk memulai
                </span>
              ) : (
                addedIds.map((id) => {
                  const ing = getIngredientById(id);
                  return (
                    <span
                      key={id}
                      className="badge"
                      style={{
                        background: ing?.bottleTint,
                        color: ing?.accent,
                        border: `1.5px solid ${ing?.accent}`,
                      }}
                    >
                      {ing?.name} ({ing?.formula})
                    </span>
                  );
                })
              )}
            </div>

            <MixingSVG
              addedIds={addedIds}
              pouringIngredient={pouringIngredient}
              isMixing={isMixing}
              mixProgress={mixProgress}
              result={result}
              isHoveringDrop={isDraggingOver}
            />

            {/* Keterangan rapi di bawah gelas */}
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textAlign: 'center' }}>
              {addedIds.length === 0 && 'Pilih 2 bahan bebas dari rak di sebelah kiri'}
              {addedIds.length === 1 && '1 bahan masuk — tambahkan 1 bahan lagi!'}
              {addedIds.length === 2 && !result && 'Siap dicampur! Tahan tombol di bawah atau goyangkan gelas'}
              {result && `Hasil: ${result.title} — ${result.badge}`}
            </div>
          </div>

          {/* Progress Bar Hold to Mix */}
          {(readyToMix || isMixing) && (
            <div style={{ maxWidth: 420, width: '100%', margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
                <span>Progres Pencampuran</span>
                <span>{mixProgress}%</span>
              </div>
              <div className="hold-progress-track">
                <div className="hold-progress-fill" style={{ width: `${mixProgress}%` }} />
              </div>
            </div>
          )}

          {/* Kontrol Utama */}
          <div className="lab-controls">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              disabled={!readyToMix}
              onPointerDown={startHoldMix}
              onPointerUp={stopHoldMix}
              onPointerLeave={stopHoldMix}
              onPointerCancel={stopHoldMix}
              onKeyDown={(e) => {
                if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) startHoldMix();
              }}
              onKeyUp={stopHoldMix}
            >
              <Hand size={19} /> {isMixing ? 'Sedang Mencampur...' : 'Tahan untuk Mencampur'}
            </button>

            <button
              type="button"
              className="btn btn-cream"
              disabled={!readyToMix || isMixing}
              onClick={toggleSensorShake}
            >
              <Smartphone size={18} /> {shakeListening ? 'Goyang HP!' : 'Goyang Gelas'}
            </button>

            <button type="button" className="btn btn-soft" onClick={resetBeaker}>
              <RotateCcw size={17} /> Reset Gelas
            </button>
          </div>

          {/* Panel Hasil Ilmiah */}
          {result && (
            <div
              className="card fade-in"
              style={{
                background: 'linear-gradient(135deg, #fff9e8 0%, #ffffff 100%)',
                borderColor: '#f0d78c',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                <div>
                  <span className={`badge ${result.badgeClass}`}>
                    {result.featured ? result.badge : `${result.badge} • Eksperimen Bebas`}
                  </span>
                  <h2 style={{ marginTop: 6 }}>{result.title}</h2>
                </div>
                <button
                  type="button"
                  className="btn btn-mint btn-sm"
                  onClick={() => onShowResult({ type: 'mixing', payload: result })}
                >
                  <FileText size={16} /> Buka Halaman Hasil
                </button>
              </div>
              <p style={{ fontWeight: 700, marginBottom: 8 }}>{result.shortSummary}</p>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                {result.explanation}
              </p>
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: 'var(--baby-blue-light)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                }}
              >
                <Sparkles size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> {result.equation}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
