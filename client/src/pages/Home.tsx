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

export function Experience({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="experiences" className="bg-[#241820] py-16 lg:py-24">
      <div className="container grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div>
          <div className="text-xs tracking-[0.2em] uppercase text-rose-200 mb-5">Private experiences · Hong Kong</div>
          <Heading className="text-white text-4xl md:text-6xl font-semibold">Color-Coded Conversations</Heading>
          <p className="text-white mt-6 text-lg">What color takes you back to a moment you never want to forget?</p>
          <p className="text-stone-200 mt-4">You invite your guests. Urmila designs and hosts an in-person conversation around color, memory and the stories behind the things we keep. Guests can share a story or simply listen.</p>
          {standalone && <>
            <h2 className="text-white text-2xl mt-8">For brands and private clients</h2>
            <p className="text-stone-200 mt-3">At a jewellery dinner, a piece from the collection might prompt a question about something a guest inherited. Over lunch, the color of a watch dial might bring back a place they once called home. Each gathering starts with your audience and the occasion.</p>
            <h2 className="text-white text-2xl mt-8">For leadership teams</h2>
            <p className="text-stone-200 mt-3">Open an offsite with a story colleagues rarely hear in a meeting. A color can introduce a first job, a family tradition or a turning point that shaped how someone leads.</p>
          </>}
          <a className="btn-red mt-7" href={standalone ? "#contact" : "/color-coded-conversations"}>
            {standalone ? "Plan a private experience" : "Explore private experiences"}
          </a>
        </div>
        <div className="border-t border-rose-200/50 pt-7">
          <div className="text-rose-200 text-xs uppercase tracking-widest">Sold out · The Hari, Hong Kong · 11 November 2026</div>
          <h2 className="text-white text-3xl mt-4">Harper’s BAZAAR × Color Coded Conversations</h2>
          <p className="text-stone-200 mt-4">To mark the first anniversary of her bestselling book Color Coded, Urmila co-hosted an evening of storytelling and guided reflection with Harper’s BAZAAR Hong Kong.</p>
          <blockquote className="text-white text-xl mt-6">“She brought thoughtful ideas, careful preparation, and a warm, engaging approach that made the experience meaningful for our participants.”</blockquote>
          <p className="text-rose-200 mt-3 text-sm">Bill Chan · Publisher, Harper’s BAZAAR Hong Kong</p>
          <a href="https://www.instagram.com/reel/Df1Z4D8SDEu/" className="inline-block mt-7 text-white underline underline-offset-4">Watch the anniversary evening on Instagram ↗</a>
        </div>
      </div>
    </section>
  );
}

export function PrivateEvents() {
  useHashLanding();
  return <><Navigation /><main className="pt-20"><Experience standalone /><ContactSection /></main><Footer /></>;
}

export default function Home() {
  useHashLanding();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF" }}>
      <Navigation />
      <main>
        <HeroSection />
        <LogoBar />
        <div className="container flex flex-wrap justify-center gap-6 pt-8 font-semibold underline underline-offset-4">
          <a href="#speaking">Conference keynotes</a>
          <a href="/color-coded-conversations">Private experiences</a>
          <a href="#programs">Schools &amp; workshops</a>
        </div>
        <SpeakingSection />
        <Experience />
        <TestimonialsSection />
        <BooksSection />
        <ProgramsSection />
        <SpeakingHighlightsSection />
        <MediaSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
