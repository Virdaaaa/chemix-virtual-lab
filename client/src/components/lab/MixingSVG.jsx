import React from 'react';
import { getIngredientById } from '../../data/experiments';
import { IngredientBottleArt } from './IngredientBottleIcon';

export default function MixingSVG({
  addedIds = [],
  pouringIngredient = null,
  isMixing = false,
  mixProgress = 0,
  result = null,
  isHoveringDrop = false,
}) {
  const ing1 = addedIds[0] ? getIngredientById(addedIds[0]) : null;
  const ing2 = addedIds[1] ? getIngredientById(addedIds[1]) : null;

  const hasResult = Boolean(result);
  const visualMode = result?.visualMode;

  const getLiquidY = () => {
    if (addedIds.length === 0) return 245;
    if (addedIds.length === 1) return 195;
    return 152;
  };

  const liquidY = getLiquidY();
  const liquidHeight = 248 - liquidY;

  return (
    <svg
      viewBox="-154 0 668 286"
      style={{
        width: '100%',
        maxWidth: 690,
        height: 'auto',
        overflow: 'visible',
      }}
      role="img"
      aria-label="Simulasi gelas kimia pencampuran"
    >
      <defs>
        <clipPath id="beakerInnerClip">
          <path d="M108 88 H252 L252 224 Q252 248 228 248 H132 Q108 248 108 224 Z" />
        </clipPath>
      </defs>

      {/* Ring sorotan saat botol diseret tepat di atas gelas */}
      {isHoveringDrop && (
        <ellipse
          cx="180"
          cy="88"
          rx="92"
          ry="18"
          fill="rgba(169, 201, 245, 0.25)"
          stroke="#5B8FE0"
          strokeWidth="2.8"
          strokeDasharray="7 5"
        />
      )}

      {/* Meja laboratorium pastel */}
      <ellipse cx="180" cy="256" rx="138" ry="14" fill="#E3ECF8" />
      <rect x="34" y="254" width="292" height="14" rx="7" fill="#DCE6F5" />

      {/* Botol lab SVG murni yang miring menuang tepat dari sisi KANAN mulut gelas */}
      {pouringIngredient && (
        <g transform="translate(202, 64)">
          <g transform="rotate(-108) scale(1.18) translate(-32, -8)">
            <IngredientBottleArt ingredient={pouringIngredient} />
          </g>
        </g>
      )}

      {/* Aliran cairan / bubuk kristal tepat keluar dari mulut botol (202, 64) masuk ke gelas */}
      {pouringIngredient && (
        <g>
          {pouringIngredient.state === 'cair' ? (
            <>
              <rect
                x="194"
                y="62"
                width="11"
                height={Math.max(46, liquidY - 58)}
                rx="5.5"
                fill={pouringIngredient.color}
                opacity="0.94"
                style={{ animation: 'pourStream 0.72s ease both', transformOrigin: 'top center' }}
              />
              {/* Tetesan & percikan kecil di permukaan */}
              <ellipse
                cx="199"
                cy={liquidY}
                rx="18"
                ry="5"
                fill={pouringIngredient.color}
                opacity="0.65"
              />
              <circle cx="182" cy={liquidY - 10} r="3.5" fill={pouringIngredient.color} />
              <circle cx="216" cy={liquidY - 14} r="3" fill={pouringIngredient.color} />
            </>
          ) : (
            [0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
              <rect
                key={idx}
                x={186 + (idx % 3) * 8}
                y={66 + idx * 17}
                width={idx % 2 === 0 ? 6 : 5}
                height={idx % 2 === 0 ? 6 : 5}
                rx="1.5"
                fill={pouringIngredient.color}
                stroke={pouringIngredient.accent}
                strokeWidth="1"
                transform={`rotate(${idx * 25} ${189 + (idx % 3) * 8} ${69 + idx * 17})`}
              />
            ))
          )}
        </g>
      )}

      {/* Gelas kimia */}
      <g className={isMixing ? 'shake-anim' : ''} style={{ transformOrigin: '180px 180px' }}>
        <g clipPath="url(#beakerInnerClip)">
          {/* 1 bahan masuk */}
          {!hasResult && addedIds.length === 1 && ing1 && (
            ing1.state === 'padat' ? (
              <g>
                <path d="M108 224 Q180 202 252 224 V252 H108 Z" fill={ing1.color} stroke={ing1.accent} strokeWidth="1.2" opacity="0.92" />
                {[126, 145, 168, 192, 214, 232].map((cx, i) => (
                  <circle key={i} cx={cx} cy={226 + (i % 2) * 8} r="3.2" fill="#FFFFFF" opacity="0.9" />
                ))}
              </g>
            ) : (
              <rect x="108" y={liquidY} width="144" height={liquidHeight} fill={ing1.color} opacity="0.92" />
            )
          )}

          {/* 2 bahan masuk sebelum diaduk */}
          {!hasResult && addedIds.length === 2 && ing1 && ing2 && (
            <>
              <rect x="108" y={196} width="144" height={56} fill={ing1.color} opacity="0.9" />
              <rect x="108" y={154} width="144" height={44} fill={ing2.color} opacity="0.92" />
              {(ing1.state === 'padat' || ing2.state === 'padat') && (
                <path
                  d="M108 228 Q180 212 252 228 V252 H108 Z"
                  fill={ing1.state === 'padat' ? ing1.color : ing2.color}
                  opacity="0.95"
                />
              )}
              {isMixing && (
                <path
                  d={`M108 ${175 + Math.sin(mixProgress * 0.4) * 7} Q180 ${158 - Math.sin(mixProgress * 0.4) * 7} 252 175 V252 H108 Z`}
                  fill={ing1.color}
                  opacity="0.45"
                />
              )}
            </>
          )}

          {/* HASIL: Cuka + Baking Soda (Fizz / CO2) */}
          {hasResult && visualMode === 'fizz' && (
            <>
              <rect x="108" y="156" width="144" height="96" fill={result.resultColor} />
              {[118, 138, 158, 180, 202, 224, 242].map((cx, idx) => (
                <circle
                  key={`foam-${idx}`}
                  cx={cx}
                  cy={152 + (idx % 2 === 0 ? -4 : 3)}
                  r={15 + (idx % 3) * 3}
                  fill="#FFFFFF"
                  opacity="0.95"
                />
              ))}
              {[128, 150, 174, 198, 220, 236, 162, 188].map((cx, idx) => (
                <circle
                  key={`bub-${idx}`}
                  cx={cx}
                  cy={232 - (idx % 3) * 18}
                  r={4 + (idx % 3) * 2.5}
                  fill="#FFFFFF"
                  stroke="#D9E6F5"
                  strokeWidth="1.2"
                  className="bubble-rise"
                  style={{ animationDelay: `${idx * 0.22}s` }}
                />
              ))}
            </>
          )}

          {/* HASIL: Larut Homogen (Garam + Air, Cuka + Garam) */}
          {hasResult && visualMode === 'dissolve' && (
            <>
              <rect x="108" y="150" width="144" height="102" fill={result.resultColor} opacity="0.9" />
              <path d="M108 158 Q144 150 180 158 T252 158" stroke="#FFFFFF" strokeWidth="3.2" fill="none" opacity="0.72" />
              {[
                [132, 182], [166, 172], [202, 188], [228, 176],
                [146, 212], [182, 206], [216, 220], [164, 234],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#FFFFFF" opacity="0.82" />
              ))}
            </>
          )}

          {/* HASIL: Pengenceran (Cuka + Air) */}
          {hasResult && visualMode === 'dilute' && (
            <>
              <rect x="108" y="150" width="144" height="102" fill={result.resultColor} opacity="0.82" />
              <path d="M108 156 Q144 148 180 156 T252 156" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.75" />
              {[136, 168, 200, 228].map((cx, i) => (
                <circle key={i} cx={cx} cy={184 + (i % 2) * 26} r="4.5" fill="#FFFFFF" opacity="0.55" />
              ))}
            </>
          )}

          {/* HASIL: Larutan Basa Agak Keruh (Baking Soda + Air) */}
          {hasResult && visualMode === 'cloudy' && (
            <>
              <rect x="108" y="152" width="144" height="100" fill={result.resultColor} opacity="0.9" />
              <ellipse cx="152" cy="196" rx="34" ry="18" fill="#FFFFFF" opacity="0.32" />
              <ellipse cx="206" cy="218" rx="36" ry="20" fill="#FFFFFF" opacity="0.28" />
              {[130, 164, 198, 224].map((cx, i) => (
                <circle key={i} cx={cx} cy={238 - (i % 2) * 8} r="2.8" fill="#FFFFFF" opacity="0.75" />
              ))}
            </>
          )}

          {/* HASIL: 2 Lapisan Terpisah (Air + Minyak, Cuka + Minyak) — tanpa teks di dalam gelas */}
          {hasResult && visualMode === 'layers' && (
            <>
              <rect x="108" y="198" width="144" height="54" fill={result.resultColor} opacity="0.95" />
              <rect x="108" y="148" width="144" height="50" fill={result.secondaryColor} opacity="0.95" />
              <line x1="108" y1="198" x2="252" y2="198" stroke="#E0B424" strokeWidth="3" />
              {[136, 172, 218].map((cx, i) => (
                <circle key={i} cx={cx} cy={195} r="4" fill="#FFE78F" opacity="0.85" />
              ))}
            </>
          )}

          {/* HASIL: Campuran Padat Kering (Baking Soda + Garam) */}
          {hasResult && visualMode === 'solid_mix' && (
            <>
              <path d="M108 214 Q180 192 252 214 V252 H108 Z" fill={result.resultColor} />
              {[124, 146, 168, 192, 214, 234, 138, 180, 224].map((cx, idx) => (
                <rect
                  key={idx}
                  x={cx}
                  y={216 + (idx % 3) * 8}
                  width="6"
                  height="6"
                  rx="1.5"
                  fill={idx % 2 === 0 ? result.secondaryColor : '#FFFFFF'}
                  transform={`rotate(${idx * 22} ${cx + 3} ${219 + (idx % 3) * 8})`}
                />
              ))}
            </>
          )}

          {/* HASIL: Suspensi & Endapan (Baking Soda + Minyak, Garam + Minyak) — tanpa teks di dalam gelas */}
          {hasResult && visualMode === 'suspension' && (
            <>
              <rect x="108" y="150" width="144" height="102" fill={result.resultColor} opacity="0.93" />
              <path d="M108 228 Q180 214 252 228 V252 H108 Z" fill={result.secondaryColor} opacity="0.95" />
              {[126, 148, 172, 196, 218, 234].map((cx, i) => (
                <circle key={i} cx={cx} cy={234 + (i % 2) * 5} r="3.4" fill="#FFFFFF" opacity="0.8" />
              ))}
            </>
          )}
        </g>

        {/* Gelembung meluap di luar gelas saat Cuka + Baking Soda (tanpa teks di atas/dalam gelas) */}
        {hasResult && visualMode === 'fizz' && (
          <g>
            {[124, 152, 180, 208, 232].map((cx, idx) => (
              <circle
                key={`topbub-${idx}`}
                cx={cx}
                cy={124 - (idx % 2) * 14}
                r={5 + (idx % 3) * 2}
                fill="#FFFFFF"
                stroke="#C9DAF0"
                strokeWidth="1.4"
                className="bubble-rise"
                style={{ animationDelay: `${idx * 0.28}s` }}
              />
            ))}
          </g>
        )}

        {/* Dinding & outline gelas */}
        <path
          d="M100 88 H108 V224 Q108 248 132 248 H228 Q252 248 252 224 V88 H260"
          fill="none"
          stroke={isHoveringDrop ? '#2F5FA1' : '#354052'}
          strokeWidth={isHoveringDrop ? '4.2' : '3.5'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Garis skala ml */}
        {[120, 150, 180, 210].map((y, idx) => (
          <g key={y}>
            <line x1="116" y1={y} x2="132" y2={y} stroke="#606E82" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <text x="136" y={y + 4} fontFamily="Nunito Sans, sans-serif" fontWeight="700" fontSize="9.5" fill="#606E82">
              {(4 - idx) * 50} ml
            </text>
          </g>
        ))}

        {/* Kilau kaca */}
        <path
          d="M236 106 V218 Q236 232 224 236"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>

      {/* Keterangan anak panah di SAMPING KANAN gelas (gelas tetap tepat di tengah, label digeser kanan) */}
      {hasResult && Array.isArray(result.callouts) && (
        <g>
          {result.callouts.map((c, idx) => (
            <g key={idx}>
              {/* Garis panah menunjuk ke lapisan yang dimaksud */}
              <line
                x1="264"
                y1={c.y}
                x2="300"
                y2={c.y}
                stroke={c.border}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Mata panah mengarah ke kiri (menuju gelas) */}
              <path
                d={`M270 ${c.y - 5} L263 ${c.y} L270 ${c.y + 5}`}
                fill="none"
                stroke={c.border}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Titik pangkal pada label */}
              <circle cx="300" cy={c.y} r="3.2" fill={c.border} />

              {/* Kotak label rapi di samping kanan */}
              <rect
                x="304"
                y={c.y - 23}
                width="206"
                height="46"
                rx="13"
                fill={c.bg}
                stroke={c.border}
                strokeWidth="2"
              />
              <text
                x="316"
                y={c.y - 4}
                fontFamily="Poppins, sans-serif"
                fontWeight="700"
                fontSize="12"
                fill={c.text}
              >
                {c.title}
              </text>
              <text
                x="316"
                y={c.y + 13}
                fontFamily="Nunito Sans, sans-serif"
                fontWeight="700"
                fontSize="10.5"
                fill="#4C5A6E"
              >
                {c.detail}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
