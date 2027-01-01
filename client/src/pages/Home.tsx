import { Clip, Film, StageFilms } from "@/components/Films";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/sections/HeroSection";
import LogoBar from "@/components/sections/LogoBar";
import SpeakingSection from "@/components/sections/SpeakingSection";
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

function Testimonial({quote,name,role}:{quote:string;name:string;role:string}) {
  return <figure className="border-t border-red-700 pt-6 mt-6">
    <blockquote className="text-[1.4rem] md:text-[1.65rem] leading-snug text-stone-900" style={{fontFamily:"var(--font-display)"}}>“{quote}”</blockquote>
    <figcaption className="mt-5 text-sm text-neutral-700"><strong className="block text-base text-neutral-950">{name}</strong>{role}</figcaption>
  </figure>;
}

function Experience({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="experiences" className="bg-white border-y border-stone-200 py-12 lg:py-20">
      <div className="container">
        <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-center">
          <div className="contents lg:block lg:col-start-2 lg:row-start-1">
            <div>
            <div className="section-label mb-5">Private experiences · Hong Kong</div>
            <Heading className={heading}>Color-Coded<br/>Conversations</Heading>
            </div>
            <div className="order-3">
            <p className="text-xl lg:mt-5 text-stone-900">What color takes you back to a moment you never want to forget?</p>
            <p className="mt-4">You invite your guests. Urmila designs and hosts a gathering around color, memory and the stories behind the things we keep. Guests can share a story or simply listen.</p>
            <a className="btn-red mt-6 text-center" href={standalone ? "#contact" : "/color-coded-conversations"}>
              {standalone ? "Plan a private experience" : "Explore private experiences"}
            </a>
            <div className="mt-8 border-t border-stone-300 pt-6">
              <h2 className="text-3xl">Harper’s BAZAAR Hong Kong</h2>
              <p className="mt-2 text-sm font-semibold text-red-800">Sold out · The Hari · 11 November 2026</p>
              <p className="mt-3">For the first anniversary of Color Coded, Urmila and Harper’s BAZAAR brought guests together to discover the stories behind each other’s color choices.</p>
              <a className={link+" mt-3"} href="https://www.harpersbazaar.com.hk/art-and-design/color-coded-conversation-urmila-menon" target="_blank" rel="noopener noreferrer">Read the Harper’s BAZAAR feature ↗</a>
            </div>
            </div>
          </div>
          <div className="order-2 lg:col-start-1 lg:row-start-1"><Film kind="bazaar" /></div>
        </div>
        <div className="grid gap-10 md:grid-cols-2 mt-12 lg:mt-16">
          <div>
            <img loading="lazy" className="aspect-[3/2] w-full object-cover object-[50%_45%]" src="/media/bazaar-portrait.jpg" alt="Urmila introducing Color Coded at The Hari" />
            <Testimonial quote="She brought thoughtful ideas, careful preparation, and a warm, engaging approach that made the experience meaningful for our participants." name="Bill Chan" role="Publisher, Harper’s BAZAAR Hong Kong" />
          </div>
          <div>
            <img loading="lazy" className="aspect-[3/2] w-full object-contain" src="/media/bazaar-group.webp" alt="Urmila and guests holding Color Coded cards at The Hari" />
            <Testimonial quote="Her warmth and inclusive approach created an environment where meaningful conversations, thoughtful listening, and open sharing came naturally." name="Joanna Hotung" role="Director, Hotung Mills Education Foundation" />
          </div>
        </div>
        {standalone && <div className="mt-14 border-t border-stone-200 pt-10">
          <img loading="lazy" src="/media/bazaar-guests.jpg" alt="A conversation with guests at The Hari" className="w-full aspect-[2/1] object-cover mb-8" />
          <div className="section-label mb-5">Inside the experience</div>
          <h2 className={sub}>See → Unlearn → Rebuild</h2>
          <p className="max-w-3xl">Guests discover the memory behind a color, write down a label they have outgrown and choose one change to take home.</p>
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div><h3 className={sub}>For brands and private clients</h3><p>At a jewellery dinner, a piece from the collection might prompt a story about something a guest inherited. The color of a watch dial might bring back a place they once called home.</p></div>
            <div><h3 className={sub}>For leadership teams</h3><p>Open an offsite with a story colleagues rarely hear in a meeting. A color can introduce a first job, a family tradition or a turning point that shaped how someone leads.</p></div>
          </div>
          <a className="btn-red mt-8" href="#contact">Discuss your gathering</a>
        </div>}
      </div>
    </section>
  );
}

