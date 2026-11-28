"use client";

import { useState } from "react";

export default function Header({ landing = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container header-top-inner">
          <span>ISO 9001-2015 Certified</span>
          <a href="tel:+919876543210">Call: 9876543210</a>
        </div>
      </div>
      <div className="container nav-wrap">
        <a className="brand" href="/" aria-label="First Choice Gold home">
          <img className="brand-logo" src="/first-choice-gold-logo.png" alt="First Choice Gold" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
        <nav id="primary-navigation" className={`desktop-nav${menuOpen ? " is-open" : ""}`}>
          <a href="/" onClick={closeMenu}>Home</a>
          {!landing && <a href="/#about" onClick={closeMenu}>About</a>}
          {!landing && <a href="/#services" onClick={closeMenu}>Services</a>}
          {!landing && <a href="/#how-it-works" onClick={closeMenu}>How it works</a>}
          <a className="nav-sell" href="/landing" onClick={closeMenu}>Sell Your Gold</a>
          <a href="/#branches" onClick={closeMenu}>Branches</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-call" href="tel:+919876543210">☎ <span>9876543210</span></a>
        </div>
      </div>
    </header>
  );
}
