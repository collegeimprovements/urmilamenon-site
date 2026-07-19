/**
 * SpeakingHighlightsSection — Urmila Menon
 * Photo/video grid: TEDx, CUHK, Green Women Festival, WOHK panel, Stamford, HKA, IYACC.
 * Sits directly under the LogoBar so the proof-of-stage lands above the fold-adjacent area.
 * Light-gray background separates it from the white LogoBar and Speaking sections.
 */

import { useRef, useEffect } from "react";

const speakingHighlights = [
  {
    // 1. TEDx full-body with people in background — strong opener
    type: "photo",
    src: "/media/tedx-stage-full-body_efe6e3c8.jpeg",
    alt: "Urmila Menon on stage at TEDx HKUST — full body with audience",
    label: "TEDx HKUST",
    title: "The Misfit Advantage",
    objectPosition: "center center",
  },
  {
    // 2. CUHK teaching in front of class — different setting, breaks up stage shots
    type: "photo",
    src: "/media/cuhk-teaching_6071ef6f.jpeg",
    alt: "Urmila Menon teaching in front of class at CUHK — The Story Is More Complicated slide",
    label: "CUHK",
    title: "Guest Lecture — Identity & Storytelling",
    objectPosition: "center 40%",
  },
  {
    // 3. Green Women Festival — joyful group photo (Urmila front center, waving)
    type: "photo",
    src: "/media/WhatsAppImage2026-07-05at10.42.45AM_1f052cde.jpeg",
    alt: "Urmila Menon with the Green Women Festival group — joyful celebration",
    label: "Green Women Festival",
    title: "Closing Keynote — The Misfit Advantage",
    objectPosition: "center 40%",
  },
  {
    // 4. TEDx HKUST reel — video breaks up the photo sequence
    type: "video",
    src: "/media/WhatsAppVideo2026-07-05at10.48.26AM_a2f0c7d1.mp4",
    alt: "TEDx HKUST reel",
    label: "TEDx · Reel",
    title: "On stage at HKUST",
    objectPosition: "center center",
  },
  {
    // 5. Women of Hong Kong panel — blue dress, separated from other blue blazer shots
    type: "photo",
    src: "/media/wohk-womens-day-panel_a2fddd5b.jpeg",
    alt: "Urmila Menon at Women of Hong Kong Women's Day panel",
    label: "Women of Hong Kong",
    title: "Women's Day Panel — Framing Us",
    objectPosition: "center top",
  },
  {
    // 6. Stamford video — school setting, different vibe
    type: "video",
    src: "/media/stamford-video_fd41f81d.mp4",
    alt: "Urmila Menon speaking at Stamford American School",
    label: "Stamford American School",
    title: "The Misfit Advantage",
    objectPosition: "center center",
  },
  {
    // 7. HK Academy assembly — white jacket on stage
    type: "photo",
    src: "/media/hka-assembly_adaaf891.jpeg",
    alt: "Urmila Menon on stage at Hong Kong Academy school assembly",
    label: "Hong Kong Academy",
    title: "School Assembly",
    objectPosition: "center 30%",
  },
  {
    // 8. Green Women Festival reel
    type: "video",
    src: "/media/WhatsAppVideo2026-07-05at10.43.36AM_ea4c3959.mp4",
    alt: "Green Women Festival reel",
    label: "Green Women Festival · Reel",
    title: "Event highlights",
    objectPosition: "center center",
  },
  {
    // 9. IYACC Adjudicator — Urmila smiling in front of IYACC banner
    type: "photo",
    src: "/media/iyacc-adjudicator_3bb5dcd1.jpeg",
    alt: "Urmila Menon as Adjudicator at the International Youth Arts & Cultural Centre",
    label: "IYACC",
    title: "Adjudicator",
    objectPosition: "center 20%",
  },
];

export default function SpeakingHighlightsSection() {
  const highlightsGridRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver autoplay — works on iOS Safari, where autoPlay alone can stall
  useEffect(() => {
    const grid = highlightsGridRef.current;
    if (!grid) return;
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
    grid.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
      observer.observe(v);
      v.play().catch(() => {});
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="speaking-highlights"
      className="py-14 md:py-20"
      style={{ backgroundColor: "#FAFAFA", borderBottom: "1px solid #E5E5E5" }}
    >
      <div className="container">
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
          Speaking Highlights
        </div>
        <div ref={highlightsGridRef} className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {speakingHighlights.map((item, i) => (
            <div key={i} className="relative overflow-hidden group" style={{ aspectRatio: "3/4" }}>
              {item.type === "video" ? (
                <video
                  src={item.src}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition }}
                />
              )}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.6875rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#CC0000",
                    marginBottom: "0.2rem",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: "1rem",
                    color: "#FFFFFF",
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