const printStyles = `@media print {
  header, nav, footer, #contact, button, .print-hide, #speaking a {display:none!important}
  #speaking * {opacity:1!important; transform:none!important; transition:none!important}
  #speaking, main, main > section {padding:0!important}
  #speaking .group {break-inside:avoid}
}`;
const link = "inline-block underline underline-offset-4 font-semibold py-2";
const heading = "text-4xl md:text-6xl font-semibold tracking-tight";
const sub = "text-2xl md:text-3xl font-semibold mb-4";
const paths = [
  ["/keynotes", "Keynotes", "For conferences and leadership teams"],
  ["/color-coded-conversations", "Private experiences", "For brands and invited guests"],
  ["/schools", "Schools", "For students, parents and alumni"],
  ["/author", "Author & festivals", "For literary and arts programmes"],
];

function Page({ children, type }: { children: React.ReactNode; type: string }) {
  useHashLanding();
  return <><Navigation /><main className="pt-16 md:pt-20">{children}<ContactSection initialType={type} /></main><Footer /></>;
}

export function PrivateEvents() {
  return <Page type="private"><Experience standalone /></Page>;
}

export function Keynotes() {
  return <Page type="keynote">
    <section className="bg-neutral-100 py-16">
      <div className="container">
        <div className="section-label mb-5">Hong Kong · Available internationally</div>
        <h1 className={heading}>Leadership and human agency<br/>in the age of AI</h1>
        <p className="text-xl max-w-3xl my-6">When everyone has access to the same answers, whose judgement do you trust? Urmila Menon’s keynotes give leaders and teams a way to question assumptions and explain the choices they make.</p>
        <div className="flex gap-6 flex-wrap items-center">
          <a href="#contact" className="btn-red">Check availability</a>
          <style>{printStyles}</style>
          <button className={link} onClick={() => window.print()}>Print or save keynote details</button>
          <p className="hidden print:block">Urmila Menon · hello@urmilamenon.com · urmilamenon.com</p>
          <a href="https://www.youtube.com/watch?v=YPSGRxD2bZc" className={link+" print-hide"}>Watch Urmila at TEDx HKUST ↗</a>
        </div>
      </div>
    </section>
    <StageFilms />
    <SpeakingSection />
    <div className="container pb-14">
      <h2 className={sub}>From the stage to the team</h2>
      <p className="max-w-3xl mb-4">Follow the keynote with a leadership workshop on communicating a difficult decision, or bring colleagues together through a guided exchange of personal stories.</p>
      <a className={link} href="/color-coded-conversations">Explore Color-Coded Conversations →</a>
    </div>
  </Page>;
}

const schools = [
  ["Ages 11+ · 45 min including Q&A","The Misfit Advantage","How do you belong without hiding who you are? Students explore a moment when they felt out of place and consider what that difference might allow them to contribute."],
  ["Whole school · 45 min including Q&A","The Power of Stories","For Literacy Week, Urmila takes students from the first idea for Color Coded to the day it became a bestseller. Students ask their own questions about writing and publishing."],
  ["Ages 13+ · 60–65 min · Up to 30","Noticing the World Around You","Students sketch with their non-dominant hand and use short writing prompts to turn everyday observations into a visual journal."],
  ["IB Diploma · 65 min · Up to 30","Reading Art with the Artist","Students interpret color and symbolism in five to eight artworks. They use visual evidence to defend a reading before comparing it with the artist’s intentions."],
  ["Grade 11 · IB English · 75 min","Finding Your Voice in the Age of AI","In one bespoke session, students compare Banana Yoshimoto’s Kitchen with Urmila’s Homekong series and describe belonging in their own words. Other sessions can start with a class text."],
  ["Parents, alumni and staff · 75 min","Color-Coded Conversations","Host a welcome evening, alumni reunion or staff retreat. Guests share a memory, write down a label they have outgrown and choose one thing to do differently."],
];

