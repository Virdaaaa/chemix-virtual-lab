import React, { useRef, useState } from 'react';

const PAPER_COLOR = {
  red: '#E86D83',
  blue: '#5A95E8',
};

const PAPER_STROKE = {
  red: '#B83F58',
  blue: '#2D60AD',
};

const STRIP_W = 26;
const STRIP_H = 112;
const LIQUID_Y = 186;
const BEAKER_LEFT = 114;
const BEAKER_RIGHT = 266;
const BEAKER_BOTTOM = 278;

const HOME_POS = {
  red: { x: 132, y: 18 },
  blue: { x: 222, y: 18 },
};

const DIPPED_POS = {
  red: { x: 148, y: 108 },
  blue: { x: 206, y: 108 },
};

export default function LitmusLabSVG({
  solution,
  positions,
  onChangePosition,
  redTested,
  blueTested,
  wetDepth,
  onDipContact,
}) {
  const svgRef = useRef(null);
  const [dragging, setDragging] = useState(null); // { color, offsetX, offsetY }
  const [ripple, setRipple] = useState(null); // { x, key }

  const clientToSvg = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const converted = pt.matrixTransform(ctm.inverse());
    return { x: converted.x, y: converted.y };
  };

  const isInsideBeakerX = (x) => {
    const center = x + STRIP_W / 2;
    return center > BEAKER_LEFT + 14 && center < BEAKER_RIGHT - 14;
  };

  const handlePointerDown = (e, color) => {
    e.preventDefault();
    e.stopPropagation();
    const pt = clientToSvg(e.clientX, e.clientY);
    const pos = positions[color];
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging({
      color,
      offsetX: pt.x - pos.x,
      offsetY: pt.y - pos.y,
    });
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    e.preventDefault();
    const pt = clientToSvg(e.clientX, e.clientY);
    const nextX = Math.max(46, Math.min(308, pt.x - dragging.offsetX));
    const nextY = Math.max(10, Math.min(162, pt.y - dragging.offsetY));

    onChangePosition(dragging.color, { x: nextX, y: nextY });

    // Cek kontak real-time ujung kertas dengan permukaan cairan!
    const bottomY = nextY + STRIP_H;
    const overLiquid = isInsideBeakerX(nextX);
    if (overLiquid && bottomY >= LIQUID_Y) {
      const currentDepth = Math.min(58, Math.max(10, bottomY - LIQUID_Y));
      const alreadyTested = dragging.color === 'red' ? redTested : blueTested;
      if (!alreadyTested) {
        setRipple({ x: nextX + STRIP_W / 2, key: Date.now() });
      }
      onDipContact(dragging.color, currentDepth);
    }
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    const color = dragging.color;
    const pos = positions[color];
    const bottomY = pos.y + STRIP_H;
    const overLiquid = isInsideBeakerX(pos.x);

    if (overLiquid && bottomY >= LIQUID_Y) {
      // Snap rapi ke dalam larutan
      onChangePosition(color, { ...DIPPED_POS[color] });
      onDipContact(color, Math.max(42, Math.min(58, bottomY - LIQUID_Y)));
    } else if (pos.y < 60) {
      // Kembali rapi ke gantungan di atas
      onChangePosition(color, { ...HOME_POS[color] });
    } else {
      // Jika ditarik keluar di atas gelas, biarkan menggantung di rak supaya rapi & hasil tetap terlihat
      onChangePosition(color, { ...HOME_POS[color] });
    }
    setDragging(null);
  };

  const renderStrip = (color, isTested) => {
    const pos = positions[color];
    const isThisDragging = dragging?.color === color;
    const dryColor = PAPER_COLOR[color];
    const strokeColor = PAPER_STROKE[color];
    const resultKey = color === 'red' ? solution.redPaperResult : solution.bluePaperResult;
    const wetColor = isTested ? PAPER_COLOR[resultKey] : dryColor;

    // Tinggi bagian basah yang berubah warna (mempertahankan kedalaman maksimum setelah dicelup)
    const activeWetH = isTested ? Math.max(38, wetDepth[color] || 42) : 0;
    const wetStartY = STRIP_H - activeWetH;
    const labelText = color === 'red' ? 'Lakmus Merah' : 'Lakmus Biru';
    const labelColor = color === 'red' ? '#B03A57' : '#2F5FA1';

    return (
      <g
        key={color}
        transform={`translate(${pos.x}, ${pos.y}) ${isThisDragging ? 'scale(1.06)' : ''}`}
        style={{
          cursor: isThisDragging ? 'grabbing' : 'grab',
          transition: isThisDragging ? 'none' : 'transform 380ms cubic-bezier(0.34, 1.32, 0.64, 1)',
          touchAction: 'none',
          filter: isThisDragging ? 'drop-shadow(0 8px 14px rgba(53,64,82,0.22))' : 'none',
        }}
        onPointerDown={(e) => handlePointerDown(e, color)}
        role="button"
        aria-label={`Tarik ${labelText} ke dalam larutan`}
      >
        {/* Pegangan karet / penjepit agar terlihat jelas bisa ditarik */}
        <rect
          x="3"
          y="-13"
          width="20"
          height="16"
          rx="4"
          fill={isThisDragging ? '#FFF0C9' : '#E2E8F0'}
          stroke="#354052"
          strokeWidth="2"
        />
        <line x1="9" y1="-7" x2="17" y2="-7" stroke="#606E82" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="9" y1="-3" x2="17" y2="-3" stroke="#606E82" strokeWidth="1.8" strokeLinecap="round" />

        {/* Kertas utama (bagian atas kering) */}
        <rect
          x="0"
          y="0"
          width={STRIP_W}
          height={STRIP_H}
          rx="5"
          fill={dryColor}
          stroke={strokeColor}
          strokeWidth="2.2"
        />

        {/* Bagian bawah yang sudah tercelup */}
        {activeWetH > 0 && (
          <>
            <rect
              x="1.2"
              y={wetStartY}
              width={STRIP_W - 2.4}
              height={activeWetH - 1.2}
              rx="3.5"
              fill={wetColor}
              style={{ transition: 'fill 480ms ease' }}
            />
            <line
              x1="2"
              y1={wetStartY}
              x2={STRIP_W - 2}
              y2={wetStartY}
              stroke="rgba(255,255,255,0.78)"
              strokeWidth="2"
              strokeDasharray="3 2"
            />
          </>
        )}

        {/* Label kecil */}
        <text
          x={STRIP_W / 2}
          y="-19"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="10"
          fill={labelColor}
        >
          {color === 'red' ? 'Merah' : 'Biru'}
        </text>

        {/* Panah ajakan lembut bila belum pernah ditarik */}
        {!isTested && !isThisDragging && pos.y < 40 && (
          <g transform={`translate(${STRIP_W / 2}, ${STRIP_H + 14})`}>
            <path
              d="M0 -6 V4 M-4.5 0 L0 5 L4.5 0"
              stroke={labelColor}
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.72"
            />
          </g>
        )}
      </g>
    );
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 380 314"
      style={{
        width: '100%',
        maxWidth: 420,
        height: 'auto',
        overflow: 'visible',
        touchAction: 'none',
        userSelect: 'none',
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="img"
      aria-label={`Uji tarik dan celup kertas lakmus pada ${solution.name}`}
    >
      <defs>
        <clipPath id="litmusBeakerClipV2">
          <path d={`M${BEAKER_LEFT} 148 H${BEAKER_RIGHT} V256 Q${BEAKER_RIGHT} ${BEAKER_BOTTOM} ${BEAKER_RIGHT - 24} ${BEAKER_BOTTOM} H${BEAKER_LEFT + 24} Q${BEAKER_LEFT} ${BEAKER_BOTTOM} ${BEAKER_LEFT} 256 Z`} />
        </clipPath>
      </defs>

      {/* Meja lab */}
      <ellipse cx="190" cy="288" rx="142" ry="13" fill="#E3ECF8" />
      <rect x="40" y="284" width="300" height="14" rx="7" fill="#DCE6F5" />

      {/* Zona panduan lembut saat sedang menarik kertas */}
      {dragging && (
        <rect
          x={BEAKER_LEFT + 6}
          y={LIQUID_Y + 4}
          width={BEAKER_RIGHT - BEAKER_LEFT - 12}
          height="64"
          rx="12"
          fill="rgba(255,255,255,0.28)"
          stroke="#5B8FE0"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
      )}

      {/* Cairan larutan di dalam gelas */}
      <g clipPath="url(#litmusBeakerClipV2)">
        <rect
          x={BEAKER_LEFT}
          y={LIQUID_Y}
          width={BEAKER_RIGHT - BEAKER_LEFT}
          height={BEAKER_BOTTOM - LIQUID_Y + 4}
          fill={solution.liquidColor}
          opacity="0.93"
        />
        <path
          d={`M${BEAKER_LEFT} ${LIQUID_Y} Q152 ${LIQUID_Y - 5} 190 ${LIQUID_Y} T${BEAKER_RIGHT} ${LIQUID_Y}`}
          stroke="#FFFFFF"
          strokeWidth="3.2"
          fill="none"
          opacity="0.72"
        />
        {/* Riak permukaan saat kertas menyentuh cairan */}
        {ripple && (
          <ellipse
            key={ripple.key}
            cx={ripple.x}
            cy={LIQUID_Y + 2}
            rx="22"
            ry="5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            opacity="0.88"
          />
        )}
        <circle cx="138" cy="248" r="3.2" fill="#FFFFFF" opacity="0.6" />
        <circle cx="242" cy="232" r="4.2" fill="#FFFFFF" opacity="0.58" />
      </g>

      {/* Kertas lakmus dirender di depan cairan tetapi di belakang outline gelas */}
      {renderStrip('red', redTested)}
      {renderStrip('blue', blueTested)}

      {/* Dinding gelas kimia */}
      <path
        d={`M${BEAKER_LEFT - 8} 148 H${BEAKER_LEFT} V256 Q${BEAKER_LEFT} ${BEAKER_BOTTOM} ${BEAKER_LEFT + 24} ${BEAKER_BOTTOM} H${BEAKER_RIGHT - 24} Q${BEAKER_RIGHT} ${BEAKER_BOTTOM} ${BEAKER_RIGHT} 256 V148 H${BEAKER_RIGHT + 8}`}
        fill="none"
        stroke={dragging ? '#5F459E' : '#354052'}
        strokeWidth={dragging ? '4' : '3.5'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Label nama larutan */}
      <rect
        x="124"
        y="240"
        width="132"
        height="26"
        rx="13"
        fill="rgba(255,255,255,0.92)"
        stroke="rgba(53,64,82,0.16)"
        strokeWidth="1.5"
      />
      <text
        x="190"
        y="257"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="11"
        fill="#354052"
      >
        {solution.emoji} {solution.name.length > 16 ? solution.name.replace('Larutan ', '').replace('Air ', '') : solution.name}
      </text>

      {/* Kilau kaca */}
      <path
        d={`M${BEAKER_RIGHT - 14} 166 V252`}
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Badge hasil saat sudah diuji */}
      {(redTested || blueTested) && (
        <g transform="translate(282, 158)">
          <rect
            x="0"
            y="0"
            width="84"
            height="34"
            rx="17"
            fill={
              solution.category === 'asam'
                ? '#FFEDF1'
                : solution.category === 'basa'
                  ? '#E7F1FD'
                  : '#EAF8F1'
            }
            stroke={
              solution.category === 'asam'
                ? '#E86D83'
                : solution.category === 'basa'
                  ? '#5A95E8'
                  : '#48AB85'
            }
            strokeWidth="2.2"
          />
          <text
            x="42"
            y="21"
            textAnchor="middle"
            fontFamily="Poppins, sans-serif"
            fontWeight="800"
            fontSize="12"
            fill={
              solution.category === 'asam'
                ? '#B03A57'
                : solution.category === 'basa'
                  ? '#2F5FA1'
                  : '#1F6E52'
            }
          >
            {solution.label.toUpperCase()}
          </text>
        </g>
      )}
    </svg>
  );
}

export { HOME_POS, DIPPED_POS };
