import { useEffect, useRef, useState } from "react";

const clips = {
  festival: ["Green Women Festival · Closing keynote", "WhatsAppVideo2026-07-05at10.43.36AM_ea4c3959.mp4", "WhatsAppImage2026-07-05at10.42.45AM_1f052cde.jpeg"],
  school: ["Hong Kong Academy · School visit", "WhatsAppVideo2026-07-05at10.32.47AM_cd0f58d9.mp4", "hka-assembly_adaaf891.jpeg"],
  book: ["Color Coded · Bookazine launch", "WhatsAppVideo2026-07-05at10.30.53AM_0db8b2de.mp4", "book-launch-community_7ad37e6b.jpeg"],
  interview: ["Entrepreneur Stories · In conversation", "entrepreneur-stories-agency-clip_de0d9352.mp4", "entrepreneur-stories-team_db8f0867.jpeg"],
  bazaar: ["Harper’s BAZAAR · The Anniversary Experience", "", "harpers-bazaar-the-hari.jpeg"],
};

// Keep the visitor's play/pause choice. Silent previews start only while visible.
export function Clip({ kind, source, tall = false }: { kind: keyof typeof clips; source?: string; tall?: boolean }) {
  const [title, file, photo] = clips[kind];
  const el = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const v = el.current;
    if (!v || !window.IntersectionObserver) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let manual = false;
    const takeControl = () => { manual = true; };
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) v.pause();
      else if (entry.intersectionRatio >= 0.55 && v.muted && !manual && !motion.matches && !saveData) {
        v.play().catch(() => {});
      }
    }, {threshold: [0, 0.55]});
    watch.observe(v);
    v.addEventListener("pointerdown", takeControl);
    v.addEventListener("keydown", takeControl);
    return () => {
      watch.disconnect();
      v.removeEventListener("pointerdown", takeControl);
      v.removeEventListener("keydown", takeControl);
    };
  }, []);
  const ratio = tall ? "aspect-[4/5]" : "aspect-video";
  return <figure className="print-hide min-w-0">
    <div className={ratio+" relative overflow-hidden bg-stone-100"}>
      {failed ? <img className="w-full h-full object-cover" alt={title} src={"/media/"+photo} /> :
        <video ref={el} muted playsInline controls loop preload="none" aria-label={title}
          src={source || "/media/"+file} poster={"/media/"+photo}
          className={"absolute inset-0 h-full w-full "+(active ? "object-contain bg-neutral-950" : "object-cover")}
          onPlaying={()=>setActive(true)} onError={()=>setFailed(true)} />}
    </div>
    <figcaption className="mt-3 text-sm font-semibold">{title}{failed && <span> · Photo</span>}</figcaption>
  </figure>;
}

const talks = {
  offbeat: ["Offbeat Sparks", "Reclaiming Human Agency in the Age of AI", "FjkPgpXbURA", "offbeat-sparks.jpg"],
  tedx: ["TEDx HKUST", "The Misfit Advantage", "YPSGRxD2bZc", "tedx-hkust.jpeg"],
};

export function Film({ kind }: { kind: keyof typeof talks | "bazaar" }) {
  const [playing, setPlaying] = useState(false);
  const bazaar = kind === "bazaar";
  const [label, title, id, photo] = bazaar
    ? ["Harper’s BAZAAR", "The Anniversary Experience", "Df1Z4D8SDEu", "harpers-bazaar-the-hari.jpeg"]
    : talks[kind];
  const url = bazaar ? "https://www.instagram.com/reel/"+id+"/" : "https://www.youtube.com/watch?v="+id;
  const embed = bazaar ? "https://drive.google.com/file/d/117itPf9sTt3NEokf2MgQ7ZVMvrRXWktL/preview" : "https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&playsinline=1&rel=0";
  const film = import.meta.env.VITE_BAZAAR_REEL_URL;
  if (bazaar && film) return <Clip kind="bazaar" source={film} tall />;
  return <figure className="min-w-0 print-hide">
    <div className={"relative w-full overflow-hidden bg-stone-100 "+(bazaar ? "aspect-[4/5]" : "aspect-video")}>
      {playing ? <iframe title={label+" · "+title} src={embed} allowFullScreen allow="autoplay; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 w-full h-full border-0" /> :
        <button type="button" aria-label={"Play "+label+" film"} onClick={()=>setPlaying(true)}
          className="group absolute inset-0 w-full h-full cursor-pointer text-left">
          <img src={"/media/"+photo} alt="" loading="lazy" className={"w-full h-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105 "+(kind==="tedx"?"object-[50%_36%]":"")} />
          <span className="absolute bottom-4 left-4 bg-white text-neutral-900 flex items-center gap-3 px-4 py-3 text-xs uppercase font-bold tracking-wider">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4 fill-red-700"><path d="M2 1L15 8 2 15Z"/></svg>
            {bazaar ? "Watch the event film" : label}
          </span>
        </button>}
    </div>
    <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
      <strong>{title}</strong>
      {bazaar && <a className="underline underline-offset-4" href="https://drive.google.com/file/d/117itPf9sTt3NEokf2MgQ7ZVMvrRXWktL/view" target="_blank" rel="noopener noreferrer">Film with voiceover ↗</a>}
      <a className="underline underline-offset-4" href={url} target="_blank" rel="noopener noreferrer">{bazaar ? "Instagram" : "YouTube"} ↗</a>
    </figcaption>
  </figure>;
}

export function StageFilms() {
  return <section className="container py-12 print-hide" aria-label="Watch Urmila on stage">
    <div className="section-label mb-6">Watch Urmila on stage</div>
    <div className="grid gap-7 md:grid-cols-3">
      <Film kind="offbeat" /><Film kind="tedx" /><Clip kind="festival" />
    </div>
  </section>;
}
