import React from 'react';

export function IngredientBottleArt({ ingredient }) {
  if (!ingredient) return null;
  const { iconType, color, bottleTint, accent, capColor } = ingredient;

  return (
    <>
      {/* Botol Cuka */}
      {iconType === 'vinegar_bottle' && (
        <g>
          <rect x="24" y="6" width="16" height="9" rx="3" fill={capColor} stroke="#354052" strokeWidth="2.4" />
          <path d="M25 15 H39 L41 24 Q47 26 47 34 V51 Q47 56 42 56 H22 Q17 56 17 51 V34 Q17 26 23 24 Z" fill={bottleTint} stroke="#354052" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="19" y="34" width="26" height="20" rx="5" fill={color} />
          <rect x="23" y="37" width="18" height="10" rx="2.5" fill="#FFFFFF" opacity="0.92" />
          <path d="M27 42 H37" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="30" r="2.2" fill="#FFFFFF" opacity="0.7" />
        </g>
      )}

      {/* Toples Baking Soda */}
      {iconType === 'powder_jar' && (
        <g>
          <rect x="18" y="9" width="28" height="9" rx="4" fill={capColor} stroke="#354052" strokeWidth="2.4" />
          <rect x="15" y="18" width="34" height="38" rx="9" fill={bottleTint} stroke="#354052" strokeWidth="2.5" />
          <path d="M17 38 Q32 30 47 38 V49 Q47 54 42 54 H22 Q17 54 17 49 Z" fill={color} />
          <rect x="22" y="24" width="20" height="10" rx="3" fill="#FFFFFF" opacity="0.9" />
          <circle cx="26" cy="45" r="2" fill="#FFFFFF" />
          <circle cx="34" cy="47" r="2.2" fill="#FFFFFF" />
          <circle cx="40" cy="43" r="1.8" fill="#FFFFFF" />
          <path d="M27 29 H37" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {/* Labu Erlenmeyer Air */}
      {iconType === 'water_flask' && (
        <g>
          <rect x="25" y="7" width="14" height="6" rx="2.5" fill={capColor} stroke="#354052" strokeWidth="2.4" />
          <path d="M26 13 H38 V23 L50 47 Q52 55 44 55 H20 Q12 55 14 47 L26 23 Z" fill={bottleTint} stroke="#354052" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M19 37 H45 L48.2 46.5 Q49.5 52.5 43.5 52.5 H20.5 Q14.5 52.5 15.8 46.5 Z" fill={color} />
          <circle cx="26" cy="44" r="2.8" fill="#FFFFFF" opacity="0.75" />
          <circle cx="37" cy="47" r="2" fill="#FFFFFF" opacity="0.75" />
          <path d="M23 32 L29 22" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        </g>
      )}

      {/* Tabung Kristal Garam Dapur */}
      {iconType === 'salt_shaker' && (
        <g>
          <path d="M21 15 Q32 4 43 15 V19 H21 Z" fill={capColor} stroke="#354052" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="28" cy="11" r="1.2" fill="#FFFFFF" />
          <circle cx="32" cy="9.5" r="1.2" fill="#FFFFFF" />
          <circle cx="36" cy="11" r="1.2" fill="#FFFFFF" />
          <path d="M18 19 H46 L43 52 Q42 56 38 56 H26 Q22 56 21 52 Z" fill={bottleTint} stroke="#354052" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20.5 34 Q32 28 43.5 34 L41.5 51 Q41 53.5 38 53.5 H26 Q23 53.5 22.5 51 Z" fill={color} />
          <rect x="25" y="40" width="5" height="5" rx="1" fill="#FFFFFF" transform="rotate(15 27.5 42.5)" />
          <rect x="34" y="43" width="4.5" height="4.5" rx="1" fill="#FFFFFF" transform="rotate(-12 36 45)" />
          <rect x="29" y="34" width="3.5" height="3.5" rx="0.8" fill="#FFFFFF" />
          <path d="M26 26 H38" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {/* Teko Minyak Goreng */}
      {iconType === 'oil_carafe' && (
        <g>
          <rect x="26" y="7" width="12" height="7" rx="3" fill={capColor} stroke="#354052" strokeWidth="2.4" />
          <path d="M40 24 Q52 24 51 35 Q50 43 43 43" stroke="#354052" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M27 14 H37 L42 26 Q47 36 45 48 Q44 55 37 55 H25 Q18 55 17 48 Q15 36 20 26 Z" fill={bottleTint} stroke="#354052" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18.5 35 Q31 31 43.5 35 Q44.5 42 43 48 Q42 52.5 37 52.5 H25 Q20 52.5 19 48 Q17.5 42 18.5 35 Z" fill={color} />
          <ellipse cx="26" cy="41" rx="3" ry="5" fill="#FFFFFF" opacity="0.65" />
          <path d="M20 18 L13 13" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="11.5" cy="18.5" r="2.2" fill={color} />
        </g>
      )}
    </>
  );
}

export default function IngredientBottleIcon({ ingredient, size = 50, tilted = false }) {
  if (!ingredient) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: tilted ? 'rotate(-36deg)' : 'none',
        transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        overflow: 'visible',
      }}
      aria-hidden="true"
    >
      <IngredientBottleArt ingredient={ingredient} />
    </svg>
  );
}
