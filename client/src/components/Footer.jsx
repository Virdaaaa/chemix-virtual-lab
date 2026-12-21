import React from 'react';
import Logo from './Logo';
import { FEATURES } from '../config/features';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Logo size={32} />
          <div>
            <strong style={{ color: 'var(--text-dark)', fontFamily: 'var(--font-heading)' }}>
              CHEMIX
            </strong>{' '}
            — Laboratorium Kimia Virtual
            <div style={{ fontSize: '0.8rem' }}>Mix, Explore &amp; Discover! • Media Belajar IPA SMP</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontWeight: 700, fontSize: '0.88rem' }}>
          {FEATURES.SHOW_MIXING_LAB && (
            <button type="button" onClick={() => onNavigate('mixing-lab')}>Lab Pencampuran</button>
          )}
          <button type="button" onClick={() => onNavigate('changes-lab')}>Perubahan Fisika &amp; Kimia</button>
          <button type="button" onClick={() => onNavigate('acid-base-lab')}>Detektor Asam &amp; Basa</button>
          <button type="button" onClick={() => onNavigate('quiz')}>Tantangan Kimia</button>
        </div>

        <div style={{ fontSize: '0.8rem' }}>
          Simulasi bersifat edukatif (representasi konsep sains).
        </div>
      </div>
    </footer>
  );
}
