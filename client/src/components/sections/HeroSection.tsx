const reel = import.meta.env.VITE_SPEAKER_REEL_URL;
const poster = import.meta.env.VITE_SPEAKER_POSTER_URL || "/media/tedx-hkust.jpeg";

export default function HeroSection() {
  return (
    <section id="home" aria-label="Urmila Menon on stage" className="pt-16 md:pt-20">
      <div className="relative aspect-video w-full bg-black">
        {reel ? (
          <video controls playsInline preload="none" poster={poster} src={reel}
            onPlay={() => (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "speaker_reel_play")}
            aria-label="Urmila Menon speaker reel" className="block w-full h-full object-contain">
            {import.meta.env.VITE_SPEAKER_CAPTIONS_URL && (
              <track kind="captions" srcLang="en" label="English" src={import.meta.env.VITE_SPEAKER_CAPTIONS_URL} />
            )}
          </video>
        ) : (
          <>
            <img src={poster} fetchPriority="high" className="w-full h-full object-cover object-[50%_36%]"
              alt="Urmila Menon speaking at TEDx HKUST in Hong Kong" />
            <div className="absolute inset-0 flex items-center pl-[6%] bg-linear-to-r from-black/90 via-black/15 to-transparent">
              <div className="text-white">
                <div className="tracking-[0.15em] uppercase text-[clamp(0.6rem,1vw,1rem)]">TEDx HKUST</div>
                <div className="my-[2vw] leading-[1.02] text-[6vw] font-semibold" style={{fontFamily:"var(--font-display)"}}>The Misfit<br/>Advantage</div>
                <a className="inline-flex items-center text-[clamp(0.75rem,1.3vw,1.25rem)] underline underline-offset-4 min-h-11" href="https://www.youtube.com/watch?v=YPSGRxD2bZc">Watch the TEDx talk ↗</a>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
