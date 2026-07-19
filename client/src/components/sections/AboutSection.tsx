/**
 * AboutSection — Urmila Menon
 * Real bio from source materials
             * Four identities: Speaker · Educator · Author · Artist & Creative Facilitator
 * Real credentials from speaker profile
 */

import React from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const identities: { role: string; description: React.ReactNode }[] = [
  {
    role: "Speaker",
    description: (
      <>
        <strong>TEDx Speaker</strong> and keynote presenter who has spoken for organisations, conferences, universities, and community platforms including <strong>Vodafone, Green Women Festival, Women of Hong Kong, Entrepreneur Stories, CUHK,</strong> and <strong>Stamford</strong>. Urmila combines storytelling, research, and lived experience to create memorable conversations on <strong>identity, belonging, communication, and leadership</strong>.
      </>
    ),
  },
  {
    role: "Educator",
    description: (
      <>
        With over a decade of experience working across age groups, from kindergarten classrooms to universities and working professionals, including serving as an <strong>EDB NET in Hong Kong</strong>, Urmila designs learning experiences that go beyond language to explore identity, communication, creativity, and leadership. From school assemblies and mentoring programmes to university guest lectures and workshops, she helps learners build <strong>confidence, connection, and future readiness</strong>.
      </>
    ),
  },
  {
    role: "Author",
    description: (
      <>
        <strong>#1 Amazon Bestselling Author</strong> of <em>Color Coded: Finding Ourselves and Our Stories</em>, a memoir exploring identity, belonging, and self-discovery across cultures and generations. Loved by readers from 16 to over 60 years old, the book has sparked conversations in classrooms, workplaces, book clubs, and families, with highly rated reviews on Amazon and Bookazine.
      </>
    ),
  },
  {
    role: "Artist & Creative Facilitator",
    description: (
      <>
        Visual artist and creative facilitator whose work has been exhibited across <strong>India, Hong Kong, London, Taiwan, and Australia</strong>. Featured in <em>The Urban Sketching Handbook</em>, international art publications, and the <strong>South China Morning Post</strong>. This creative practice shapes the way she designs keynotes, workshops, and learning experiences, bringing together <strong>storytelling, reflection, and visual thinking</strong>.
      </>
    ),
  },
];

const headingStyle: React.CSSProperties = {
  fontFamily: "'Playfair Display', Georgia, serif",
  fontWeight: 600,
  fontSize: "clamp(2rem, 4vw, 3rem)",
  color: "#2D2D2D",
  lineHeight: 1.1,
};

const heading = (
  <>
    A cross-generational
    <br />
    <span style={{ color: "#CC0000" }}>lens on leadership.</span>
  </>
);

