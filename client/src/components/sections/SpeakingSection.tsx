/**
 * SpeakingSection — Urmila Menon
 * Four verified signature keynotes
 * TEDx arm-raised photo as the main stage image
 * White background, crimson red accents, charcoal text
 */

import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import { scrollToSection } from "@/lib/scroll";

const keynotes = [
  {
    number: "01",
    title: "Leadership Communication in the Age of AI",
    theme: "Communication & Social Capital",
    description:
      "In a world where attention is fragmented and AI is reshaping every workplace, the leaders who thrive are those who can build genuine human connection. Urmila explores how storytelling strengthens trust, builds influence, and develops the human skills that technology cannot replace.",
    outcomes: [
      "A shared language for communication across teams",
      "Practical storytelling tools to build trust and influence",
      "Frameworks for leading authentically in an AI-driven workplace",
    ],
    audience: "Corporate, Leadership Teams, Conferences",
  },
  {
    number: "02",
    title: "Leading Across Generations",
    theme: "Intergenerational Leadership",
    description:
      "Generational difference is one of the most underutilised assets in any organisation. Urmila helps leaders understand the shifts happening across age groups, build cross-generational perspective, and create workplaces where every generation can contribute their best.",
    outcomes: [
      "Greater understanding of generational communication styles",
      "Strategies for building cross-generational trust and collaboration",
      "A culture where every generation feels seen and heard",
    ],
    audience: "HR, L&D, Executive Teams, Leadership Forums",
  },
  {
    number: "03",
    title: "Belonging at Work — The Misfit Advantage",
    theme: "Identity, Belonging & Inclusion",
    description:
      "Urmila's signature TEDx talk, expanded for corporate audiences. Drawing on her own story and the research behind Color Coded, she explores how embracing difference — rather than erasing it — creates psychological safety, unlocks innovation, and helps people contribute authentically.",
    outcomes: [
      "Greater psychological safety and belonging across teams",
      "Stronger engagement and retention",
      "A culture where difference becomes an advantage",
    ],
    audience: "Organisations, Women's Leadership Events, Schools, Universities",
  },
  {
    number: "04",
    title: "Color Coded Conversations",
    theme: "Identity, Culture & Story",
    description:
      "Exploring identity, culture, and the stories that shape how we see ourselves and others. Drawing from her #1 Amazon bestselling memoir, Urmila leads audiences through a deeply personal and universal conversation about belonging, narrative, and the power of reclaiming your own story.",
    outcomes: [
      "A richer understanding of how identity shapes communication",
      "Tools to examine and reframe personal and cultural narratives",
      "Deeper empathy and connection across difference",
    ],
    audience: "Literary Festivals, Schools, Universities, DEI & Culture Events",
  },
];

const engagements: { event: string; detail?: string; topic: string }[] = [
  { event: "TEDx HKUST", topic: "The Misfit Advantage" },
  { event: "Vodafone", topic: "Session on Intersectionality and Belonging" },
  {
    event: "EGN Leadership Network",
    // Singapore, Malaysia and Indonesia chapters — kept on the event line so the
    // topic line stays a single readable sentence.
    detail: "Singapore · Malaysia · Indonesia",
    topic:
      "Leadership Communication in the Age of AI — using storytelling to build trust, connection and influence",
  },
  { event: "Women of Hong Kong", topic: "Women's Day Panel — Framing Us" },
  { event: "Green Women Festival", topic: "Closing Keynote: The Misfit Advantage" },
  { event: "Stamford American School", topic: "Closing Keynote: The Misfit Advantage" },
  { event: "Hong Kong Academy", topic: "Assembly, Workshop & CAS Project" },
  { event: "CUHK", topic: "Guest Talk — Identity & Storytelling" },
  { event: "Entrepreneur Stories Podcast", topic: "Why You'll Never Win Staying in Your Lane" },
];

