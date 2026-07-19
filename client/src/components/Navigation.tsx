/**
 * Navigation — Urmila Menon
 * White background, crimson red CTA "Book Urmila"
 * Nav: Home · Speaking · Programs · Book · About · Contact
 */

import { useState, useEffect } from "react";

// Order mirrors the on-page section order so anchor jumps always move forward.
const navLinks = [
  { href: "#book", label: "Book" },
  { href: "#speaking", label: "Speaking" },
  { href: "#programs", label: "Programs" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled ? "1px solid #E5E5E5" : "1px solid transparent",
          boxShadow: scrolled ? "0 1px 16px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="container">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo / Wordmark */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex flex-col leading-none"
              aria-label="Urmila Menon — Home"
            >
              <span
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: "1.125rem",
                  letterSpacing: "0.02em",
                  color: "#2D2D2D",
                  lineHeight: 1.1,
                }}
              >
                Urmila Menon
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.5rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#CC0000",
                  marginTop: "3px",
                }}
              >
                TEDx Speaker · Author · Educator · Artist
              </span>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.8125rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#444444",
                      transition: "color 180ms",
                      background: "none",
                      border: "none",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#CC0000")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#444444")}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="hidden md:inline-flex items-center gap-2"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                backgroundColor: "#CC0000",
                padding: "0.625rem 1.5rem",
                transition: "background-color 180ms",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#AA0000")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#CC0000")}
            >
              Book Urmila
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block w-5 h-0.5 transition-all duration-200"
                  style={{
                    backgroundColor: "#2D2D2D",
                    transform:
                      menuOpen && i === 0 ? "translateY(8px) rotate(45deg)" :
                      menuOpen && i === 2 ? "translateY(-8px) rotate(-45deg)" : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col transition-all duration-300"
        style={{
          backgroundColor: "#FFFFFF",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
        }}
      >
        <div className="flex flex-col items-center justify-center flex-1 gap-6">
          <div className="mb-4 text-center">
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 600, color: "#2D2D2D" }}>
              Urmila Menon
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.5625rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#CC0000", marginTop: "4px" }}>
              TEDx Speaker · Author · Educator · Artist
            </div>
          </div>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2rem",
                fontWeight: 400,
                color: "#2D2D2D",
                background: "none",
                border: "none",
              }}
            >
              {link.label}
            </button>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); setMenuOpen(false); }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#FFFFFF",
              backgroundColor: "#CC0000",
              padding: "0.75rem 2rem",
              marginTop: "1rem",
              textDecoration: "none",
            }}
          >
            Book Urmila
          </a>
        </div>
      </div>
    </>
  );
}
