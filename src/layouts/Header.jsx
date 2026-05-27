// src/layouts/Header.jsx
import React from 'react';

export default function Header() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header" id="site-header-nav">
      <div className="container header-container">
        <a href="/" className="logo-group">
          <span className="logo-text">Vibe<span className="accent-text">Cast</span></span>
        </a>
        
        <nav className="nav-links" aria-label="Main Navigation">
          <button onClick={() => scrollToSection('features')} className="nav-btn">Features</button>
          <button onClick={() => scrollToSection('how-it-works')} className="nav-btn">How it Works</button>
          <button onClick={() => scrollToSection('pricing')} className="nav-btn">Pricing</button>
        </nav>

        <div className="header-cta">
          <button onClick={() => scrollToSection('waitlist')} className="cta-btn-sm transition-base">
            Get Early Access
          </button>
        </div>
      </div>
    </header>
  );
}
