import React from 'react';

export default function ChemiMascot({ mood = 'happy', size = 128, className = '' }) {
  const renderEyes = () => {
    if (mood === 'excited' || mood === 'proud') {
      return (
        <>
          <path d="M51 64 Q56 58 61 64" stroke="#354052" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M79 64 Q84 58 89 64" stroke="#354052" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </>
      );
    }
    if (mood === 'oops') {
      return (
        <>
          <path d="M52 60 L60 68 M60 60 L52 68" stroke="#354052" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M80 60 L88 68 M88 60 L80 68" stroke="#354052" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <circle cx="56" cy="64" r="4.2" fill="#354052" />
        <circle cx="54.8" cy="62.5" r="1.4" fill="#FFFFFF" />
        <circle cx="84" cy="64" r="4.2" fill="#354052" />
        <circle cx="82.8" cy="62.5" r="1.4" fill="#FFFFFF" />
      </>
    );
  };

  const renderMouth = () => {
    if (mood === 'excited') {
      return <path d="M62 76 Q70 86 78 76 Z" fill="#E97D95" stroke="#354052" strokeWidth="2.2" strokeLinejoin="round" />;
    }
    if (mood === 'thinking' || mood === 'curious') {
      return <circle cx="72" cy="79" r="3.6" fill="#E97D95" stroke="#354052" strokeWidth="2.2" />;
    }
    if (mood === 'oops') {
      return <path d="M63 81 Q70 74 77 81" stroke="#354052" strokeWidth="2.8" fill="none" strokeLinecap="round" />;
    }
    return <path d="M61 76 Q70 84 79 76" stroke="#354052" strokeWidth="2.8" fill="none" strokeLinecap="round" />;
  };

  return (
    <div className={`chemi-wrapper ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Maskot ilmuwan CHEMI (${mood})`}
      >
        {/* Aura lembut */}
        <circle cx="70" cy="72" r="56" fill="#FFF0C9" opacity="0.52" />

        {/* Tangan & tabung reaksi kecil di kanan */}
        <path
          d="M99 102 L114 91"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M99 102 L114 91"
          stroke="#354052"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="115" cy="90" r="6" fill="#FFE0CC" stroke="#354052" strokeWidth="2.2" />
        <g transform="translate(112, 68) rotate(12)">
          <rect x="0" y="0" width="11" height="24" rx="5.5" fill="#FFFFFF" stroke="#354052" strokeWidth="2.2" />
          <rect x="2" y="11" width="7" height="11" rx="3.5" fill="#BDE8D5" />
          <line x1="-1.5" y1="0" x2="12.5" y2="0" stroke="#354052" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Tangan kiri */}
        <path d="M41 102 L27 98" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" />
        <circle cx="26" cy="98" r="5.8" fill="#FFE0CC" stroke="#354052" strokeWidth="2.2" />

        {/* Jas laboratorium putih */}
        <path
          d="M40 128 C40 100 50 92 70 92 C90 92 100 100 100 128 Z"
          fill="#FFFFFF"
          stroke="#354052"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Kerah & kemeja baby blue */}
        <path d="M58 93 L70 112 L82 93 Z" fill="#A9C9F5" stroke="#354052" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M70 112 V128" stroke="#354052" strokeWidth="2.2" />
        {/* Kerah jas */}
        <path d="M52 94 L62 110 L56 116 L46 98 Z" fill="#F2F6FC" stroke="#354052" strokeWidth="2" strokeLinejoin="round" />
        <path d="M88 94 L78 110 L84 116 L94 98 Z" fill="#F2F6FC" stroke="#354052" strokeWidth="2" strokeLinejoin="round" />
        {/* Saku jas */}
        <rect x="78" y="114" width="12" height="10" rx="2.5" fill="#E7F1FD" stroke="#354052" strokeWidth="1.8" />
        <line x1="81" y1="110" x2="81" y2="114" stroke="#FFC9D4" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="86" y1="109" x2="86" y2="114" stroke="#D9C9F5" strokeWidth="2.6" strokeLinecap="round" />

        {/* Rambut belakang */}
        <ellipse cx="70" cy="48" rx="33" ry="27" fill="#5D4B7A" stroke="#354052" strokeWidth="2.6" />
        {/* Jambul lucu */}
        <path
          d="M66 23 C62 12 76 11 75 23 C81 17 89 23 82 29"
          fill="#5D4B7A"
          stroke="#354052"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Wajah */}
        <circle cx="70" cy="64" r="29" fill="#FFE6D5" stroke="#354052" strokeWidth="2.8" />
        {/* Poni */}
        <path
          d="M42 54 C48 40 60 36 72 42 C82 37 94 42 98 54 C91 49 81 49 74 52 C65 46 53 48 42 54 Z"
          fill="#5D4B7A"
          stroke="#354052"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Pipi merona */}
        <ellipse cx="49" cy="74" rx="5.5" ry="3.2" fill="#FFC9D4" opacity="0.85" />
        <ellipse cx="91" cy="74" rx="5.5" ry="3.2" fill="#FFC9D4" opacity="0.85" />

        {/* Kacamata bulat */}
        <circle cx="56" cy="64" r="11.5" fill="rgba(231, 241, 253, 0.55)" stroke="#354052" strokeWidth="2.6" />
        <circle cx="84" cy="64" r="11.5" fill="rgba(231, 241, 253, 0.55)" stroke="#354052" strokeWidth="2.6" />
        <path d="M67.5 64 H72.5" stroke="#354052" strokeWidth="2.6" strokeLinecap="round" />
        {/* Kilau kacamata */}
        <path d="M49 58 Q51 56 54 56" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
        <path d="M77 58 Q79 56 82 56" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

        {renderEyes()}
        {renderMouth()}

        {/* Simbol ekspresi kecil */}
        {(mood === 'excited' || mood === 'proud') && (
          <path d="M25 46 L27 40 L29 46 L35 48 L29 50 L27 56 L25 50 L19 48 Z" fill="#FFD166" />
        )}
        {(mood === 'thinking' || mood === 'curious') && (
          <text x="104" y="42" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="22" fill="#8F6FDC">
            ?
          </text>
        )}
      </svg>
    </div>
  );
}