export function Schools() {
  return <Page type="schools">
    <section className="container py-14 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="section-label mb-5">Hong Kong · School programmes</div>
          <h1 className={heading}>School keynotes and author visits</h1>
          <p className="my-6 text-lg">Urmila Menon is a Hong Kong registered teacher, former EDB NET and bestselling author. Start with a single assembly or build a programme across the school year, from identity and belonging to independent thought and expression.</p>
          <a className="btn-red" href="#contact">Plan a school visit</a>
        </div>
        <div>
          <Clip kind="school" />
        </div>
      </div>
      <div className="grid gap-x-12 md:grid-cols-2 mt-6">
        <Testimonial quote="Our staff and students were engaged by your insights, and your contributions to Literacy Week, particularly your creative workshop and the secondary school assembly, left a lasting impression." name="Jo Crimmins" role="Secondary School Principal, Hong Kong Academy" />
        <Testimonial quote="It was more than a talk, it was the opening statement in a conversation, one that I am excited to be part of. One that our students are lucky to be part of, and our school is proud to host." name="Chris Llewellyn" role="Middle School Principal, Stamford American School Hong Kong" />
      </div>
      <h2 className="mt-16 text-4xl mb-8">Choose a session for your audience</h2>
      <div className="grid md:grid-cols-2 gap-x-14 gap-y-9">
        {schools.map(([info,title,text])=><article key={title} className="border-t border-neutral-300 pt-6">
          <div className="mb-3 text-sm text-red-800 font-semibold">{info}</div>
          <h3 className={sub}>{title}</h3><p>{text}</p>
        </article>)}
      </div>
      <a href="/color-coded-conversations" className={link+" mt-6"}>See the signature experience →</a>
    </section>
  </Page>;
}

export function Author() {
  return <Page type="author">
    <section className="container py-14 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
      <div>
        <div className="section-label mb-6">Author visits · Literary and arts festivals</div>
        <h1 className={heading}>Color Coded</h1>
        <h2 className="text-3xl mt-3">Finding Ourselves and Our Stories</h2>
        <p className="my-6 text-lg">Urmila Menon’s #1 Amazon bestseller explores identity and belonging across cultures and generations. Each chapter ends with a prompt. In her live sessions, readers use those questions to tell stories of their own.</p>
        <div className="flex flex-wrap gap-5 items-center">
          <a className="btn-red" href="#contact">Invite Urmila</a>
          <a className={link} href="/media/UrmilaMenonAuthortalk_1eb53d51.pdf">Author profile (PDF)</a>
        </div>
        <div className="mt-5 flex flex-wrap gap-5">
          <a className={link} href="https://bookazine.com.hk/products/color-coded-finding-ourselves-and-our-stories">Buy at Bookazine ↗</a>
          <a className={link} href="https://a.co/d/069ICFAm">Buy on Amazon ↗</a>
          <a className={link} href="/community">Join the community →</a>
        </div>
      </div>
      <img className="max-h-96 mx-auto" src="/media/color-coded-book.jpeg" alt="Color Coded book cover by Urmila Menon" />
    </section>
    <section className="container grid md:grid-cols-2 gap-10 items-center pb-16">
      <Clip kind="book" />
      <div><div className="section-label mb-4">From the book launch</div>
        <Testimonial quote="A powerful and reflective read that invites us to examine the stories we tell ourselves about identity, worth, and belonging." name="Kashish Sakrani" role="Media Lead, Deloitte Asia Pacific" />
      </div>
    </section>
    <section className="bg-stone-50 py-14"><div className="container">
      <h2 className={heading}>Festival sessions</h2>
      <div className="grid md:grid-cols-2 gap-12 mt-10">
        <article>
          <img className="w-full h-80 object-contain mb-6" src="/media/how-do-you-feel.jpeg" alt="Painted faces from How Do You Feel Today?" />
          <h3 className={sub}>How Do You Feel Today?</h3>
          <p>Choose a painting. Write down the first feeling it brings up. Urmila shares how she used coffee, acrylics and markers to celebrate shades of brown in the work that became her book cover. Guests draw a chapter prompt and can swap stories with someone who drew the same question.</p>
        </article>
        <article>
          <div className="grid grid-cols-2 gap-4 mb-6"><img className="w-full h-80 object-contain" src="/media/homekong-art.jpg" alt="A boat crossing a painted cityscape in Homekong" /><img className="w-full h-80 object-contain" src="/media/homekong.jpeg" alt="Homekong artwork bringing Kerala and Hong Kong together" /></div>
          <h3 className={sub}>Homekong</h3>
          <p>What have you seen in Hong Kong that took you straight back to where you grew up? Urmila brings Kerala’s snake boats and Hong Kong’s red-sailed junks into the same waters. A small exhibition opens a conversation about carrying two homes in one story.</p>
        </article>
      </div>
      <p className="mt-8">Both sessions can include an author Q&amp;A and book signing. For a hands-on workshop, <strong>Noticing the World Around You</strong> combines observation, sketching and storytelling.</p>
      <div className="flex gap-6 flex-wrap mt-5"><a className={link} href="/schools">Literacy Week and IB workshops →</a><a className={link} href="/color-coded-conversations">Host a private conversation →</a></div>
    </div></section>
  </Page>;
}

