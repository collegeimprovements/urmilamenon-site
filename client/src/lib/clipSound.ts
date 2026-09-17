/**
 * Sound for the site's video clips.
 *
 * Every clip autoplays muted — browsers refuse anything else. Once the visitor
 * has tapped, clicked or pressed a key anywhere on the page, sound follows them:
 * the clip at the middle of the screen plays aloud as they scroll, a clip under
 * the mouse takes priority, and a tapped clip keeps its sound until a different
 * clip scrolls to the middle. Only one clip is ever audible. Tapping the audible
 * clip turns sound off for every clip; tapping any clip turns it back on.
 *
 * Before that first interaction no browser will play sound however the page
 * asks, so the clip that would be audible shows a "Tap for sound" cue instead.
 *
 * The UI half is components/ClipSound.tsx.
 */

export type ClipSoundState = {
  /** The clip currently playing with sound */
  audible: HTMLVideoElement | null;
  /** The clip that would be audible, but the browser won't allow sound yet */
  cue: HTMLVideoElement | null;
};

const clips = new Set<HTMLVideoElement>();
let hovered: HTMLVideoElement | null = null;
/** A tapped clip, and whichever clip was at the middle of the screen when it was tapped */
let pinned: { clip: HTMLVideoElement; centreWhenPinned: HTMLVideoElement | null } | null = null;
/** False once the visitor mutes by tapping the audible clip */
let soundOn = true;
/** Stands in for navigator.userActivation where a browser lacks it */
let gestureSeen = false;
/** Clips the browser refused to unmute. Not retried until the visitor's next gesture. */
let refused = new WeakSet<HTMLVideoElement>();

let state: ClipSoundState = { audible: null, cue: null };
const listeners = new Set<() => void>();

export function subscribeToClipSound(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getClipSoundState(): ClipSoundState {
  return state;
}

/** Hand a clip with an audio track over to this module. Returns the cleanup. */
export function registerClip(clip: HTMLVideoElement): () => void {
  listenToPage();
  clips.add(clip);
  scheduleUpdate();
  return () => {
    clips.delete(clip);
    if (hovered === clip) hovered = null;
    if (pinned?.clip === clip) pinned = null;
    update();
  };
}

export function hoverClip(clip: HTMLVideoElement | null): void {
  hovered = clip;
  update();
}

export function unhoverClip(clip: HTMLVideoElement | null): void {
  if (hovered !== clip) return;
  hovered = null;
  update();
}

/** A tap, click or Enter on a clip. Runs inside the gesture, which iOS needs to allow sound. */
export function tapClip(clip: HTMLVideoElement | null): void {
  if (!clip) return;
  if (state.audible === clip) {
    soundOn = false;
    pinned = null;
  } else {
    soundOn = true;
    pinned = { clip, centreWhenPinned: centreClip() };
  }
  update();
}

function update() {
  const centre = centreClip();
  if (hovered && !inView(hovered)) hovered = null;
  if (pinned && (!inView(pinned.clip) || (centre && centre !== pinned.centreWhenPinned))) {
    pinned = null;
  }

  const focus = soundOn && !document.hidden ? (hovered ?? pinned?.clip ?? centre) : null;
  const allowed = focus !== null && canPlaySound() && !refused.has(focus);
  const audible = allowed ? focus : null;
  const cue = allowed ? null : focus;

  if (audible !== state.audible) {
    if (state.audible) state.audible.muted = true;
    if (audible) unmute(audible);
  }
  if (audible !== state.audible || cue !== state.cue) {
    state = { audible, cue };
    listeners.forEach((listener) => listener());
  }
}

function unmute(clip: HTMLVideoElement) {
  clip.muted = false;
  clip.volume = 1;
  clip.play().catch((error: unknown) => {
    if (!(error instanceof DOMException) || error.name !== "NotAllowedError") return;
    // The browser refused sound after all — keep the clip playing silently
    refused.add(clip);
    clip.muted = true;
    clip.play().catch(() => {});
    if (state.audible === clip) update();
  });
}

/**
 * Browsers only allow sound once the visitor has clicked, tapped or pressed a
 * key somewhere on the page — hovering and scrolling don't count. Unmuting any
 * earlier makes Chrome and Safari pause the clip outright, so check first.
 */
function canPlaySound(): boolean {
  return navigator.userActivation?.hasBeenActive ?? gestureSeen;
}

/**
 * The clip crossing the middle of the screen. If a row holds two, the more
 * central one — and when they're equally central (a clip in each outer column),
 * the one that comes first on the page.
 */
function centreClip(): HTMLVideoElement | null {
  const middleY = window.innerHeight / 2;
  const middleX = window.innerWidth / 2;
  let best: HTMLVideoElement | null = null;
  let bestDistance = Infinity;
  for (const clip of Array.from(clips)) {
    const rect = clip.getBoundingClientRect();
    if (rect.top > middleY || rect.bottom < middleY || !inView(clip)) continue;
    const distance = Math.abs(rect.left + rect.width / 2 - middleX);
    if (distance < bestDistance - 8) {
      best = clip;
      bestDistance = distance;
    }
  }
  return best;
}

function inView(clip: HTMLVideoElement): boolean {
  const rect = clip.getBoundingClientRect();
  return (
    rect.width > 0 &&
    rect.bottom > 0 &&
    rect.top < window.innerHeight &&
    rect.right > 0 &&
    rect.left < window.innerWidth
  );
}

let frame = 0;
function scheduleUpdate() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    update();
  });
}

let listening = false;
function listenToPage() {
  if (listening) return;
  listening = true;

  const onGesture = () => {
    gestureSeen = true;
    refused = new WeakSet();
    // iOS Safari lets a clip play sound only once a gesture has started that
    // clip's playback, and the clip that ends up audible may scroll to the
    // middle long after this tap. So let this gesture unlock every clip now.
    // They're all playing muted already, so play() changes nothing else.
    if (navigator.userActivation?.isActive ?? true) {
      clips.forEach((clip) => clip.play().catch(() => {}));
    }
    scheduleUpdate();
  };
  for (const type of ["pointerup", "touchend", "click", "keydown"]) {
    window.addEventListener(type, onGesture, { capture: true, passive: true });
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  // A background tab shouldn't keep talking
  document.addEventListener("visibilitychange", scheduleUpdate);
  // Clicking into an embedded player (the YouTube episode sits beside the
  // featured clip) moves focus into its iframe — silence the clips so the two
  // don't play over each other. Tapping a clip turns sound back on.
  window.addEventListener("blur", () => {
    setTimeout(() => {
      if (document.activeElement?.tagName !== "IFRAME") return;
      soundOn = false;
      pinned = null;
      update();
    });
  });
}
