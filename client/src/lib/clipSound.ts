/**
 * Sound for the site's video clips.
 *
 * Every clip autoplays muted — browsers refuse anything else. A visitor hears a
 * clip by hovering it with a mouse or tapping it on a touchscreen, and this
 * module is the one place that decides which clip that is. Only one clip is
 * ever audible: turning one on silences the last, and a clip scrolled fully out
 * of view goes quiet so sound never trails the visitor down the page.
 *
 * The UI half is components/ClipSound.tsx.
 */

let audibleClip: HTMLVideoElement | null = null;
const listeners = new Set<() => void>();

/** Mutes the audible clip once it has scrolled completely off-screen. Created lazily. */
let offscreenObserver: IntersectionObserver | null = null;

export function subscribeToClipSound(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getAudibleClip(): HTMLVideoElement | null {
  return audibleClip;
}

/**
 * Browsers only allow sound once the visitor has clicked, tapped or pressed a
 * key somewhere on the page — hovering and scrolling don't count. Unmuting any
 * earlier makes Chrome and Safari pause the clip outright, so check first.
 * Where the User Activation API is missing, try anyway: setAudibleClip recovers.
 */
export function canPlayClipSound(): boolean {
  return navigator.userActivation?.hasBeenActive ?? true;
}

/** Make `video` the one audible clip, or pass null to silence whichever clip is. */
export function setAudibleClip(video: HTMLVideoElement | null): void {
  if (video === audibleClip) return;

  if (audibleClip) audibleClip.muted = true;
  audibleClip = video;
  watchOffscreen(video);

  if (video) {
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {
      // The browser refused sound after all — keep the clip playing silently
      video.muted = true;
      video.play().catch(() => {});
      if (audibleClip === video) {
        audibleClip = null;
        watchOffscreen(null);
        notify();
      }
    });
  }

  notify();
}

function notify() {
  listeners.forEach((listener) => listener());
}

function watchOffscreen(video: HTMLVideoElement | null) {
  if (typeof IntersectionObserver === "undefined") return;
  offscreenObserver ??= new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting && entry.target === audibleClip) setAudibleClip(null);
    });
  });
  offscreenObserver.disconnect();
  if (video) offscreenObserver.observe(video);
}
