"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo-mark" onClick={closeMenu}>
          <div className="logo-icon">AJ</div>
          <div>
            <div
              style={{
                fontSize: "13px",
                textTransform: "uppercase",
              }}
            >
              AJ Painting &amp; Cleaning
            </div>
            <div style={{ fontSize: "11px", color: "var(--aj-gray)" }}>
              Manchester, New Hampshire
            </div>
          </div>
        </Link>

        <div className="header-right">
          {/* CTA principal – SEMPRE visível, inclusive no mobile */}
          <div className="header-cta">
            <a className="btn-small" href="tel:16038203263">
              Call (603) 820-3263
            </a>
          </div>

          {/* Botão hambúrguer – só aparece no mobile (CSS controla) */}
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
            aria-label="Open navigation"
            onClick={toggleMenu}
          >
            <span />
            <span />
          </button>

          {/* Menu – normal no desktop, dropdown no mobile */}
          <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
            <a href="/#services" onClick={closeMenu}>
              Services
            </a>
            <a href="/#gallery" onClick={closeMenu}>
              Gallery
            </a>
            <a href="/#reviews" onClick={closeMenu}>
              Reviews
            </a>
            <a href="/#areas" onClick={closeMenu}>
              Service Areas
            </a>
            <Link href="/painting" onClick={closeMenu}>
              Painting
            </Link>
            <Link href="/cleaning" onClick={closeMenu}>
              Cleaning
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
