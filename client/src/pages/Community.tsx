/**
 * Community — the Color Coded Community waitlist page (/community)
 *
 * This URL is printed on the launch graphics, so it has to stand on its own:
 * poster, the dates in real text (not just baked into the image), and a direct
 * route to the waitlist form (a new-tab link, not an embed — see lib/community.ts).
 *
 * Sections: Hero → Milestones → What this is → Waitlist form
 */

import { useEffect } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  COMMUNITY_FORM_URL,
  COMMUNITY_MILESTONES,
  COMMUNITY_POSTER_JPG,
  COMMUNITY_POSTER_WEBP,
  trackWaitlistClick,
} from "@/lib/community";

/** Every route to the form is a plain new-tab link — see lib/community.ts. */
function FormLink({
  placement,
  className,
  children,
  style,
}: {
  placement: string;
  className: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <a
      href={COMMUNITY_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWaitlistClick(placement)}
      className={className}
      style={{ textDecoration: "none", ...style }}
    >
      {children}
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M6 3h7v7M13 3L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

const PAGE_TITLE = "Color Coded Community — Urmila Menon";
const PAGE_DESCRIPTION =
  "A community for women to become the author of their own life. Inspired by Color Coded by Urmila Menon. Launching August 2026 — join the waitlist.";

/**
 * The document <head> is static (single index.html for the whole SPA), so the
 * title and description are swapped on mount and restored on unmount. Crawlers
 * and social cards are served the right tags by the Worker (see worker/index.ts);
 * this is purely so the browser tab and in-app history read correctly.
 */
function usePageMeta() {
  useEffect(() => {
    const previousTitle = document.title;
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDesc = descEl?.content;

    document.title = PAGE_TITLE;
    if (descEl) descEl.content = PAGE_DESCRIPTION;

    return () => {
      document.title = previousTitle;
      if (descEl && previousDesc !== undefined) descEl.content = previousDesc;
    };
  }, []);
}

export default function Community() {
  usePageMeta();
  const [, navigate] = useLocation();

  const heroRef = useScrollReveal(0.05) as React.RefObject<HTMLDivElement>;
  const posterRef = useScrollReveal(0.05) as React.RefObject<HTMLDivElement>;
  const datesRef = useScrollReveal(0.1) as React.RefObject<HTMLDivElement>;
  const aboutRef = useScrollReveal(0.1) as React.RefObject<HTMLDivElement>;
  const formRef = useScrollReveal(0.05) as React.RefObject<HTMLDivElement>;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF" }}>
      <Navigation />

      <main>
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="pt-28 md:pt-40 pb-14 md:pb-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Copy */}
              <div ref={heroRef as any} className="lg:col-span-7">
                <div className="section-label mb-5">Something New Is Coming</div>

                <h1
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
                    color: "#2D2D2D",
                    lineHeight: 1.05,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Color Coded
                  <br />
                  <span style={{ color: "#CC0000" }}>Community</span>
                </h1>

                <p
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "clamp(1.25rem, 2.2vw, 1.625rem)",
                    color: "#555555",
                    lineHeight: 1.5,
                    marginTop: "1.5rem",
                    maxWidth: "34ch",
                  }}
                >
                  A community for women to become the author of their own life.
                </p>

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.0625rem",
                    color: "#555555",
                    lineHeight: 1.8,
                    marginTop: "1.5rem",
                    maxWidth: "56ch",
                  }}
                >
                  The waitlist is open. Add your name and you'll be among the first invited
                  in when the community launches.
                </p>

                <div className="flex flex-wrap gap-4 mt-9">
                  <FormLink placement="community-hero" className="btn-red">
                    Join the Waitlist
                  </FormLink>
                  <a
                    href="/#book"
                    onClick={(e) => { e.preventDefault(); navigate("/#book"); }}
                    className="btn-outline"
                    style={{ textDecoration: "none" }}
                  >
                    Read Color Coded
                  </a>
                </div>
              </div>

              {/* Poster */}
              <div ref={posterRef as any} className="lg:col-span-5">
                <div className="shadow-2xl" style={{ maxWidth: "460px", margin: "0 auto" }}>
                  <picture>
                    <source srcSet={COMMUNITY_POSTER_WEBP} type="image/webp" />
                    <img
                      src={COMMUNITY_POSTER_JPG}
                      width={1080}
                      height={1350}
                      decoding="async"
                      alt="Color Coded Community — a community for women to become the author of their own life. Launching August 2026, first gathering September 2026, anniversary event 18 November 2026. Founded by Urmila Menon, author of Color Coded."
                      style={{ display: "block", width: "100%", height: "auto" }}
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Milestones ─────────────────────────────────────────── */}
        <section style={{ backgroundColor: "#F7F7F7" }} className="py-14 md:py-20">
          <div className="container">
            <div ref={datesRef as any} className="grid grid-cols-1 sm:grid-cols-3 gap-px" style={{ backgroundColor: "#E5E5E5" }}>
              {COMMUNITY_MILESTONES.map((milestone) => (
                <div
                  key={milestone.label}
                  className="px-6 py-8 md:px-8 md:py-10 text-center sm:text-left"
                  style={{ backgroundColor: "#FFFFFF" }}
                >
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.6875rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#888888",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {milestone.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 600,
                      fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)",
                      color: "#CC0000",
                      lineHeight: 1.2,
                    }}
                  >
                    {milestone.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── What this is ───────────────────────────────────────── */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div ref={aboutRef as any} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4">
                <div className="section-label mb-5">The Community</div>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "clamp(1.875rem, 3.4vw, 2.75rem)",
                    color: "#2D2D2D",
                    lineHeight: 1.12,
                  }}
                >
                  Where the book
                  <br />
                  <span style={{ color: "#CC0000" }}>keeps going.</span>
                </h2>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-6">
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.0625rem",
                    color: "#555555",
                    lineHeight: 1.85,
                  }}
                >
                  Inspired by <em>Color Coded: Finding Ourselves and Our Stories</em>, this
                  community welcomes women who have read the book — or are excited to begin
                  the journey.
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.0625rem",
                    color: "#555555",
                    lineHeight: 1.85,
                  }}
                >
                  Together, we're creating a space for women who want to become the authors
                  of their own lives — through storytelling, meaningful conversations,
                  creativity, and shared experiences.
                </p>

                <blockquote className="border-l-4 pl-6 py-1 mt-2" style={{ borderColor: "#CC0000" }}>
                  <p
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: "italic",
                      fontSize: "clamp(1.125rem, 2vw, 1.375rem)",
                      color: "#2D2D2D",
                      lineHeight: 1.6,
                      marginBottom: "0.625rem",
                    }}
                  >
                    "Pick up the mic, share your story, and pass it on."
                  </p>
                  <footer
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#CC0000",
                    }}
                  >
                    — Color Coded: Finding Ourselves and Our Stories
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ── Waitlist form ──────────────────────────────────────── */}
        <section id="waitlist" className="pb-20 md:pb-28">
          <div className="container">
            <div ref={formRef as any} className="border-t pt-14 md:pt-20" style={{ borderColor: "#E5E5E5" }}>
              <div className="max-w-3xl">
                <div className="section-label mb-5">Join the Waitlist</div>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "clamp(1.875rem, 3.4vw, 2.75rem)",
                    color: "#2D2D2D",
                    lineHeight: 1.12,
                  }}
                >
                  Add your name.
                </h2>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.0625rem",
                    color: "#555555",
                    lineHeight: 1.8,
                    marginTop: "1.25rem",
                  }}
                >
                  You'll hear from Urmila directly with the invitation and the details of
                  the first gathering.
                </p>
              </div>

              <div
                className="mt-10 px-6 py-10 md:px-12 md:py-12"
                style={{ backgroundColor: "#F7F7F7", borderLeft: "4px solid #CC0000", maxWidth: "820px" }}
              >
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "clamp(1.375rem, 2.6vw, 1.75rem)",
                    color: "#2D2D2D",
                    lineHeight: 1.2,
                  }}
                >
                  Join the Color-Coded Community
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1rem",
                    color: "#555555",
                    lineHeight: 1.8,
                    marginTop: "0.875rem",
                    maxWidth: "52ch",
                  }}
                >
                  The waitlist is a short Google Form — about two minutes, and your answers
                  go straight to Urmila. It opens in a new tab, so you won't lose this page.
                </p>

                <div className="mt-8">
                  {/* Same label as the hero CTA — identical action, so identical wording. */}
                  <FormLink placement="community-waitlist" className="btn-red">
                    Join the Waitlist
                  </FormLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
