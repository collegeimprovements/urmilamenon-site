/**
 * ProgramsSection — Urmila Menon
 * Four programs with real photos embedded
 * Schools & Universities card shows real HK Academy + CUHK photos
 * White/light background, crimson red accents, charcoal text
 * Outcome-first copy: what the client gains, then how it's delivered
 */

import { useEffect, useRef } from "react";
import ClipSound from "@/components/ClipSound";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import { scrollToSection } from "@/lib/scroll";

/* Shared CTA button style — stronger button treatment, consistent across all 4 cards */
const ctaStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontWeight: 600,
  fontSize: "0.8125rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#CC0000",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  padding: "0.625rem 1.125rem",
  border: "1.5px solid #CC0000",
  transition: "background-color 200ms, color 200ms, gap 180ms",
};

function CtaLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      onClick={(e) => { e.preventDefault(); scrollToSection(href); }}
      style={ctaStyle}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.backgroundColor = "#CC0000";
        el.style.color = "#FFFFFF";
        el.style.gap = "0.75rem";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.backgroundColor = "transparent";
        el.style.color = "#CC0000";
        el.style.gap = "0.5rem";
      }}
    >
      {children}
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export default function ProgramsSection() {
  const headingRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;
  const cardsRef = useStaggerReveal(0.08) as React.RefObject<HTMLDivElement>;
  const hkaVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = hkaVideoRef.current;
    if (!vid) return;
    // Use IntersectionObserver so iOS Safari triggers play when video is visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLVideoElement).play().catch(() => {});
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(vid);
    vid.play().catch(() => {});
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programs"
      className="py-14 md:py-20"
      style={{ backgroundColor: "#FAFAFA", borderTop: "1px solid #E5E5E5" }}
    >
      <div className="container">
        {/* Section header */}
        <div ref={headingRef as any} className="mb-14 md:mb-16">
          <div className="section-label mb-5">Programs</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-end">
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                color: "#2D2D2D",
                lineHeight: 1.1,
              }}
            >
              How we can
              <br />
              <span style={{ color: "#CC0000" }}>work together.</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.125rem",
                color: "#555555",
                lineHeight: 1.75,
              }}
            >
              Whether you are planning a conference, a leadership retreat, a school assembly, or a panel discussion — there is a format designed for your audience and your goals. Every engagement is tailored to the people in the room.
            </p>
          </div>
        </div>

        {/* Program cards */}
        <div
          ref={cardsRef as any}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* 01 — Keynote Speaking */}
          <div
            className="group border bg-white transition-all duration-250 cursor-pointer flex flex-col overflow-hidden"
            style={{ borderColor: "#E5E5E5" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#CC0000";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(204,0,0,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#E5E5E5";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            {/* Hero image — In the Moment keynote stage shot */}
            <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img
                src="/media/keynote-cropped_0da2dc5f.jpeg"
                alt="Urmila Menon laughing on stage during keynote"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: "center 20%" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)" }} />
              <div className="absolute bottom-4 left-5">
                <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>
                  Keynote Speaking
                </span>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "2rem", color: "#AAAAAA", lineHeight: 1, marginBottom: "0.5rem", userSelect: "none" }}>01</div>
              <div className="w-8 h-0.5 mb-5 transition-all duration-250 group-hover:w-12" style={{ backgroundColor: "#CC0000" }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "clamp(1.25rem, 2vw, 1.5rem)", color: "#2D2D2D", lineHeight: 1.2, marginBottom: "0.875rem" }}>
                Keynote Speaking
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem", color: "#555555", lineHeight: 1.75, marginBottom: "1.25rem", flex: 1 }}>
                <em style={{ fontStyle: "italic", fontWeight: 500, color: "#2D2D2D" }}>Inspire a shift that lasts beyond the stage.</em>
                {" "}Through keynote talks that combine storytelling, research, and lived experience, Urmila helps audiences rethink identity, belonging, communication, and leadership. Every keynote leaves people with a shared language and practical ideas they can continue using long after the event.
              </p>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#888888", backgroundColor: "#F7F7F7", padding: "0.375rem 0.75rem", display: "inline-block", marginBottom: "1.5rem" }}>
                Conferences · Leadership Summits · Corporate Events
              </div>
              <CtaLink href="#contact">Let's Discuss Your Event</CtaLink>
            </div>
          </div>

          {/* 02 — Workshops & Masterclasses */}
          <div
            className="group border bg-white transition-all duration-250 cursor-pointer flex flex-col overflow-hidden"
            style={{ borderColor: "#E5E5E5" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#CC0000";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(204,0,0,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#E5E5E5";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            {/* Hero image — "The Hidden Pattern: How We Speak" session.
                Already cropped to 16:9 at ~2x the rendered width, so object-cover
                has nothing to trim and the framing holds at every breakpoint. */}
            <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img
                src="/media/hidden-pattern-workshop_7eaf5b3f.jpeg"
                alt="Urmila Menon presenting “The Hidden Pattern — How We Speak” to a seated workshop audience"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: "center center" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)" }} />
              <div className="absolute bottom-4 left-5">
                <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>
                  Workshops & Masterclasses
                </span>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "2rem", color: "#AAAAAA", lineHeight: 1, marginBottom: "0.5rem", userSelect: "none" }}>02</div>
              <div className="w-8 h-0.5 mb-5 transition-all duration-250 group-hover:w-12" style={{ backgroundColor: "#CC0000" }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "clamp(1.25rem, 2vw, 1.5rem)", color: "#2D2D2D", lineHeight: 1.2, marginBottom: "0.875rem" }}>
                Workshops & Masterclasses
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem", color: "#555555", lineHeight: 1.75, marginBottom: "1.25rem", flex: 1 }}>
                <em style={{ fontStyle: "italic", fontWeight: 500, color: "#2D2D2D" }}>Turn inspiration into meaningful action.</em>
                {" "}Designed for teams that want to go beyond a keynote, these interactive workshops blend reflection, practical frameworks, and creative exercises to strengthen communication, creativity, collaboration, and leadership.
              </p>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#888888", backgroundColor: "#F7F7F7", padding: "0.375rem 0.75rem", display: "inline-block", marginBottom: "1.5rem" }}>
                Corporate Teams · L&D Programmes · Leadership Retreats
              </div>
              <CtaLink href="#contact">Design a Workshop Together</CtaLink>
            </div>
          </div>

          {/* 03 — Schools & Universities — FULL WIDTH with photo grid */}
          <div
            className="group border bg-white transition-all duration-250 cursor-pointer flex flex-col overflow-hidden md:col-span-2"
            style={{ borderColor: "#E5E5E5" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#CC0000";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(204,0,0,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#E5E5E5";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            {/* Photo grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0" style={{ height: "280px" }}>
              <div className="relative overflow-hidden">
                <img
                  src="/media/WhatsAppImage2026-07-05at10.56.11AM_dba8a590.jpeg"
                  alt="Urmila Menon at Stamford American School assembly"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center 30%" }}
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>Stamford American School</span>
                </div>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src="/media/creative-wellness-workshop_4ab54e32.jpeg"
                  alt="Creative Wellness Workshop participants holding the pages they made"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center 55%" }}
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>Creative Wellness Workshop</span>
                </div>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src="/media/cuhk-group-teacher_03ebed0c.jpeg"
                  alt="Urmila Menon with CUHK students and teacher group photo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center 68%" }}
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>CUHK</span>
                </div>
              </div>
              <div className="relative overflow-hidden">
                <video
                  ref={hkaVideoRef}
                  src="/media/WhatsAppVideo2026-07-05at10.32.47AM_cd0f58d9.mp4"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>HK Academy</span>
                </div>
                <ClipSound videoRef={hkaVideoRef} label="HK Academy" />
              </div>
            </div>
            <div className="p-8 flex flex-col md:flex-row md:gap-12">
              <div className="flex-1">
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "2rem", color: "#AAAAAA", lineHeight: 1, marginBottom: "0.5rem", userSelect: "none" }}>03</div>
                <div className="w-8 h-0.5 mb-5 transition-all duration-250 group-hover:w-12" style={{ backgroundColor: "#CC0000" }} />
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "clamp(1.25rem, 2vw, 1.5rem)", color: "#2D2D2D", lineHeight: 1.2, marginBottom: "0.875rem" }}>
                  Schools & Universities
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem", color: "#555555", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                  <em style={{ fontStyle: "italic", fontWeight: 500, color: "#2D2D2D" }}>Help students navigate a changing world with confidence.</em>
                  {" "}From guest lectures and assemblies to mentoring and classroom sessions, Urmila helps students build identity clarity, communication confidence, creativity, and future readiness through engaging, reflective learning experiences.
                </p>
              </div>
              <div className="flex flex-col justify-between md:min-w-[240px]">
                <div className="mt-6">
                  <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#888888", backgroundColor: "#F7F7F7", padding: "0.375rem 0.75rem", display: "inline-block", marginBottom: "1.25rem" }}>
                    Schools · Universities · Student Leadership
                  </div>
                  <div>
                    <CtaLink href="#contact">Bring This to Your School</CtaLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 04 — Conversations & Panels */}
          <div
            className="group border bg-white transition-all duration-250 cursor-pointer flex flex-col overflow-hidden md:col-span-2"
            style={{ borderColor: "#E5E5E5" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#CC0000";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(204,0,0,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#E5E5E5";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            {/* Full-width photo strip: on mobile 2-col (WOHK + Vodafone), on desktop 4-col (WOHK + EntStories + Vodafone×2) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-0" style={{ height: "320px", minHeight: "200px" }}>
              <div className="relative overflow-hidden">
                <img
                  src="/media/wohk-panel-urmila-optimized_d02625d3.jpeg"
                  alt="Urmila Menon at Women of Hong Kong panel"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center 40%" }}
                  loading="eager"
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>WOHK Panel</span>
                </div>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src="/media/entrepreneur-stories-podcast_3371d9de.jpeg"
                  alt="Urmila Menon at Entrepreneur Stories podcast"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center 35%" }}
                  loading="eager"
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>Entrepreneur Stories</span>
                </div>
              </div>
              <div className="relative overflow-hidden col-span-2">
                <img
                  src="/media/vodafone-session_55c95651.jpg"
                  alt="Urmila Menon — Intersectionality & Belonging session at Vodafone"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center center" }}
                  loading="eager"
                />
                <div className="absolute inset-0 flex items-end p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>Vodafone</span>
                </div>
              </div>
            </div>
            {/* Text content below photos */}
            <div className="p-8 flex flex-col md:flex-row md:gap-12">
              <div className="flex-1">
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "2rem", color: "#AAAAAA", lineHeight: 1, marginBottom: "0.5rem", userSelect: "none" }}>04</div>
                <div className="w-8 h-0.5 mb-5 transition-all duration-250 group-hover:w-12" style={{ backgroundColor: "#CC0000" }} />
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "clamp(1.25rem, 2vw, 1.5rem)", color: "#2D2D2D", lineHeight: 1.2, marginBottom: "0.875rem" }}>
                  Conversations & Panels
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.0625rem", color: "#555555", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                  <em style={{ fontStyle: "italic", fontWeight: 500, color: "#2D2D2D" }}>Create conversations people continue after the event ends.</em>
                  {" "}Whether moderating a panel, leading a fireside chat, or joining a podcast, Urmila brings thoughtful facilitation, curiosity, and a cross-generational perspective that encourages honest dialogue and meaningful connection.
                </p>
              </div>
              <div className="flex flex-col justify-between md:min-w-[240px]">
                <div className="mt-6">
                  <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#888888", backgroundColor: "#F7F7F7", padding: "0.375rem 0.75rem", display: "inline-block", marginBottom: "1.25rem" }}>
                    Festivals · Panels · Podcasts · Fireside Chats
                  </div>
                  <div>
                    <CtaLink href="#contact">Start the Conversation</CtaLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
