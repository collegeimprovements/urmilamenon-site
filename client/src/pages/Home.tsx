/**
 * Home — Urmila Menon: TEDx Speaker, Author & Educator
 * Design: White & Christmas Red — Clean, minimalist, conversion-focused
 * Inspired by: veronicallorcasmith.com + jolodder.com
 * Sections: Hero → LogoBar → Speaking Highlights → Testimonials → Book → Speaking → Programs → Media → About → Contact → Footer
 */

import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/sections/HeroSection";
import LogoBar from "@/components/sections/LogoBar";
import SpeakingHighlightsSection from "@/components/sections/SpeakingHighlightsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BooksSection from "@/components/sections/BooksSection";
import SpeakingSection from "@/components/sections/SpeakingSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import MediaSection from "@/components/sections/MediaSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

/**
 * Arriving from another page with a hash (e.g. "Book" tapped on /community sends
 * you to /#book) — jump straight to that section once it has rendered. Instant,
 * not smooth: a smooth scroll across the whole page would take seconds.
 */
function useHashLanding() {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash || hash === "#") return;

    const frame = requestAnimationFrame(() => {
      try {
        document.querySelector(hash)?.scrollIntoView({ behavior: "instant", block: "start" });
      } catch {
        /* malformed hash — leave the page at the top */
      }
    });

    return () => cancelAnimationFrame(frame);
  }, []);
}

export default function Home() {
  useHashLanding();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF" }}>
      <Navigation />
      <main>
        <HeroSection />
        <LogoBar />
        <SpeakingHighlightsSection />
        <TestimonialsSection />
        <BooksSection />
        <SpeakingSection />
        <ProgramsSection />
        <MediaSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
