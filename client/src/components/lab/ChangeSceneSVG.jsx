import React from 'react';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixHex(hexA, hexB, t) {
  const clean = (h) => h.replace('#', '');
  const a = clean(hexA);
  const b = clean(hexB);
  const r = Math.round(lerp(parseInt(a.slice(0, 2), 16), parseInt(b.slice(0, 2), 16), t));
  const g = Math.round(lerp(parseInt(a.slice(2, 4), 16), parseInt(b.slice(2, 4), 16), t));
  const bl = Math.round(lerp(parseInt(a.slice(4, 6), 16), parseInt(b.slice(4, 6), 16), t));
  return `rgb(${r}, ${g}, ${bl})`;
}

export default function ChangeSceneSVG({
  scene,
  progress = 0,
  toolPos = null, // { x, y } in SVG viewBox coordinates
  actionPulse = false,
  isInteracting = false,
  interactive = false,
}) {
  const t = Math.max(0, Math.min(1, progress / 100));

  // Apple 2-phase: 0..0.5 peel off red skin, 0.5..1 oxidize to brown
  const peelT = Math.min(1, t / 0.5);
  const brownT = t > 0.5 ? (t - 0.5) / 0.5 : 0;

  return (
    <svg
      viewBox="0 0 380 230"
      style={{
        width: '100%',
        maxWidth: 460,
        height: 'auto',
        overflow: 'visible',
        touchAction: interactive ? 'none' : 'auto',
        userSelect: 'none',
      }}
      role="img"
      aria-label={`Animasi interaktif ${scene}`}
    >
      {/* Meja / alas pastel */}
      <ellipse cx="190" cy="202" rx="146" ry="15" fill="#E3ECF8" />
      <rect x="40" y="198" width="300" height="12" rx="6" fill="#DCE6F5" />

      {/* 1. Es mencair / air membeku */}
      {scene === 'ice_melt' && (
        <g>
          <g opacity={0.25 + t * 0.75} transform="translate(304, 42)">
            <circle cx="0" cy="0" r={16 + t * 6} fill="#FFE07D" stroke="#E8AE2C" strokeWidth="2.4" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1={-(24 + t * 4)}
                x2="0"
                y2={-(30 + t * 6)}
                stroke="#E8AE2C"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
          <path d="M98 168 Q190 210 282 168" fill="#FFFFFF" stroke="#354052" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="190" cy="172" rx={lerp(18, 86, t)} ry={lerp(5, 17, t)} fill="#88C4FF" opacity={0.35 + t * 0.6} />
          <g transform={`translate(190, ${lerp(140, 168, t)}) scale(${lerp(1, 0.25, t)})`} opacity={lerp(1, 0.28, t)}>
            <rect x="-42" y="-42" width="84" height="72" rx="14" fill="#CBE7FF" stroke="#354052" strokeWidth="3" />
            <rect x="-30" y="-30" width="22" height="10" rx="5" fill="#FFFFFF" opacity="0.82" />
            <circle cx="20" cy="-16" r="5" fill="#FFFFFF" opacity="0.7" />
          </g>
          {t > 0.15 && t < 0.92 && (
            <circle cx="162" cy={150 + ((t * 24) % 24)} r="4.5" fill="#88C4FF" />
          )}
          <g transform="translate(56, 72)">
            <rect x="0" y="0" width="16" height="84" rx="8" fill="#FFFFFF" stroke="#354052" strokeWidth="2.4" />
            <circle cx="8" cy="84" r="13" fill={mixHex('#7EC4FF', '#FF7E96', t)} stroke="#354052" strokeWidth="2.4" />
            <rect
              x="4"
              y={lerp(66, 14, t)}
              width="8"
              height={lerp(18, 70, t)}
              rx="4"
              fill={mixHex('#7EC4FF', '#FF7E96', t)}
            />
          </g>
        </g>
      )}

      {/* 2. Air menguap */}
      {scene === 'water_evaporate' && (
        <g transform={actionPulse ? 'translate(0, -3)' : ''}>
          {t > 0.05 && (
            <g transform="translate(190, 194)" opacity={0.35 + t * 0.65}>
              <path d={`M-${20 + t * 14} 0 Q-16 -${16 + t * 12} -8 0 Q0 -${22 + t * 16} 8 0 Q16 -${16 + t * 12} ${20 + t * 14} 0 Z`} fill="#FF985C" />
              <path d={`M-${10 + t * 6} 0 Q0 -${14 + t * 8} ${10 + t * 6} 0 Z`} fill="#FFE07D" />
            </g>
          )}
          <path d="M116 116 H264 V166 Q264 184 244 184 H136 Q116 184 116 166 Z" fill="#F2F6FC" stroke="#354052" strokeWidth="3" />
          <line x1="94" y1="126" x2="116" y2="126" stroke="#354052" strokeWidth="5" strokeLinecap="round" />
          <line x1="264" y1="126" x2="286" y2="126" stroke="#354052" strokeWidth="5" strokeLinecap="round" />
          <rect
            x="120"
            y={lerp(126, 168, t)}
            width="140"
            height={lerp(54, 12, t)}
            rx="8"
            fill="#88C4FF"
            opacity="0.9"
          />
          {t > 0.2 &&
            [144, 174, 206, 234].map((cx, i) => (
              <circle
                key={i}
                cx={cx}
                cy={lerp(168, 172, t) - ((i * 7 + t * 14) % 14)}
                r={3.5 + (i % 2)}
                fill="#FFFFFF"
                opacity="0.85"
              />
            ))}
          {t > 0.1 &&
            [148, 190, 232].map((x, idx) => (
              <path
                key={idx}
                d={`M${x} ${lerp(116, 86, t)} Q${x - 12} ${lerp(94, 58, t)} ${x} ${lerp(72, 34, t)} T${x} ${lerp(56, 18, t)}`}
                fill="none"
                stroke="#9EC2E8"
                strokeWidth="5"
                strokeLinecap="round"
                opacity={t * 0.9}
              />
            ))}
        </g>
      )}

      {/* 3. Gula / garam dilarutkan — sendok mengikuti pointer! */}
      {scene === 'dissolve_salt' && (
        <g>
          <path d="M124 68 H256 V174 Q256 196 234 196 H146 Q124 196 124 174 Z" fill="#FFFFFF" stroke="#354052" strokeWidth="3.2" />
          <rect x="127" y="102" width="126" height="90" rx="12" fill={mixHex('#B9DEFF', '#8EE0C8', t * 0.7)} opacity="0.9" />
          {/* Sendok pengaduk mengikuti tangan user */}
          {(() => {
            const spoonX = toolPos ? Math.max(142, Math.min(238, toolPos.x)) : 190 + Math.sin(t * Math.PI * 4) * 26;
            const tilt = toolPos ? (spoonX - 190) * 0.25 : Math.sin(t * Math.PI * 4) * 14;
            return (
              <g transform={`translate(${spoonX}, 48) rotate(${tilt})`}>
                <rect x="-5" y="0" width="10" height="106" rx="5" fill={isInteracting ? '#FFF0C9' : '#CBD5E1'} stroke="#354052" strokeWidth="2.4" />
                <ellipse cx="0" cy="108" rx="11" ry="6" fill={isInteracting ? '#FFE07D' : '#E2E8F0'} stroke="#354052" strokeWidth="2" />
              </g>
            );
          })()}
          {[148, 166, 184, 202, 220, 234].map((x, i) => (
            <rect
              key={i}
              x={x}
              y={lerp(178, 120 + (i % 3) * 22, t)}
              width={lerp(10, 4, t)}
              height={lerp(10, 4, t)}
              rx="2"
              fill="#FFFFFF"
              stroke="#5FA896"
              strokeWidth="1.2"
              opacity={lerp(1, 0.35, t)}
            />
          ))}
        </g>
      )}

      {/* 4. Beras ditumbuk / biji kopi digiling */}
      {scene === 'grind_grains' && (
        <g>
          <path d="M108 118 H272 L254 182 Q248 196 232 196 H148 Q132 196 126 182 Z" fill="#E8D3BA" stroke="#354052" strokeWidth="3" />
          {t < 0.78 &&
            [142, 162, 182, 202, 222, 152, 192, 212].map((cx, i) => (
              <ellipse
                key={i}
                cx={cx}
                cy={124 + (i % 2) * 8}
                rx={lerp(9, 4, t)}
                ry={lerp(6, 3, t)}
                fill={i % 2 === 0 ? '#FFF6E0' : '#D9B68C'}
                stroke="#354052"
                strokeWidth="1.6"
                opacity={lerp(1, 0, t * 1.2)}
              />
            ))}
          <path
            d={`M122 124 Q190 ${lerp(122, 92, t)} 258 124 Z`}
            fill="#FFF8EA"
            stroke="#D6BE99"
            strokeWidth="2"
            opacity={Math.min(1, t * 1.25)}
          />
          <g transform={`translate(190, ${actionPulse ? 78 : lerp(30, 56, Math.abs(Math.sin(t * Math.PI * 3)))}) rotate(-18)`} style={{ transition: 'transform 120ms ease' }}>
            <rect x="-12" y="0" width="24" height="92" rx="12" fill="#CFA97E" stroke="#354052" strokeWidth="2.8" />
          </g>
        </g>
      )}

      {/* 5. Kayu dipotong & dirakit jadi kursi — gergaji mengikuti pointer! */}
      {scene === 'wood_furniture' && (
        <g>
          <g opacity={lerp(1, 0, t * 1.35)} transform={`translate(${lerp(0, -18, t)}, 0)`}>
            <rect x="112" y="128" width="156" height="58" rx="10" fill="#CFA174" stroke="#354052" strokeWidth="3" />
            <ellipse cx="122" cy="157" rx="12" ry="27" fill="#E8C7A4" stroke="#354052" strokeWidth="2.6" />
            <line x1="158" y1="145" x2="246" y2="145" stroke="#A67449" strokeWidth="3" strokeLinecap="round" />
            <line x1="146" y1="168" x2="234" y2="168" stroke="#A67449" strokeWidth="3" strokeLinecap="round" />
            {/* Garis potong */}
            <line x1="190" y1="126" x2="190" y2="188" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="5 4" opacity={0.8} />
          </g>
          {/* Kursi muncul */}
          <g opacity={Math.max(0, (t - 0.25) * 1.35)} transform={`translate(190, 128) scale(${lerp(0.75, 1, t)}) translate(-190, -128)`}>
            <rect x="142" y="56" width="96" height="72" rx="10" fill="#D9AB7E" stroke="#354052" strokeWidth="3" />
            <rect x="156" y="72" width="68" height="12" rx="6" fill="#F0D1B0" />
            <rect x="128" y="124" width="124" height="22" rx="8" fill="#C49160" stroke="#354052" strokeWidth="3" />
            <rect x="140" y="146" width="18" height="52" rx="5" fill="#B5804F" stroke="#354052" strokeWidth="2.8" />
            <rect x="222" y="146" width="18" height="52" rx="5" fill="#B5804F" stroke="#354052" strokeWidth="2.8" />
          </g>
          {/* Gergaji tangan interaktif saat belum selesai */}
          {t < 0.96 && interactive && (() => {
            const sawX = toolPos ? Math.max(125, Math.min(255, toolPos.x)) : 206;
            const sawY = toolPos ? Math.max(85, Math.min(130, toolPos.y - 12)) : 108;
            return (
              <g transform={`translate(${sawX}, ${sawY})`}>
                <path d="M-38 14 L22 4 L26 24 L-38 20 Z" fill="#CBD5E1" stroke="#354052" strokeWidth="2.4" strokeLinejoin="round" />
                <rect x="20" y="2" width="22" height="24" rx="6" fill="#E89A63" stroke="#354052" strokeWidth="2.4" />
                {isInteracting && (
                  <>
                    <circle cx="-16" cy="28" r="2.5" fill="#E8C7A4" />
                    <circle cx="-2" cy="32" r="2" fill="#CFA174" />
                  </>
                )}
              </g>
            );
          })()}
        </g>
      )}

      {/* 6. Kapur barus menyublim */}
      {scene === 'camphor_sublimate' && (
        <g>
          <ellipse cx="190" cy="184" rx="84" ry="16" fill="#FFFFFF" stroke="#354052" strokeWidth="2.8" />
          <circle cx="164" cy={lerp(168, 178, t)} r={lerp(22, 6, t)} fill="#F4F0FD" stroke="#8F6FDC" strokeWidth="2.5" opacity={lerp(1, 0.35, t)} />
          <circle cx="212" cy={lerp(170, 179, t)} r={lerp(19, 5, t)} fill="#FFFFFF" stroke="#8F6FDC" strokeWidth="2.5" opacity={lerp(1, 0.3, t)} />
          {t > 0.08 &&
            [142, 174, 206, 236].map((x, i) => (
              <path
                key={i}
                d={`M${x} ${148 - t * 24} Q${x - 10} ${118 - t * 30} ${x + 4} ${90 - t * 34}`}
                fill="none"
                stroke="#B89FF0"
                strokeWidth="4.2"
                strokeLinecap="round"
                opacity={t * 0.9}
              />
            ))}
          {t > 0.25 &&
            [156, 224, 190].map((cx, i) => (
              <circle key={i} cx={cx} cy={lerp(120, 48 + i * 12, t)} r={5 + (i % 2) * 2} fill="#D9C9F5" opacity={t * 0.8} />
            ))}
          {t > 0 && (
            <text x="190" y="32" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="11.5" fill="#5F459E">
              Hari ke-{Math.max(1, Math.round(t * 5))}
            </text>
          )}
        </g>
      )}

      {/* 7. BARU — Lilin dibakar (lilin meleleh, Perubahan Fisika) */}
      {scene === 'candle_melt' && (
        <g>
          {/* Piring kecil penadah lelehan */}
          <ellipse cx="190" cy="188" rx="76" ry="13" fill="#FFFDFB" stroke="#354052" strokeWidth="2.8" />
          {/* Genangan lelehan lilin */}
          <ellipse cx="190" cy="185" rx={lerp(16, 56, t)} ry={lerp(4, 10, t)} fill="#FFEBB0" stroke="#E0C06E" strokeWidth="1.5" opacity={0.4 + t * 0.6} />
          {/* Batang lilin makin pendek saat meleleh */}
          <rect
            x="166"
            y={lerp(94, 146, t)}
            width="48"
            height={lerp(92, 40, t)}
            rx="8"
            fill="#FFF3C7"
            stroke="#354052"
            strokeWidth="2.8"
          />
          {/* Tetesan lelehan di sisi lilin */}
          {t > 0.12 && (
            <>
              <path
                d={`M172 ${lerp(98, 150, t)} V${lerp(116, 174, t)} Q175 ${lerp(122, 180, t)} 178 ${lerp(116, 174, t)} V${lerp(98, 150, t)} Z`}
                fill="#FFE494"
              />
              <path
                d={`M202 ${lerp(98, 150, t)} V${lerp(124, 176, t)} Q205 ${lerp(130, 182, t)} 208 ${lerp(124, 176, t)} V${lerp(98, 150, t)} Z`}
                fill="#FFE494"
              />
            </>
          )}
          {/* Sumbu */}
          <line x1="190" y1={lerp(80, 132, t)} x2="190" y2={lerp(96, 148, t)} stroke="#354052" strokeWidth="3.2" strokeLinecap="round" />
          {/* Api lilin menyala saat t > 0.05 */}
          {t > 0.05 && (
            <g transform={`translate(190, ${lerp(78, 130, t)})`}>
              <circle cx="0" cy="-14" r="24" fill="#FFE89E" opacity="0.35" />
              <path d="M-11 0 C-12 -18 0 -28 0 -32 C0 -28 12 -18 11 0 Z" fill="#FF8F52" />
              <path d="M-5.5 0 C-6 -11 0 -17 0 -20 C0 -17 6 -11 5.5 0 Z" fill="#FFF199" />
            </g>
          )}
          {/* Korek api interaktif saat belum menyala penuh */}
          {t < 0.2 && interactive && (() => {
            const mx = toolPos ? toolPos.x : 292;
            const my = toolPos ? toolPos.y : 88;
            return (
              <g transform={`translate(${mx}, ${my}) rotate(-28)`} style={{ cursor: 'grab' }}>
                <rect x="0" y="-4" width="54" height="8" rx="4" fill="#E3B98A" stroke="#354052" strokeWidth="2" />
                <circle cx="0" cy="0" r="8" fill="#E85A71" stroke="#354052" strokeWidth="2" />
                <path d="M-4 -4 C-8 -18 0 -24 4 -16 C6 -10 2 -4 -4 -4 Z" fill="#FF9852" />
              </g>
            );
          })()}
        </g>
      )}

      {/* 8. Kayu / kertas dibakar */}
      {scene === 'burn_wood' && (
        <g>
          {t > 0.15 &&
            [168, 194, 222].map((cx, i) => (
              <circle
                key={i}
                cx={cx}
                cy={lerp(120, 44 + i * 10, t)}
                r={12 + t * 14}
                fill="#A7B1BF"
                opacity={t * 0.55}
              />
            ))}
          <rect
            x="116"
            y="142"
            width="148"
            height="52"
            rx="10"
            fill={mixHex('#E7BE91', '#3E434D', t)}
            stroke="#354052"
            strokeWidth="3"
          />
          {t > 0.55 && (
            <ellipse cx="190" cy="190" rx={lerp(18, 88, (t - 0.55) / 0.45)} ry="12" fill="#9AA3B0" opacity="0.82" />
          )}
          {t > 0.05 && t < 0.96 && (
            <g transform={`translate(190, 148) scale(${Math.sin(t * Math.PI) * 1.15 + 0.2})`}>
              <path d="M-38 0 C-36 -48 -14 -44 -6 -76 C8 -42 36 -54 38 0 Z" fill="#FF7B54" />
              <path d="M-20 0 C-18 -28 -6 -24 0 -46 C10 -24 22 -28 20 0 Z" fill="#FFD966" />
            </g>
          )}
          {t < 0.2 && interactive && (() => {
            const mx = toolPos ? toolPos.x : 292;
            const my = toolPos ? toolPos.y : 94;
            return (
              <g transform={`translate(${mx}, ${my}) rotate(-28)`} style={{ cursor: 'grab' }}>
                <rect x="0" y="-4" width="54" height="8" rx="4" fill="#E3B98A" stroke="#354052" strokeWidth="2" />
                <circle cx="0" cy="0" r="8" fill="#E85A71" stroke="#354052" strokeWidth="2" />
                <path d="M-4 -4 C-8 -18 0 -24 4 -16 C6 -10 2 -4 -4 -4 Z" fill="#FF9852" />
              </g>
            );
          })()}
        </g>
      )}

      {/* 9. Fermentasi makanan */}
      {scene === 'fermentation' && (
        <g transform={actionPulse ? 'translate(0, -3)' : ''}>
          <rect x="132" y="54" width="116" height="16" rx="6" fill="#D9C9F5" stroke="#354052" strokeWidth="2.8" />
          <rect x="122" y="70" width="136" height="126" rx="20" fill="#FFFFFF" stroke="#354052" strokeWidth="3.2" />
          <rect x="126" y="106" width="128" height="86" rx="14" fill={mixHex('#FFF8EC', '#FFE099', t)} />
          {t > 0.08 &&
            [148, 174, 200, 224, 162, 212].map((cx, i) => (
              <circle
                key={i}
                cx={cx}
                cy={lerp(174, 118 + (i % 3) * 18, t)}
                r={4 + (i % 3) * 1.8}
                fill="#FFFFFF"
                stroke="#B58FD6"
                strokeWidth="1.5"
                opacity={Math.min(1, t * 1.2)}
              />
            ))}
          {actionPulse && (
            [160, 190, 220].map((x, i) => (
              <circle key={i} cx={x} cy="40" r="4" fill="#A882E0" />
            ))
          )}
          <text x="190" y="94" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="11" fill="#5F459E">
            {t < 0.45 ? 'Bahan + Ragi' : 'Tape / Tempe / Yogurt'}
          </text>
        </g>
      )}

      {/* 10. Besi berkarat */}
      {scene === 'iron_rust' && (
        <g>
          {(t > 0.05 || actionPulse) && (
            <>
              <path d={`M150 ${actionPulse ? 68 : 50} Q140 ${actionPulse ? 90 : 72} 150 ${actionPulse ? 96 : 78} Q160 ${actionPulse ? 90 : 72} 150 ${actionPulse ? 68 : 50} Z`} fill="#88C4FF" opacity="0.9" />
              <path d={`M196 ${actionPulse ? 78 : 58} Q188 ${actionPulse ? 94 : 74} 196 ${actionPulse ? 100 : 80} Q204 ${actionPulse ? 94 : 74} 196 ${actionPulse ? 78 : 58} Z`} fill="#88C4FF" opacity="0.8" />
              <text x="236" y="72" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="16" fill="#5A95E8" opacity={0.4 + t * 0.6}>
                O₂
              </text>
            </>
          )}
          <g transform="translate(86, 128)">
            <rect x="0" y="0" width="22" height="44" rx="5" fill={mixHex('#B8C4D4', '#A84E24', t)} stroke="#354052" strokeWidth="3" />
            <path d="M22 12 H178 L206 22 L178 32 H22 Z" fill={mixHex('#CBD5E1', '#C45B2A', t)} stroke="#354052" strokeWidth="3" strokeLinejoin="round" />
            {t > 0.12 &&
              [42, 78, 118, 152, 174].map((x, i) => (
                <circle key={i} cx={x} cy={18 + (i % 2) * 8} r={lerp(2, 6.5, t)} fill="#8C3A16" opacity={t * 0.85} />
              ))}
          </g>
        </g>
      )}

      {/* 11. Makanan / buah membusuk */}
      {scene === 'food_spoil' && (
        <g>
          {t > 0.35 &&
            [154, 190, 226].map((x, i) => (
              <path
                key={i}
                d={`M${x} 96 Q${x - 8} 76 ${x + 6} 58`}
                fill="none"
                stroke="#8D9E57"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={(t - 0.3) * 1.3}
              />
            ))}
          <path d="M110 150 Q190 218 270 150 Z" fill="#FFFFFF" stroke="#354052" strokeWidth="3" />
          <path d="M118 150 Q190 100 262 150 Z" fill={mixHex('#FFF8D9', '#B6A868', t)} stroke="#354052" strokeWidth="2.8" />
          {t > 0.18 &&
            [
              [152, 138], [186, 126], [220, 140], [174, 146], [206, 134],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={lerp(2, 7.5, t)} fill={i % 2 === 0 ? '#6E7F3E' : '#5E4B32'} opacity={t * 0.9} />
            ))}
          {t > 0 && (
            <text x="190" y="34" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="11.5" fill="#596B1F">
              Hari ke-{Math.max(1, Math.round(t * 5))}
            </text>
          )}
        </g>
      )}

      {/* 12. Apel dikupas lalu berubah kecokelatan (2 TAHAP INTERAKTIF!) */}
      {scene === 'apple_brown' && (
        <g>
          {/* Oksigen muncul setelah apel terkupas */}
          {peelT >= 0.95 && (
            <>
              <text x="276" y="70" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="15" fill="#5A95E8" opacity={0.45 + brownT * 0.55}>
                + O₂
              </text>
              <text x="72" y="92" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="13" fill="#5A95E8" opacity={0.35 + brownT * 0.65}>
                O₂
              </text>
            </>
          )}
          {/* Tangkai & daun */}
          <path d="M190 66 Q192 46 204 42" stroke="#6E4B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M198 54 Q224 40 232 62 Q212 68 198 54 Z" fill="#77C68E" stroke="#354052" strokeWidth="2.4" />
          {/* Daging apel putih berubah cokelat setelah terkupas */}
          <path
            d="M190 74 C142 54 114 98 122 146 C128 182 158 202 190 190 C222 202 252 182 258 146 C266 98 238 54 190 74 Z"
            fill={mixHex('#FFFDF2', '#C58A52', brownT)}
            stroke="#354052"
            strokeWidth="3"
          />
          {/* Biji apel samar */}
          {peelT > 0.3 && (
            <g opacity={Math.min(1, (peelT - 0.3) * 1.4)}>
              <ellipse cx="178" cy="136" rx="4" ry="7" fill="#593B25" />
              <ellipse cx="202" cy="136" rx="4" ry="7" fill="#593B25" />
            </g>
          )}
          {/* Lapisan kulit merah yang ikut terkupas saat digosok user! */}
          {peelT < 0.99 && (
            <g opacity={1 - peelT * 0.92}>
              <path
                d={`M190 74 C142 54 114 98 122 146 C128 182 158 202 190 190 C222 202 252 182 258 146 C266 98 238 54 190 74 Z`}
                fill="#F26C82"
                stroke="#354052"
                strokeWidth="3"
                clipPath={`inset(0 ${Math.round(peelT * 100)}% 0 0)`}
              />
            </g>
          )}
          {/* Pita kulit merah menggulung di samping saat sedang dikupas */}
          {peelT > 0.08 && peelT < 0.99 && (
            <path
              d={`M${256 - peelT * 75} 152 Q${282 - peelT * 40} 184 268 202`}
              fill="none"
              stroke="#E55872"
              strokeWidth="7"
              strokeLinecap="round"
            />
          )}
          {/* Alat pengupas interaktif saat tahap 1 (mengupas) */}
          {peelT < 0.98 && interactive && (() => {
            const px = toolPos ? Math.max(120, Math.min(265, toolPos.x)) : 210;
            const py = toolPos ? Math.max(66, Math.min(186, toolPos.y)) : 122;
            return (
              <g transform={`translate(${px}, ${py}) rotate(-32)`}>
                <rect x="-5" y="6" width="10" height="36" rx="5" fill="#A9C9F5" stroke="#354052" strokeWidth="2.2" />
                <path d="M-10 -6 H10 L7 8 H-7 Z" fill="#E2E8F0" stroke="#354052" strokeWidth="2" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#606E82" strokeWidth="2" />
              </g>
            );
          })()}
          {/* Label tahap kecil */}
          {interactive && (
            <text x="190" y="34" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="11.5" fill={peelT < 0.98 ? '#B03A57' : '#2F5FA1'}>
              {peelT < 0.98 ? `Tahap 1: Mengupas (${Math.round(peelT * 100)}%)` : `Tahap 2: Oksidasi Udara (${Math.round(brownT * 100)}%)`}
            </text>
          )}
        </g>
      )}

      {/* 13. BARU — Beras dimasak di Rice Cooker jadi Nasi (Perubahan Kimia) */}
      {scene === 'rice_cooker' && (
        <g>
          {/* Uap hangat naik saat memasak */}
          {t > 0.12 &&
            [156, 190, 224].map((x, idx) => (
              <path
                key={idx}
                d={`M${x} ${64 - t * 8} Q${x - 10} ${42 - t * 10} ${x + 4} ${22 - t * 10}`}
                fill="none"
                stroke="#B8CCE3"
                strokeWidth="4.6"
                strokeLinecap="round"
                opacity={t < 0.95 ? Math.min(0.95, t * 1.2) : 0.65}
              />
            ))}
          {/* Tutup rice cooker — sedikit terbuka saat matang */}
          <g transform={`translate(114, 96) rotate(${t >= 0.95 ? -28 : 0})`} style={{ transition: 'transform 450ms cubic-bezier(0.34, 1.32, 0.64, 1)' }}>
            <path d="M0 0 Q76 -52 152 0 Z" fill="#F2F6FC" stroke="#354052" strokeWidth="3" strokeLinejoin="round" />
            <rect x="60" y="-32" width="32" height="10" rx="5" fill="#FFC9D4" stroke="#354052" strokeWidth="2.2" />
          </g>
          {/* Isi panci terlihat di atas saat terbuka (nasi pulen!) */}
          {t >= 0.95 && (
            <ellipse cx="190" cy="98" rx="64" ry="18" fill="#FFFDF4" stroke="#E0D8C3" strokeWidth="2" />
          )}
          {/* Badan rice cooker pastel */}
          <path d="M110 96 H270 V174 Q270 198 246 198 H134 Q110 198 110 174 Z" fill="#FFF0F4" stroke="#354052" strokeWidth="3.2" />
          {/* Strip lavender */}
          <rect x="112" y="108" width="156" height="14" fill="#D9C9F5" />
          {/* Panel indikator COOK / WARM */}
          <rect x="150" y="132" width="80" height="48" rx="12" fill="#FFFFFF" stroke="#354052" strokeWidth="2.2" />
          <circle cx="170" cy="146" r="5" fill={t > 0.05 && t < 0.95 ? '#FF6B81' : '#E2E8F0'} stroke="#354052" strokeWidth="1.4" />
          <text x="180" y="149" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="8.5" fill="#354052">COOK</text>
          <circle cx="170" cy="166" r="5" fill={t >= 0.95 ? '#48C29C' : '#E2E8F0'} stroke="#354052" strokeWidth="1.4" />
          <text x="180" y="169" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="8.5" fill="#354052">WARM</text>
          {/* Status teks di atas */}
          <text x="190" y="218" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="10.5" fill={t >= 0.95 ? '#1F6E52' : '#B03A57'}>
            {t < 0.05 ? 'Siap dimasak' : t < 0.95 ? 'Sedang memasak beras...' : 'Nasi pulen sudah matang!'}
          </text>
        </g>
      )}
    </svg>
  );
}
