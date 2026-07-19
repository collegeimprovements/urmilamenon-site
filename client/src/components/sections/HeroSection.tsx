/**
 * HeroSection — Urmila Menon
 * Colors: White (#FFFFFF) background, Crimson Red (#CC0000) accents, Charcoal (#2D2D2D) text
 * Real credentials: TEDx Speaker · #1 Amazon Bestselling Author · Educator · Creative Facilitator
 * Real positioning: Helping organisations build trust, strengthen communication and lead more human teams
 */

import { useEffect, useRef, useState } from "react";

const speakerKits = [
  {
    label: "Corporate Speaker Kit",
    description: "Keynotes, workshops & leadership programs",
    href: "/media/UrmilaMenonCorporateSpeakerPage_255f7cd8.pdf",
  },
  {
    label: "Author Talk Kit",
    description: "Color Coded — identity, culture & storytelling",
    href: "/media/UrmilaMenonAuthortalk_1eb53d51.pdf",
  },
  {
    label: "School Speaker Profile",
    description: "Assemblies, workshops & student programs",
    href: "/media/UrmilaMenonSchoolSpeakerProfile_06982db7.pdf",
  },
];

function SpeakerKitButton({ fadeIn }: { fadeIn: (delay: number) => React.CSSProperties }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative" style={{ ...fadeIn(820), marginTop: "1.25rem" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "0.8125rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#2D2D2D",
          background: "none",
          border: "none",
          padding: "0",
          cursor: "pointer",
          transition: "color 180ms",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#CC0000")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#2D2D2D")}
      >
        {/* Download icon */}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
          <path d="M8 2v8M5 7l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Download Speaker Kit
        {/* Chevron */}
        <svg
          width="10" height="10" viewBox="0 0 10 10" fill="none"
          style={{ transition: "transform 200ms", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            background: "#FFFFFF",
            border: "1px solid #E5E5E5",
            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
            minWidth: "280px",
            zIndex: 200,
            animation: "fadeSlideDown 180ms cubic-bezier(0.23,1,0.32,1)",
          }}
        >
          {speakerKits.map((kit) => (
            <a
              key={kit.label}
              href={kit.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.75rem",
                padding: "0.875rem 1.125rem",
                textDecoration: "none",
                borderBottom: "1px solid #F0F0F0",
                transition: "background 150ms",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#FFF5F5")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: "2px" }}>
                <path d="M3 2h7l3 3v9H3V2z" stroke="#CC0000" strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M10 2v3h3" stroke="#CC0000" strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M5.5 9h5M5.5 11.5h3" stroke="#CC0000" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: "#2D2D2D", marginBottom: "0.2rem" }}>
                  {kit.label}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8125rem", color: "#888888" }}>
                  {kit.description}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const fadeIn = (delay: number): React.CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 700ms ${delay}ms cubic-bezier(0.23,1,0.32,1), transform 700ms ${delay}ms cubic-bezier(0.23,1,0.32,1)`,
  });

  return (
    <section
      id="home"
      // pt matches the fixed header height (h-16 md:h-20). Without it the header
      // sits on top of the portrait and, since the photo has no headroom, hides
      // the top of her hair.
      className="relative min-h-screen flex flex-col md:flex-row pt-16 md:pt-20"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* Portrait — left half */}
      <div
        className="relative w-full md:w-[48%] flex-shrink-0"
        style={{
          minHeight: "55vw",
          maxHeight: "100vh",
          backgroundColor: "#F2F2F2",
        }}
      >
        <img
          src="/media/urmila-headshot-white-shirt_273b4b45.jpg"
          alt="Urmila Menon — TEDx speaker, author and educator"
          className="w-full h-full object-cover"
          style={{
            display: "block",
            // The source photo has almost no headroom — anchor to the top so any
            // vertical crop takes from the shirt, never the top of her head.
            objectPosition: "center top",
            opacity: loaded ? 1 : 0,
            transition: "opacity 1000ms cubic-bezier(0.23,1,0.32,1)",
          }}
          onLoad={() => setLoaded(true)}
        />
        {/* Subtle right-edge fade to white for desktop */}
        <div
          className="absolute inset-y-0 right-0 w-24 hidden md:block pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, #FFFFFF)" }}
        />
        {/* Bottom fade for mobile */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 md:hidden pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #FFFFFF)" }}
        />
        {/* Red accent bar — left edge */}
        <div
          className="absolute top-0 left-0 w-1 h-full"
          style={{ backgroundColor: "#CC0000" }}
        />
      </div>

      {/* Text content — right half */}
      <div
        className="flex-1 flex items-center px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-28"
        style={{ backgroundColor: "#FFFFFF" }}
      >
        <div className="max-w-lg w-full">

          {/* Section label */}
          <div
            className="section-label mb-7"
            style={fadeIn(200)}
          >
            TEDx Speaker · #1 Amazon Bestselling Author · Educator · Creative Facilitator
          </div>

          {/* Name — bold Playfair Display */}
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(3rem, 5.5vw, 5.25rem)",
              color: "#2D2D2D",
              lineHeight: 1.0,
              letterSpacing: "-0.01em",
              marginBottom: "1.25rem",
              ...fadeIn(350),
            }}
          >
            Urmila
            <br />
            <span style={{ color: "#CC0000" }}>Menon</span>
          </h1>

          {/* Divider line */}
          <div
            style={{
              width: "3rem",
              height: "3px",
              backgroundColor: "#CC0000",
              marginBottom: "1.5rem",
              ...fadeIn(450),
            }}
          />

          {/* Positioning statement */}
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 500,
              fontSize: "clamp(1.25rem, 2.2vw, 1.625rem)",
              color: "#2D2D2D",
              lineHeight: 1.4,
              marginBottom: "1.25rem",
              ...fadeIn(520),
            }}
          >
            Leadership Communication for a Changing World
          </p>

          {/* Supporting copy */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              color: "#555555",
              lineHeight: 1.7,
              marginBottom: "1.25rem",
              ...fadeIn(580),
            }}
          >
            Helping organisations build trust, strengthen collaboration and communicate more effectively.
          </p>

          {/* Pillars */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.875rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#CC0000",
              marginBottom: "1.25rem",
              ...fadeIn(640),
            }}
          >
            Identity. Leadership. Connection.
          </p>

          {/* How she works */}
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "1.0625rem",
              color: "#777777",
              lineHeight: 1.65,
              marginBottom: "2.5rem",
              ...fadeIn(700),
            }}
          >
            Through keynote speaking, workshops and conversations on leadership communication, intergenerational collaboration, identity and storytelling.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4"
            style={fadeIn(780)}
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-red"
            >
              Book Urmila to Speak
            </a>
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-outline"
            >
              Explore Color Coded
            </a>
          </div>

          {/* Download Speaker Kit */}
          <SpeakerKitButton fadeIn={fadeIn} />

          {/* Scroll indicator */}
          <div
            className="hidden md:flex items-center gap-3 mt-16"
            style={{
              opacity: loaded ? 0.4 : 0,
              transition: "opacity 800ms 1200ms",
            }}
          >
            <div style={{ width: "1px", height: "40px", backgroundColor: "#2D2D2D" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#2D2D2D",
              }}
            >
              Scroll
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
