/**
 * Home — Urmila Menon: TEDx Speaker, Author & Educator
 * Design: White & Christmas Red — Clean, minimalist, conversion-focused
 * Inspired by: veronicallorcasmith.com + jolodder.com
 * Sections: Hero → LogoBar → Speaking Highlights → Testimonials → Book → Speaking → Programs → Media → About → Contact → Footer
 */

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

export default function Home() {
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
