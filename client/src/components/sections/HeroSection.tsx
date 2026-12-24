// Set VITE_SPEAKER_REEL_URL to the approved MP4 at build time.
// The stage portrait stays in place until the reel is available.
const reel = import.meta.env.VITE_SPEAKER_REEL_URL;
const poster = "/media/tedx-stage-full-body_efe6e3c8.jpeg";

export default function HeroSection() {
  return (
    <section id="home" className="container pt-28 lg:pt-36 pb-12 lg:pb-20">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12 items-center">
        <div className="min-w-0">
          {reel ? (
            <video controls playsInline preload="none" poster={poster} src={reel}
              aria-label="Urmila Menon speaker reel" className="block w-full aspect-video bg-black">
              {import.meta.env.VITE_SPEAKER_CAPTIONS_URL && (
                <track kind="captions" srcLang="en" label="English" src={import.meta.env.VITE_SPEAKER_CAPTIONS_URL} />
              )}
            </video>
          ) : (
            <img src={poster} fetchPriority="high" className="w-full aspect-video object-cover object-[50%_35%]"
              alt="Urmila Menon speaking at TEDx HKUST in Hong Kong" />
          )}
        </div>
        <div>
          <div className="section-label mb-4">Hong Kong · Keynote speaker</div>
          <h1 className="text-5xl xl:text-7xl font-semibold tracking-tight">Urmila Menon</h1>
          <p className="mt-4 text-xl font-semibold text-neutral-900">Who speaks up when everyone agrees with AI?</p>
          <p className="mt-3">I help leaders and teams think independently, voice a different view and build trust across generations and cultures.</p>
          <p className="mt-4 text-sm">TEDx speaker · #1 Amazon bestselling author · Founder of Menon Advisory</p>
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <a className="btn-red" href="#contact">Book Urmila</a>
            <a href="#speaking" className="font-semibold underline underline-offset-4">Explore keynotes</a>
          </div>
        </div>
      </div>
    </section>
  );
}
