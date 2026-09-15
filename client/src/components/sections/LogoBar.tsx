/**
 * LogoBar — Urmila Menon
 * "Trusted By & Featured In" logos from corporate and school profiles
 * Full colour logos always visible, larger sizes
 *
 * Two things here are deliberate:
 *
 * 1. The rows are declared explicitly rather than left to flex-wrap. With one
 *    wrapping row the 6-over-3 split moved with the viewport (and with any
 *    logo's width), so the composition only held at one window size.
 *
 * 2. Encompass HK is aligned under Women of Hong Kong at runtime. Both rows are
 *    centred, and the logos have very different widths, so the two never line up
 *    by construction — where Encompass lands depends on how wide its neighbours
 *    happen to be. Rather than hard-code a nudge that silently breaks the next
 *    time a logo is added or resized, the offset is measured and applied. It
 *    switches itself off when the top row wraps, since "below Women of Hong
 *    Kong" stops meaning anything once she isn't on a single line.
 */

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";

type Logo = { name: string; src: string; height: number };

const TOP_ROW: Logo[] = [
  {
    name: "Multicultural Inclusion Network",
    src: "/media/logo-multicultural-inclusion-network_6080c496.jpg",
    height: 84,
  },
  {
    name: "Hong Kong Academy",
    src: "/media/logo-hk-academy_6ce76ebd.png",
    height: 92,
  },
  {
    name: "Women of Hong Kong",
    src: "/media/logo-women-of-hk_4d035b83.png",
    height: 92,
  },
  {
    name: "Stamford American School Hong Kong",
    src: "/media/logo-stamford-hk-full_e199ae22.png",
    height: 84,
  },
  {
    name: "South China Morning Post",
    src: "/media/logo-scmp_638446ca.png",
    height: 92,
  },
  {
    name: "CUHK",
    src: "/media/logo-cuhk_dafdc6a6.png",
    height: 92,
  },
];

const BOTTOM_ROW: Logo[] = [
  // EGN runs shorter than the rest because it's a wide wordmark — at 84px it
  // out-weighed the whole row.
  { name: "EGN", src: "/media/logo-egn_eb2a0b16.png", height: 64 },
  { name: "Encompass HK", src: "/media/logo-encompass-hk_15811d1c.png", height: 84 },
  { name: "RTHK", src: "/media/logo-rthk_12f18f03.jpg", height: 92 },
];

/** Logo the bottom row is aligned to, and the one that does the aligning. */
const ANCHOR = "Women of Hong Kong";
const FOLLOWER = "Encompass HK";

const centreX = (el: Element) => {
  const rect = el.getBoundingClientRect();
  return rect.left + rect.width / 2;
};

const centreY = (el: Element) => {
  const rect = el.getBoundingClientRect();
  return rect.top + rect.height / 2;
};

export default function LogoBar() {
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  const alignRows = useCallback(() => {
    const topRow = topRowRef.current;
    const bottomRow = bottomRowRef.current;
    if (!topRow || !bottomRow) return;

    // Always measure from the unshifted position, or each pass compounds.
    bottomRow.style.transform = "";

    const anchor = topRow.querySelector(`img[alt="${ANCHOR}"]`);
    const follower = bottomRow.querySelector(`img[alt="${FOLLOWER}"]`);
    if (!anchor || !follower) return;

    // Images that haven't loaded yet measure as 0 wide — wait for the load event.
    const topLogos = Array.from(topRow.querySelectorAll("img"));
    if (topLogos.some((img) => img.getBoundingClientRect().width === 0)) return;

    // Items are centre-aligned, so on one line every logo shares a centre Y.
    const firstY = centreY(topLogos[0]);
    const wrapped = topLogos.some((img) => Math.abs(centreY(img) - firstY) > 1);
    if (wrapped) return;

    const shift = centreX(anchor) - centreX(follower);

    // Never shift a logo out past the content column. The row's own box spans
    // the full container, so measure the slack around the logos themselves.
    const box = bottomRow.getBoundingClientRect();
    const bottomLogos = Array.from(bottomRow.querySelectorAll("img"));
    const slack = Math.min(
      Math.min(...bottomLogos.map((img) => img.getBoundingClientRect().left)) - box.left,
      box.right - Math.max(...bottomLogos.map((img) => img.getBoundingClientRect().right))
    );
    if (Math.abs(shift) > slack) return;

    bottomRow.style.transform = `translateX(${Math.round(shift)}px)`;
  }, []);

  useLayoutEffect(() => {
    alignRows();

    const bar = topRowRef.current?.parentElement;
    const observer = new ResizeObserver(alignRows);
    if (bar) observer.observe(bar);
    window.addEventListener("resize", alignRows);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", alignRows);
    };
  }, [alignRows]);

  // Web fonts and late-decoding images both change the measurement.
  useEffect(() => {
    document.fonts?.ready.then(alignRows).catch(() => {});
  }, [alignRows]);

  const renderLogo = (logo: Logo) => (
    <img
      key={logo.name}
      src={logo.src}
      alt={logo.name}
      onLoad={alignRows}
      style={{
        height: `${logo.height}px`,
        width: "auto",
        maxWidth: "280px",
        objectFit: "contain",
      }}
    />
  );

  return (
    <section
      className="py-12 border-y"
      style={{ backgroundColor: "#FFFFFF", borderColor: "#E5E5E5" }}
    >
      <div className="container">
        <div className="flex flex-col gap-6">
          {/* Label */}
          <div
            className="text-center"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.8rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#666666",
            }}
          >
            Trusted by &amp; featured in
          </div>
          {/* Logo images */}
          <div className="flex flex-col gap-y-8">
            <div
              ref={topRowRef}
              className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8"
            >
              {TOP_ROW.map(renderLogo)}
            </div>
            <div
              ref={bottomRowRef}
              className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8"
            >
              {BOTTOM_ROW.map(renderLogo)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
