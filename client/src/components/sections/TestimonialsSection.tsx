/**
 * TestimonialsSection — Urmila Menon
 * "What Clients Say" — real verbatim quotes in a draggable, snap-scrolling carousel.
 * Sits directly under SpeakingHighlightsSection so the social proof follows the
 * proof-of-stage grid, matching the section order in the site plan.
 * Shares the light-gray background with the highlights grid; the grid's bottom
 * hairline doubles as the divider between the two.
 */

import { useState, useRef } from "react";
import { scrollElementTo } from "@/lib/scroll";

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
      "Urmila brought her own experiences and stories into the conversation in a way that felt natural and relatable, while engaging well with the audience and their questions.",
    name: "Binu Balan",
    title: "Founder & Director",
    org: "B.Connected Pte Ltd",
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

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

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
      scrollElementTo(carousel, { left: card.offsetLeft - carousel.offsetLeft });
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
      id="testimonials"
      className="py-16 md:py-20"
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
            marginBottom: "2rem",
          }}
        >
          What Clients Say
        </div>

        {/* Swipe hint — mobile only */}
        <div
          className="flex items-center gap-2 mb-4 md:hidden"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#666666", letterSpacing: "0.1em" }}
        >
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
            <path d="M1 5h14M10 1l4 4-4 4" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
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
    </section>
  );
}
