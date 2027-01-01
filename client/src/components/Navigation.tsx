/**
 * Navigation — Urmila Menon
 * White background, crimson red CTA "Book Urmila"
 * Nav: Book · Community · Speaking · Programs · About · Contact
 *
 * Links are of two kinds: "#section" anchors that live on the home page, and
 * "/route" links to standalone pages. From a standalone page an anchor has no
 * target to scroll to, so it routes back home with the hash instead.
 */

import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { COMMUNITY_PATH } from "@/lib/community";
import { scrollToSection, scrollToTop } from "@/lib/scroll";

/** "#book" → "/#book", so the href resolves from any page even before JS runs. */
const toHref = (href: string) => (href.startsWith("#") ? `/${href}` : href);

const isActive = (href: string, location: string) =>
  !href.startsWith("#") && location === href;

// Hash entries stay in on-page section order so anchor jumps always move forward.
const navLinks = [
  { href: "/keynotes", label: "Keynotes" },
  { href: "/color-coded-conversations", label: "Experiences" },
  { href: "/schools", label: "Schools" },
  { href: "/author", label: "Author & Book" },
  { href: "#about", label: "About" },
  { href: COMMUNITY_PATH, label: "Community" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The mobile menu is a fixed full-screen overlay; without this the page behind
  // it still scrolls under your finger.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);

    if (!href.startsWith("#")) {
      if (location !== href) window.location.assign(href);
      return;
    }

    if (location !== "/") {
      if (href === "#contact" && document.getElementById("contact")) scrollToSection(href);
      else window.location.assign(`/${href}`);
      return;
    }

    scrollToSection(href);
  };

  const handleHomeClick = () => {
    setMenuOpen(false);
    if (location !== "/") {
      window.location.assign("/");
      return;
    }
    scrollToTop();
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
              href="/"
              onClick={(e) => { e.preventDefault(); handleHomeClick(); }}
              className="flex flex-col leading-none max-[365px]:scale-90 origin-left"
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
                Keynote Speaker · Author
              </span>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {/* Real hrefs, so these are crawlable and cmd-clickable; the
                      handler takes over for the smooth in-page scroll. */}
                  <a
                    href={toHref(link.href)}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.8125rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: isActive(link.href, location) ? "#CC0000" : "#444444",
                      textDecoration: "none",
                      transition: "color 180ms",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#CC0000")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = isActive(link.href, location) ? "#CC0000" : "#444444")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <a
              href={location === "/community" ? "/#contact" : "#contact"}
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="inline-flex min-h-11 items-center ml-auto mr-2 xl:mx-0 whitespace-nowrap px-2 sm:px-6 py-2"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                backgroundColor: "#CC0000",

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
              className="xl:hidden flex flex-col gap-1.5 p-2"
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
        className="fixed inset-0 z-40 xl:hidden flex flex-col transition-all duration-300"
        style={{
          backgroundColor: "#FFFFFF",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          // Without this the closed menu's links stay in the tab order.
          visibility: menuOpen ? "visible" : "hidden",
        }}
      >
        <div className="flex flex-col items-center justify-center flex-1 gap-6">
          <div className="mb-4 text-center">
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 600, color: "#2D2D2D" }}>
              Urmila Menon
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.5625rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#CC0000", marginTop: "4px" }}>
              Keynote Speaker · Author
            </div>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={toHref(link.href)}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2rem",
                fontWeight: 400,
                color: isActive(link.href, location) ? "#CC0000" : "#2D2D2D",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={location === "/community" ? "/#contact" : "#contact"}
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
