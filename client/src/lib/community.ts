/**
 * Color Coded Community — single source of truth for the waitlist.
 *
 * The waitlist is a Google Form, so every response lives on Google's side. That
 * means the form URL can be swapped at any time without touching anything else,
 * and previously collected responses are unaffected.
 *
 * `/community` is printed on the launch graphics Urmila shares, so the route
 * itself is part of the contract — don't rename it.
 */

export const COMMUNITY_PATH = "/community";

/**
 * Canonical form URL. Deliberately opened in a new tab rather than iframed: the
 * form runs ~6,600px tall on desktop and ~7,600px on mobile, so an embed means
 * scrolling a very long form inside a small window (miserable on touch) plus
 * ~1MB of Google assets on every page load. Google Forms is already excellent
 * on mobile — send people to it.
 */
export const COMMUNITY_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe9aDwrTcHLocddqT3Y3Yj68p-9DnrMa7vJy1Lx8tP7s-oiuA/viewform";

export const COMMUNITY_POSTER_WEBP = "/media/color-coded-community_77bbbc61.webp";
export const COMMUNITY_POSTER_JPG = "/media/color-coded-community_77bbbc61.jpg";

export const COMMUNITY_MILESTONES = [
  { label: "Book published", value: "November 2025" },
  { label: "Bookazine launch", value: "January 2026" },
  { label: "Anniversary at The Hari", value: "11 November 2026" },
] as const;

/**
 * Report a waitlist click to GA. Optional-chained on purpose: gtag is absent
 * behind ad blockers and in local dev, and analytics must never break a CTA.
 */
export function trackWaitlistClick(placement: string): void {
  const { gtag } = window as unknown as {
    gtag?: (...args: unknown[]) => void;
  };
  gtag?.("event", "waitlist_click", { placement });
}
