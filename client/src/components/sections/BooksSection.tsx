/**
 * BooksSection — Urmila Menon
 * Real book: Color Coded: Finding Ourselves and Our Stories
 * #1 Amazon Bestseller · 7+ weeks on charts
 * Book launch photos + video reel from the real launch event
 * White background, crimson red accents, charcoal text
 */

import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import ClipSound from "@/components/ClipSound";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  COMMUNITY_FORM_URL,
  COMMUNITY_MILESTONES,
  COMMUNITY_PATH,
  trackWaitlistClick,
} from "@/lib/community";

export default function BooksSection() {
  const headingRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;
  const bookRef = useScrollReveal(0.1) as React.RefObject<HTMLDivElement>;
  const textRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;
  const launchRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;
  const communityRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;
  const launchVideoRef = useRef<HTMLVideoElement>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    const vid = launchVideoRef.current;
    if (!vid) return;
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
      id="book"
      className="pt-14 md:pt-20 pb-0"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="container">
        {/* Section header */}
        <div ref={headingRef as any} className="mb-14 md:mb-16">
          <div className="section-label mb-5">The Book</div>
          <a className="underline" href="/media/UrmilaMenonAuthortalk_1eb53d51.pdf">Download the author talk profile (PDF)</a>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 600,
              fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
              color: "#2D2D2D",
              lineHeight: 1.1,
            }}
          >
            Words that
            <br />
            <span style={{ color: "#CC0000" }}>outlast the room.</span>
          </h2>
        </div>

        {/* Book layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Book cover */}
          <div ref={bookRef as any} className="lg:col-span-4">
            <div className="relative" style={{ maxWidth: "280px" }}>
              <div
                className="relative overflow-hidden shadow-2xl"
                style={{ aspectRatio: "448/562" }}
              >
                <img
                  src="/media/author-021_a56e8688.jpg"
                  alt="Color Coded: Finding Ourselves and Our Stories by Urmila Menon"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div
                className="mt-3 inline-block px-3 py-1"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  backgroundColor: "#CC0000",
                  color: "#FFFFFF",
                }}
              >
                #1 Amazon Bestseller
              </div>
              <div
                className="mt-2"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.8125rem",
                  color: "#666666",
                  letterSpacing: "0.04em",
                }}
              >
                Bestseller charts · 7+ weeks · Paperback &amp; eBook
              </div>
            </div>
          </div>

          {/* Book details */}
          <div ref={textRef as any} className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  color: "#2D2D2D",
                  lineHeight: 1.1,
                  marginBottom: "0.5rem",
                }}
              >
                Color Coded
              </h3>
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.1875rem",
                  color: "#888888",
                  marginBottom: "0.25rem",
                }}
              >
                Finding Ourselves and Our Stories
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.875rem",
                  color: "#666666",
                  letterSpacing: "0.06em",
                }}
              >
                By Urmila Menon
              </p>
            </div>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.0625rem",
                color: "#555555",
                lineHeight: 1.8,
              }}
            >
              A #1 Amazon bestselling memoir exploring identity, belonging, and self-discovery across cultures and generations. <em>Color Coded</em> invites readers to examine the stories they tell themselves about who they are — and to reclaim those stories with greater clarity and agency.
            </p>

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
                Conversations sparked by this book
              </div>
              <div className="flex flex-wrap gap-2">
                {["Identity & Belonging", "Storytelling as Self-Discovery", "Intergenerational Perspectives", "Creativity & Authentic Voice"].map((topic) => (
                  <span
                    key={topic}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "#555555",
                      backgroundColor: "#F7F7F7",
                      padding: "0.375rem 0.875rem",
                      border: "1px solid #E5E5E5",
                    }}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <blockquote
              className="border-l-4 pl-6 py-1"
              style={{ borderColor: "#CC0000" }}
            >
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.1875rem",
                  color: "#333333",
                  lineHeight: 1.6,
                  marginBottom: "0.625rem",
                }}
              >
                "A powerful and reflective read that invites us to examine the stories we tell ourselves about identity, worth, and belonging. Urmila's narrative and cultural insight encourage readers to question and reclaim their own stories with greater clarity and agency."
              </p>
              <footer>
                <strong
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                    color: "#2D2D2D",
                    display: "block",
                  }}
                >
                  Kashish Sakrani
                </strong>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    color: "#888888",
                  }}
                >
                  Media Lead, Deloitte Asia Pacific
                </span>
              </footer>
            </blockquote>

            {/* Buy links */}
            <div className="flex flex-col gap-3 pt-1">
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#888888",
                  display: "block",
                }}
              >
                Read the book:
              </span>
              <div className="flex flex-wrap gap-3">
              {[
                { label: "Amazon", href: "https://a.co/d/069ICFAm" },
                { label: "Bookazine", href: "https://bookazine.com.hk/products/color-coded-finding-ourselves-and-our-stories" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    padding: "0.625rem 1.375rem",
                    fontSize: "0.875rem",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    border: "1.5px solid #CC0000",
                    color: "#FFFFFF",
                    backgroundColor: "#CC0000",
                    transition: "background-color 220ms cubic-bezier(0.23,1,0.32,1), color 220ms cubic-bezier(0.23,1,0.32,1), box-shadow 220ms cubic-bezier(0.23,1,0.32,1), transform 220ms cubic-bezier(0.23,1,0.32,1)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "#A30000";
                    el.style.color = "#FFFFFF";
                    el.style.boxShadow = "0 4px 18px rgba(204,0,0,0.35)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "#CC0000";
                    el.style.color = "#FFFFFF";
                    el.style.boxShadow = "none";
                    el.style.transform = "scale(1)";
                  }}
                  onMouseDown={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = "scale(0.97)";
                  }}
                  onMouseUp={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
                  }}
                >
                  {link.label}
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
              </div>
            </div>

            {/* Community waitlist — the same Google Form as /community, offered
                right beside the buy links. Outlined so it reads as a different
                kind of action from "buy the book". */}
            <div className="flex flex-col gap-3 pt-2">
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#888888",
                  display: "block",
                }}
              >
                Join the community:
              </span>
              <a
                href={COMMUNITY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWaitlistClick("home-book-buylinks")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  alignSelf: "flex-start",
                  gap: "0.375rem",
                  padding: "0.625rem 1.375rem",
                  fontSize: "0.875rem",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  border: "1.5px solid #CC0000",
                  color: "#CC0000",
                  backgroundColor: "transparent",
                  transition: "background-color 220ms cubic-bezier(0.23,1,0.32,1), color 220ms cubic-bezier(0.23,1,0.32,1), box-shadow 220ms cubic-bezier(0.23,1,0.32,1), transform 220ms cubic-bezier(0.23,1,0.32,1)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.backgroundColor = "#CC0000";
                  el.style.color = "#FFFFFF";
                  el.style.boxShadow = "0 4px 18px rgba(204,0,0,0.35)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.backgroundColor = "transparent";
                  el.style.color = "#CC0000";
                  el.style.boxShadow = "none";
                  el.style.transform = "scale(1)";
                }}
                onMouseDown={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(0.97)";
                }}
                onMouseUp={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
                }}
              >
                Join the Waitlist
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M6 3h7v7M13 3L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Book Launch Section */}
        <div ref={launchRef as any} className="mt-20 pt-16 border-t" style={{ borderColor: "#E5E5E5" }}>
          <div className="mb-10">
            <div className="section-label mb-4">Book Launch</div>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "#2D2D2D",
                lineHeight: 1.15,
              }}
            >
              The launch that
              <span style={{ color: "#CC0000" }}> started the conversation.</span>
            </h3>
          </div>

          {/* Launch layout: reel (narrow) + community photo (wide) side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Book launch reel — narrow column, 9:16 portrait container */}
            <div className="relative overflow-hidden" style={{ aspectRatio: "9/16", minHeight: "300px" }}>
              <video
                ref={launchVideoRef}
                src="/media/WhatsAppVideo2026-07-05at10.30.53AM_0db8b2de.mp4"
                className="w-full h-full object-cover absolute inset-0"
                autoPlay
                muted
                loop
                playsInline
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)" }}
              >
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.9 }}>
                  Book Launch Reel
                </div>
              </div>
              <ClipSound videoRef={launchVideoRef} label="Book Launch Reel" />
            </div>
            {/* Community photo — 2/3 width, landscape so all people are visible */}
            <div className="relative overflow-hidden lg:col-span-2" style={{ minHeight: "320px" }}>
              <img
                src="/media/book-launch-community_7ad37e6b.jpeg"
                alt="Book launch group photo — everyone holding Color Coded"
                className="w-full h-full object-cover absolute inset-0"
                style={{ objectPosition: "center 40%" }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)" }}
              >
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.85 }}>
                  The community that showed up
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Color Coded Community — waitlist teaser. Text-only on purpose: the
            poster lives on /community so the home page carries no extra weight. */}
        <div
          ref={communityRef as any}
          className="mt-20 pt-16 border-t"
          style={{ borderColor: "#E5E5E5" }}
        >
          <div
            className="px-6 py-10 md:px-12 md:py-14"
            style={{ backgroundColor: "#F7F7F7", borderLeft: "4px solid #CC0000" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="section-label mb-4">Beyond the book</div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                    color: "#2D2D2D",
                    lineHeight: 1.15,
                  }}
                >
                  The Color Coded
                  <span style={{ color: "#CC0000" }}> Community.</span>
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.0625rem",
                    color: "#555555",
                    lineHeight: 1.8,
                    marginTop: "1rem",
                    maxWidth: "48ch",
                  }}
                >
                  A place for women across generations to share the stories behind the book’s themes of identity and belonging.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <dl className="flex flex-col gap-3">
                  {COMMUNITY_MILESTONES.map((milestone) => (
                    <div key={milestone.label} className="flex items-baseline justify-between gap-4 border-b pb-2" style={{ borderColor: "#E0E0E0" }}>
                      <dt
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 600,
                          fontSize: "0.6875rem",
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "#888888",
                        }}
                      >
                        {milestone.label}
                      </dt>
                      <dd
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 600,
                          fontSize: "0.9375rem",
                          color: "#CC0000",
                          textAlign: "right",
                        }}
                      >
                        {milestone.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={COMMUNITY_PATH}
                  onClick={(e) => {
                    e.preventDefault();
                    trackWaitlistClick("home-book-section");
                    navigate(COMMUNITY_PATH);
                  }}
                  className="btn-red"
                  style={{ alignSelf: "flex-start", textDecoration: "none" }}
                >
                  Join the Waitlist
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Book quote */}
        <div
          className="mt-14 md:mt-20 border-t border-b py-14 md:py-20 text-center"
          style={{ borderColor: "#E5E5E5" }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)",
              color: "#2D2D2D",
              lineHeight: 1.5,
              maxWidth: "700px",
              margin: "0 auto 1rem",
            }}
          >
            "Pick up the mic, share your story, and pass it on."
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.8125rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#CC0000",
            }}
          >
            — Color Coded: Finding Ourselves and Our Stories
          </p>
        </div>
      </div>
    </section>
  );
}