export default function SpeakingSection() {
  const headingRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;
  const cardsRef = useStaggerReveal(0.1) as React.RefObject<HTMLDivElement>;
  const engRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;
  const imageRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;

  return (
    <section
      id="speaking"
      className="pt-14 md:pt-20 pb-14 md:pb-20"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="container">
        {/* Section header */}
        <div ref={headingRef as any} className="mb-14 md:mb-16">
          <div className="section-label mb-5">Speaking</div>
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
              Signature
              <br />
              <span style={{ color: "#CC0000" }}>Keynotes</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.125rem",
                color: "#555555",
                lineHeight: 1.75,
                fontWeight: 400,
              }}
            >
              Urmila delivers keynotes, workshops, and conversations that help organisations, universities and future leaders use storytelling to create belonging, communicate with impact, and lead authentically. Available for conferences, leadership events, and corporate gatherings worldwide.
            </p>
          </div>
        </div>

        {/* Keynote cards — 2×2 grid */}
        <div
          ref={cardsRef as any}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
        >
          {keynotes.map((keynote) => (
            <div
              key={keynote.number}
              className="group p-8 border transition-all duration-250 cursor-pointer flex flex-col"
              style={{ borderColor: "#E5E5E5", backgroundColor: "#FFFFFF" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "#CC0000";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(204,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "#E5E5E5";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 700,
                  fontSize: "2.5rem",
                  color: "#888888",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                  userSelect: "none",
                }}
              >
                {keynote.number}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#CC0000",
                  marginBottom: "0.625rem",
                }}
              >
                {keynote.theme}
              </div>
              <div
                className="w-8 h-0.5 mb-4 transition-all duration-250 group-hover:w-12"
                style={{ backgroundColor: "#CC0000" }}
              />
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: "clamp(1.125rem, 1.8vw, 1.375rem)",
                  color: "#2D2D2D",
                  lineHeight: 1.25,
                  marginBottom: "0.875rem",
                }}
              >
                {keynote.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                  color: "#555555",
                  lineHeight: 1.75,
                  marginBottom: "1.25rem",
                  flex: 1,
                }}
              >
                {keynote.description}
              </p>
              <div className="mb-5">
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#666666",
                    marginBottom: "0.5rem",
                  }}
                >
                  Audiences leave with
                </div>
                <ul className="flex flex-col gap-1.5">
                  {keynote.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", color: "#444444", lineHeight: 1.5 }}
                    >
                      <span style={{ color: "#CC0000", marginTop: "2px", flexShrink: 0 }}>—</span>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#888888",
                  backgroundColor: "#F7F7F7",
                  padding: "0.375rem 0.75rem",
                  display: "inline-block",
                  marginBottom: "1.25rem",
                }}
              >
                {keynote.audience}
              </div>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollToSection("#contact"); }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#CC0000",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  transition: "gap 180ms",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.gap = "0.625rem")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.gap = "0.375rem")}
              >
                Enquire About This Keynote
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* TEDx stage photo + Selected Engagements side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* TEDx full-body stage photo — people in background */}
          <div
            ref={imageRef as any}
            className="relative overflow-hidden"
            style={{ aspectRatio: "3/4" }}
          >
            <img
              src="/media/tedx-stage-full-body_efe6e3c8.jpeg"
              alt="Urmila Menon on stage at TEDx HKUST — full body with audience"
              className="w-full h-full object-cover"
              style={{ objectPosition: "center center" }}
            />
            {/* Caption overlay */}
            <div
              className="absolute bottom-0 left-0 right-0 px-5 py-4"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)" }}
            >
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.85 }}>
                TEDx HKUST · The Misfit Advantage
              </div>
            </div>
          </div>

          {/* Selected engagements list */}
          <div ref={engRef as any} className="flex flex-col gap-0 lg:pt-2">
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#666666",
                marginBottom: "1rem",
              }}
            >
              Selected Engagements
            </div>
            {engagements.map((eng, i) => (
              <div
                key={eng.event}
                className="flex items-start gap-4 py-4 border-b transition-colors duration-200"
                style={{ borderColor: "#E5E5E5" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.backgroundColor = "#FAFAFA")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.backgroundColor = "transparent")}
              >
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "#888888",
                    minWidth: "1.5rem",
                    userSelect: "none",
                    paddingTop: "1px",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "1rem",
                      color: "#2D2D2D",
                      marginBottom: "0.125rem",
                      // Flex + gap rather than a margin so the region sits flush left
                      // on its own line when it wraps at narrow widths
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "baseline",
                      columnGap: "0.5rem",
                    }}
                  >
                    {eng.event}
                    {eng.detail && (
                      <span
                        style={{
                          fontWeight: 500,
                          fontSize: "0.8125rem",
                          color: "#AAAAAA",
                          letterSpacing: "0.04em",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {eng.detail}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9375rem",
                      color: "#888888",
                      lineHeight: 1.5,
                    }}
                  >
                    {eng.topic}
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-8">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollToSection("#contact"); }}
                className="btn-red"
              >
                Invite Urmila to Speak
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
