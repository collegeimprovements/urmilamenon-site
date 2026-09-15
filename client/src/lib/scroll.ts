/**
 * In-page scrolling helpers.
 *
 * Every "jump to a section" link on the site routes through here for one
 * reason: a smooth scroll is motion the user never asked for, and for anyone
 * with a vestibular disorder a page-length glide is genuinely unpleasant. The
 * preference is read per call rather than cached, so toggling it in the OS
 * takes effect without a reload.
 *
 * The CSS side of this lives in index.css (`scroll-behavior` and `.reveal`);
 * these helpers cover the JS calls, which CSS can't reach.
 */

/** `matchMedia` is guarded for SSR and very old browsers — assume motion is fine. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

const behavior = (): ScrollBehavior => (prefersReducedMotion() ? "auto" : "smooth");

/** Scroll to a section by CSS selector (e.g. "#contact"). No-op if it isn't on the page. */
export function scrollToSection(selector: string): void {
  document.querySelector(selector)?.scrollIntoView({ behavior: behavior() });
}

/** Scroll the window back to the top — the wordmark and "back to top" affordances. */
export function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: behavior() });
}

/** Horizontal scroll within a container, for the testimonial carousel. */
export function scrollElementTo(el: Element, options: ScrollToOptions): void {
  el.scrollTo({ ...options, behavior: behavior() });
}
