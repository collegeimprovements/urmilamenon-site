/**
 * MediaSection — Urmila Menon
 * Sections:
 *  1. Featured Media — Entrepreneur Stories podcast (photo + YouTube embed)
 *  2. Speaking Highlights — TEDx, Green Women Festival, Stamford, WOHK panel (photos + videos)
 *  3. Testimonials — real verbatim quotes, interactive selector
 * White/light-gray background, crimson red accents, charcoal text
 */

import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import { useState, useRef, useEffect } from "react";

const testimonials = [
  {
    quote:
      "A powerful session on identity, intersectionality, and belonging that created space for reflection, connection, and psychological safety.",
    name: "Rosa De Falco",
    title: "AI & Inclusion Lead",
    org: "Vodafone Group",
  },
  {
    quote:
      "This was more than a talk; it initiated a meaningful and ongoing conversation. One our students are privileged to engage in, and our school is proud to host. It meaningfully advances identity, self-awareness, growth, and kindness in education.",
    name: "Chris Llewellyn",
    title: "Middle School Principal",
    org: "Stamford American International School HK",
  },
  {
    quote:
      "Urmila's sessions during Literacy Week left a lasting impression on our students and staff. Her workshop and assembly were engaging, thoughtful, and inspiring. Students connected deeply with her insights on storytelling, identity, and reflection, and the feedback was overwhelmingly positive. We would gladly welcome her back.",
    name: "Jo Crimmins",
    title: "Secondary School Principal",
    org: "Hong Kong Academy",
  },
  {
    quote:
      "Many students shared how deeply they resonated with her talk and felt reassured about their journey ahead. Her message — that it's okay not to 'fit in' and that belonging eventually finds you — really stayed with them.",
    name: "Maria Bibler",
    title: "University Guidance Counselor",
    org: "Stamford American School Hong Kong",
  },
  {
    quote:
      "Your story widened my students' perspectives beyond stereotypes and left them deeply inspired. Your message about embracing yourself instead of trying to fit in truly resonated. I look forward to welcoming you back.",
    name: "Dr. Venera R. Khalikova",
    title: "Assistant Professor, Department of Anthropology",
    org: "CUHK",
  },
];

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

export default function MediaSection() {
  const headingRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;
  const testimonialsRef = useStaggerReveal(0.08) as React.RefObject<HTMLDivElement>;
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const highlightsGridRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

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
    // Observe videos in the speaking highlights grid
    const grid = highlightsGridRef.current;
    if (grid) {
      grid.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        observer.observe(v);
        v.play().catch(() => {});
      });
    }
    // Also observe the featured podcast video and any other section videos
    const section = document.getElementById("media");
    if (section) {
      section.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        observer.observe(v);
        v.play().catch(() => {});
      });
    }
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    isDragging.current = false;
    dragStartX.current = e.clientX;
    dragScrollLeft.current = carousel.scrollLeft;
    carousel.setPointerCapture(e.pointerId);
    carousel.style.cursor = "grabbing";
    carousel.style.userSelect = "none";
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;
    if (!carousel || !carousel.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 5) isDragging.current = true;
    carousel.scrollLeft = dragScrollLeft.current - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.releasePointerCapture(e.pointerId);
      carousel.style.cursor = "grab";
      carousel.style.userSelect = "";
    }
    isDragging.current = false;
  };

  // Prevent click-through when dragging
  const handleClick = (e: React.MouseEvent) => {
    if (isDragging.current) e.preventDefault();
  };

  const scrollToCard = (index: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.children[index] as HTMLElement;
    if (card) {
      carousel.scrollTo({ left: card.offsetLeft - carousel.offsetLeft, behavior: "smooth" });
    }
    setActiveTestimonial(index);
  };

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const scrollLeft = carousel.scrollLeft;
    const cardWidth = carousel.scrollWidth / testimonials.length;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveTestimonial(Math.min(index, testimonials.length - 1));
  };

  return (
    <section
      id="media"
      className="py-20 md:py-32"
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
              color: "#AAAAAA",
              marginBottom: "1rem",
            }}
          >
            Featured
          </div>
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 border"
            style={{ borderColor: "#E5E5E5", backgroundColor: "#FFFFFF" }}
          >
            {/* Podcast video */}
            <div className="relative overflow-hidden" style={{ minHeight: "340px" }}>
              <video
                src="/media/podcast-video_6cc1b7cd.mp4"
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                style={{ objectPosition: "center center" }}
              />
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

        {/* ── RTHK BRUNCH SHOW INTERVIEW ── */}
        <div className="mb-16">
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

        {/* ── SPEAKING HIGHLIGHTS GRID ── */}
        <div className="mb-16">
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#AAAAAA",
              marginBottom: "1rem",
            }}
          >
            Speaking Highlights
          </div>
          <div ref={highlightsGridRef} className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {speakingHighlights.map((item, i) => (
              <div
                key={i}
                className="relative overflow-hidden group"
                style={{ aspectRatio: "3/4" }}
              >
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

        {/* ── TESTIMONIALS ── */}
        <div className="pt-16 border-t" style={{ borderColor: "#E5E5E5" }}>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#AAAAAA",
              marginBottom: "2rem",
            }}
          >
            What Clients Say
          </div>

          {/* Swipe hint — mobile only */}
          <div className="flex items-center gap-2 mb-4 md:hidden" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#AAAAAA", letterSpacing: "0.1em" }}>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5h14M10 1l4 4-4 4" stroke="#AAAAAA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Swipe to read more
          </div>

          {/* Horizontal scroll carousel */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClick={handleClick}
            style={{
              display: "flex",
              overflowX: "auto",
              gap: "1.25rem",
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              paddingBottom: "0.5rem",
              cursor: "grab",
              touchAction: "pan-x pan-y",
            }}
            className="hide-scrollbar"
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                style={{
                  flex: "0 0 min(85vw, 420px)",
                  scrollSnapAlign: "start",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5E5E5",
                  padding: "2rem 1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                <div className="w-8 h-0.5" style={{ backgroundColor: "#CC0000" }} />
                <p
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "1.0625rem",
                    color: "#2D2D2D",
                    lineHeight: 1.65,
                    flex: 1,
                  }}
                >
                  “{t.quote}”
                </p>
                <div>
                  <strong
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.9375rem",
                      color: "#2D2D2D",
                      display: "block",
                      letterSpacing: "0.03em",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {t.name}
                  </strong>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.8125rem",
                      color: "#888888",
                      lineHeight: 1.4,
                    }}
                  >
                    {t.title} · {t.org}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex gap-2 mt-5 justify-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToCard(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                style={{
                  width: activeTestimonial === i ? "1.5rem" : "0.5rem",
                  height: "0.5rem",
                  borderRadius: "999px",
                  backgroundColor: activeTestimonial === i ? "#CC0000" : "#DDDDDD",
                  border: "none",
                  cursor: "pointer",
                  transition: "width 250ms cubic-bezier(0.23,1,0.32,1), background-color 250ms",
                  padding: 0,
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