export default function Home() {
  useHashLanding();
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <LogoBar />
        <section id="programs" className="container py-12 md:py-20">
          <div className="section-label mb-5">TEDx speaker · #1 Amazon bestselling author · Founder, Menon Advisory</div>
          <h1 className={heading}>Urmila Menon<br/><span className="text-red-700">Keynote speaker in Hong Kong</span></h1>
          <p className="mt-6 text-xl max-w-3xl">I help leaders and teams think independently, speak up and build trust across cultures and generations as AI reshapes how we work.</p>
          <div className="mt-6 flex gap-6 flex-wrap items-center"><a className="btn-red print-hide" href="#contact">Check availability</a><a href="/keynotes" className={link}>View keynote details →</a></div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
            {paths.map(([path,title,audience])=><a key={path} href={path} className="group border-t-2 border-red-700 pt-4">
              <h2 className="text-2xl group-hover:text-red-700">{title} ↗</h2><p className="mt-2">{audience}</p>
            </a>)}
          </div>
        </section>
        <StageFilms />
        <section id="speaking" className="bg-stone-100 py-16">
          <div className="container grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-label mb-5">Signature keynote</div>
              <h2 className={heading}>The Misfit Advantage</h2>
              <p className="text-xl mt-5">Who speaks up when everyone agrees with AI?</p>
              <p className="my-4">Through <strong>Unlearn → Unravel → Rebuild</strong>, audiences question assumptions, identify what keeps them silent and practise contributing a different perspective.</p>
              <p>Pair it with <strong>Leadership Communication in the Age of AI</strong> to help managers explain decisions and build trust across generations.</p>
              <a className={link+" mt-5"} href="/keynotes">Compare keynotes and audience takeaways →</a>
            </div>
            <div>
              <img loading="lazy" className="w-full aspect-video object-cover" src="/media/keynote-cropped_0da2dc5f.jpeg" alt="Urmila Menon delivering a keynote" />
              <Testimonial quote="A powerful session on identity, intersectionality, and belonging that created space for reflection, connection, and psychological safety." name="Rosa De Falco" role="AI & Inclusion Lead, Vodafone Group" />
            </div>
          </div>
        </section>
        <Experience />
        <section className="container grid md:grid-cols-2 gap-12 py-16">
          <div id="book" className="scroll-mt-24"><Clip kind="book" /><h2 className={sub+" mt-6"}>Color Coded</h2><p>The book that started the conversation. Explore author talks and festival sessions where readers respond to art, memory and the stories behind the colors they choose.</p><a href="/author" className={link}>Explore the book and festival sessions →</a></div>
          <div><Clip kind="school" /><h2 className={sub+" mt-6"}>Schools and education conferences</h2><p>Plan a student keynote, Literacy Week author visit, IB workshop or parent evening with a Hong Kong registered teacher and former EDB NET.</p><a href="/schools" className={link}>See programmes by age and duration →</a></div>
        </section>
        <section id="about" className="bg-stone-100 py-14"><div className="container grid md:grid-cols-2 items-center gap-10">
          <Clip kind="interview" />
          <div><h2 className={sub}>About Urmila</h2>
            <p>Urmila Menon is a Hong Kong-based TEDx speaker, author and founder of Menon Advisory and the Color Coded Community. Her career has taken her from technology and corporate training to classrooms, universities and international art exhibitions. Across those settings, she asks what makes someone confident enough to offer a different view.</p>
            <div id="media" className="flex flex-wrap gap-5 mt-5 scroll-mt-24">
              <a href="https://www.youtube.com/watch?v=YPSGRxD2bZc" className={link}>TEDx HKUST ↗</a>
              <a href="https://www.youtube.com/watch?v=FQirBtIUvD0" className={link}>RTHK Brunch ↗</a>
              <a href="https://www.youtube.com/watch?v=_vNwSqj1SdE" className={link}>Entrepreneur Stories ↗</a>
            </div>
          </div>
        </div></section>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
