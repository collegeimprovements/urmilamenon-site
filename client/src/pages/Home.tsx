/**
 * Home — Urmila Menon: TEDx Speaker, Author & Educator
 * Design: White & Christmas Red — Clean, minimalist, conversion-focused
 * Inspired by: veronicallorcasmith.com + jolodder.com
 * Sections: Hero → LogoBar → Speaking → Programs → Book → About → Media → Contact → Footer
 */

import Navigation from "@/components/Navigation";
import HeroSection from "@/components/sections/HeroSection";
import LogoBar from "@/components/sections/LogoBar";
import SpeakingSection from "@/components/sections/SpeakingSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import BooksSection from "@/components/sections/BooksSection";
import AboutSection from "@/components/sections/AboutSection";
import MediaSection from "@/components/sections/MediaSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF" }}>
      <Navigation />
      <main>
        <HeroSection />
        <LogoBar />
        <SpeakingSection />
        <ProgramsSection />
        <BooksSection />
        <AboutSection />
        <MediaSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
