/**
 * MediaSection — Urmila Menon
 * Sections:
 *  1. Featured Media — Entrepreneur Stories podcast (photo + YouTube embed)
 *  2. RTHK Brunch Show interview
 * White/light-gray background, crimson red accents, charcoal text
 * (Speaking Highlights grid lives in SpeakingHighlightsSection, up under the LogoBar.
 *  Testimonials live in TestimonialsSection, directly under that grid.)
 */

import ClipSound from "@/components/ClipSound";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useRef } from "react";

export default function MediaSection() {
  const headingRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;
  const podcastVideoRef = useRef<HTMLVideoElement>(null);

  // IntersectionObserver autoplay for ALL videos in this section — works on iOS Safari
  useEffect(() => {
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
    // Observe the featured podcast video and any other section videos
    const section = document.getElementById("media");
    if (section) {
      section.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        observer.observe(v);
        v.play().catch(() => {});
      });
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="media"
      className="py-14 md:py-20"
      style={{ backgroundColor: "#FAFAFA", borderTop: "1px solid #E5E5E5" }}
    >
      <div className="container">
        {/* Section header */}
        <div ref={headingRef as any} className="mb-14 md:mb-16">
          <div className="section-label mb-5">In the Room</div>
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
              Seen, heard,
              <br />
              <span style={{ color: "#CC0000" }}>remembered.</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.125rem",
                color: "#555555",
                lineHeight: 1.75,
              }}
            >
              From TEDx stages to corporate boardrooms, school assemblies to podcast studios — here is Urmila in action.
            </p>
          </div>
        </div>

        {/* ── FEATURED: Entrepreneur Stories Podcast ── */}
        <div className="mb-16">
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#666666",
              marginBottom: "1rem",
            }}
          >
            Featured
          </div>
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 border"
            style={{ borderColor: "#E5E5E5", backgroundColor: "#FFFFFF" }}
          >
            {/* Podcast clip — portrait with burned-in captions. Stacked on a phone it
                shows at its own 9:16, trimmed to 3:4 on a tablet so it doesn't run a
                screen and a half tall; side by side, it fills the column beside the
                text without setting the row height. */}
            <div className="relative overflow-hidden aspect-[9/16] md:aspect-[3/4] lg:aspect-auto">
              <video
                ref={podcastVideoRef}
                src="/media/entrepreneur-stories-featured-clip_001768a5.mp4"
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
              <ClipSound videoRef={podcastVideoRef} label="Entrepreneur Stories podcast" />
            </div>
            {/* Text */}
            <div className="p-8 md:p-10 flex flex-col justify-between" style={{ backgroundColor: "#FFFFFF" }}>
              <div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#CC0000",
                    marginBottom: "1rem",
                  }}
                >
                  Podcast · Entrepreneur Stories
                </div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)",
                    color: "#2D2D2D",
                    lineHeight: 1.2,
                    marginBottom: "1rem",
                  }}
                >
                  "Why You'll Never Win Staying in Your Lane"
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.0625rem",
                    color: "#555555",
                    lineHeight: 1.75,
                    marginBottom: "1.5rem",
                  }}
                >
                  A live podcast recording with Entrepreneur Stories — Urmila in conversation on identity, belonging, and why the stories we inherit are not always the ones we have to keep. 1 hour 12 minutes of honest, wide-ranging dialogue.
                </p>
                {/* YouTube embed */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "16/9", maxWidth: "100%" }}
                >
                  <iframe
                    src="https://www.youtube.com/embed/_vNwSqj1SdE?playsinline=1&rel=0"
                    title="Urmila Menon — Entrepreneur Stories: Why You'll Never Win Staying in Your Lane"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full absolute inset-0"
                    style={{ border: "none" }}
                  />
                </div>
              </div>
              {/* Group photo */}
              <div className="mt-6 relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img
                  src="/media/entrepreneur-stories-team_db8f0867.jpeg"
                  alt="Urmila Menon with the Entrepreneur Stories team"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 60%" }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 px-4 py-3"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)" }}
                >
                  <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.85 }}>
                    With the Entrepreneur Stories team
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RTHK BRUNCH SHOW INTERVIEW ── (last block: no trailing margin,
             otherwise it stacks on the section padding and leaves a dead band) */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border" style={{ borderColor: "#E5E5E5", backgroundColor: "#FFFFFF" }}>
            {/* Studio photo — Urmila with host Cruzanne Macalligan at RTHK Radio 3 */}
            <div
              className="relative overflow-hidden"
              style={{ backgroundColor: "#2A2A2A", minHeight: "300px" }}
            >
              <img
                src="/media/rthk-brunch-studio_b4d210da.jpeg"
                alt="Urmila Menon with host Cruzanne Macalligan in the RTHK Radio 3 studio during the Brunch Show"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center center" }}
              />
            </div>
            {/* Text */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#CC0000",
                  marginBottom: "0.75rem",
                }}
              >
                Radio · RTHK Radio 3
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  color: "#2D2D2D",
                  lineHeight: 1.2,
                  marginBottom: "1rem",
                }}
              >
                RTHK Brunch Show
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.0625rem",
                  color: "#555555",
                  lineHeight: 1.75,
                  marginBottom: "1.5rem",
                }}
              >
                Urmila joined host Cruzanne Macalligan on RTHK Radio 3’s Brunch Show to talk about <em>Color Coded</em>, the stories we inherit, and why belonging is not about fitting in — it is about finding your voice. A warm, wide-ranging conversation on identity, representation, and the power of storytelling in Hong Kong.
              </p>
              <a
                href="https://www.youtube.com/watch?v=FQirBtIUvD0"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  letterSpacing: "0.06em",
                  color: "#CC0000",
                  textDecoration: "none",
                  borderBottom: "1px solid #CC0000",
                  paddingBottom: "2px",
                  width: "fit-content",
                }}
              >
                Listen on YouTube →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