export default function AboutSection() {
  const imageRef = useScrollReveal(0.1) as React.RefObject<HTMLDivElement>;
  const textRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;
  const identityRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;

  return (
    <section
      id="about"
      className="py-14 md:py-20"
      style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid #E5E5E5" }}
    >
      <div className="container">
        {/* Section header — sits above the grid so it reads before the portrait
            on mobile, and matches the heading pattern of the other sections. */}
        <div className="mb-10 md:mb-14">
          <div className="section-label mb-5">About Urmila</div>
          {/* Desktop-only here; on mobile the heading renders at the top of the
              text column instead, to break up the long text run (client request). */}
          <h2 className="hidden lg:block" style={headingStyle}>
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Image column */}
          <div ref={imageRef as any} className="lg:col-span-5">
            <div className="relative">
              <div
                className="overflow-hidden"
                style={{ aspectRatio: "4/5" }}
              >
                <img
                  src="/media/urmila-headshot-red_19ae8444.jpeg"
                  alt="Urmila Menon — portrait"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 20%" }}
                />
              </div>
              {/* Accent block — gray, not red: the portrait is red-toned and a red
                  block merges into it rather than reading as a frame. */}
              <div
                className="absolute -bottom-5 -right-5 w-20 h-20 hidden lg:block"
                style={{ backgroundColor: "#C9C9C9", zIndex: -1 }}
              />
            </div>

            {/* Three identities */}
            <div ref={identityRef as any} className="mt-12">
              <div className="section-label mb-5">Four Identities</div>
              <div className="flex flex-col gap-6">
                {identities.map((item) => (
                  <div key={item.role} className="flex gap-4">
                    <div
                      style={{
                        width: "2px",
                        backgroundColor: "#CC0000",
                        flexShrink: 0,
                        marginTop: "4px",
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "#CC0000",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {item.role}
                      </div>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "1rem",
                          color: "#555555",
                          lineHeight: 1.65,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Text column */}
          <div ref={textRef as any} className="lg:col-span-7 flex flex-col gap-7">
            <h2 className="lg:hidden" style={headingStyle}>
              {heading}
            </h2>
            <div className="flex flex-col gap-5">
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.0625rem",
                  color: "#333333",
                  lineHeight: 1.8,
                }}
              >
                Urmila Menon is a <strong>TEDx speaker, #1 Amazon bestselling author, educator, and creative facilitator</strong> who helps leaders, educators, and organisations communicate with greater trust, clarity, and influence. Drawing on experience across schools, universities, organisations, and public platforms, she brings a distinctive cross-generational perspective to conversations on identity, belonging, communication, and leadership.
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.0625rem",
                  color: "#555555",
                  lineHeight: 1.8,
                }}
              >
                Her decade-long career working across age groups — from kindergarten classrooms to universities and working professionals, including serving as an <strong>EDB NET</strong> in Hong Kong — has given her a deep understanding of how people learn, communicate, and grow at every stage of life. This educational foundation shapes the way she designs keynotes, workshops, and learning experiences that are thoughtful, practical, and deeply human.
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.0625rem",
                  color: "#555555",
                  lineHeight: 1.8,
                }}
              >
                What makes her approach distinctive is the creative practice that runs through everything she does. As a visual artist whose work has been exhibited across <strong>India, Hong Kong, London, Taiwan, and Australia</strong>, and featured in <em>The Urban Sketching Handbook</em>, international art publications, and the <em><strong>South China Morning Post</strong></em>, she brings a creative lens to every keynote, workshop, and learning experience.
              </p>

              {/* Artwork triptych — three pieces that tell the cross-cultural story */}
              <div style={{ marginTop: "0.75rem", marginBottom: "0.25rem" }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.6875rem", color: "#666666", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Selected Works</div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="overflow-hidden" style={{ aspectRatio: "1/1" }}>
                      <img
                        src="/media/fields-of-gold-artwork_9f53a73b.jpeg"
                        alt="Fields of Gold — digital illustration by Urmila Menon, 2019"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: "center center" }}
                      />
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.625rem", color: "#666666", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.375rem", lineHeight: 1.3 }}>Fields of Gold · 2019</div>
                  </div>
                  <div>
                    <div className="overflow-hidden" style={{ aspectRatio: "1/1" }}>
                      <img
                        src="/media/dance-of-cultures-artwork_295bfa79.jpeg"
                        alt="Dance of Cultures — mixed media collage by Urmila Menon, 2021"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: "center center" }}
                      />
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.625rem", color: "#666666", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.375rem", lineHeight: 1.3 }}>Dance of Cultures · 2021</div>
                  </div>
                  <div>
                    <div className="overflow-hidden" style={{ aspectRatio: "1/1" }}>
                      <img
                        src="/media/all-over-the-place-artwork_bddb0d01.jpeg"
                        alt="All Over the Place — acrylic and marker on canvas by Urmila Menon, 2021"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: "center center" }}
                      />
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.625rem", color: "#666666", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.375rem", lineHeight: 1.3 }}>All Over the Place · 2021</div>
                  </div>
                </div>
              </div>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.0625rem",
                  color: "#555555",
                  lineHeight: 1.8,
                }}
              >
                Whether speaking on a stage, mentoring students, facilitating workshops, or creating art, Urmila's work is guided by one purpose: helping people see themselves and each other with greater clarity. Her sessions blend storytelling, reflection, and practical frameworks that audiences can immediately apply to strengthen communication, belonging, and authentic leadership.
              </p>
            </div>

            {/* Personal quote */}
            <blockquote
              className="border-l-4 pl-6 py-1"
              style={{ borderColor: "#CC0000" }}
            >
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.25rem",
                  color: "#2D2D2D",
                  lineHeight: 1.5,
                }}
              >
                "I'm not interested in comfortable talks. I'm interested in the conversation that changes what you do on Monday morning."
              </p>
            </blockquote>

            {/* Available for */}
            <div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#666666",
                  marginBottom: "0.75rem",
                }}
              >
                Available for
              </div>
              <div className="flex flex-wrap gap-2">
                {["Keynotes", "Leadership Forums", "Executive Networks", "Employee Engagement", "Conferences", "Panels", "Literacy Week", "Assembly Talks", "Student Workshops"].map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.8125rem",
                      color: "#555555",
                      backgroundColor: "#F7F7F7",
                      padding: "0.25rem 0.75rem",
                      border: "1px solid #E5E5E5",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="btn-red"
              >
                Work with Urmila
              </a>
              <a
                href="#speaking"
                onClick={(e) => { e.preventDefault(); document.querySelector("#speaking")?.scrollIntoView({ behavior: "smooth" }); }}
                className="btn-outline"
              >
                View Keynotes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
