import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { FEATURES } from '../config/features';

const NAV_ITEMS = [
  { id: 'landing', label: 'Beranda' },
  { id: 'lab-selection', label: 'Pilih Lab' },
  ...(FEATURES.SHOW_MIXING_LAB ? [{ id: 'mixing-lab', label: 'Lab Campur' }] : []),
  { id: 'changes-lab', label: 'Fisika & Kimia' },
  { id: 'acid-base-lab', label: 'Uji Lakmus' },
  { id: 'quiz', label: 'Kuis Kimia' },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleGo = (page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="logo-btn"
          onClick={() => handleGo('landing')}
          aria-label="Kembali ke beranda CHEMIX"
        >
          <Logo size={40} />
          <div className="logo-text-wrap">
            <span className="logo-title">
              CHEM<span>IX</span>
            </span>
            <span className="logo-tagline">Mix, Explore &amp; Discover!</span>
          </div>
        </button>

        <nav className="nav-links" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleGo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav className={`mobile-nav-drawer ${menuOpen ? 'open' : ''}`} aria-label="Navigasi seluler">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => handleGo(item.id)}
            style={{ textAlign: 'left' }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
