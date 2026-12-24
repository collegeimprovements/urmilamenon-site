/**
 * LogoBar — Urmila Menon
 * "Trusted By & Featured In" logos from corporate and school profiles
 * Full colour logos always visible, larger sizes
 *
 * The rows are declared explicitly rather than left to flex-wrap. With one
 * wrapping row the split moved with the viewport (and with any logo's width),
 * so the composition only held at one window size. The top row leads with the
 * names Urmila asked to feature first.
 */

type Logo = { name: string; src: string; height: number };

const TOP_ROW: Logo[] = [
  // EGN runs shorter than the rest because it's a wide wordmark — at 84px it
  // out-weighed the whole row. The whole top row runs a little smaller than
  // the bottom so all six fit on one line on a laptop.
  { name: "EGN", src: "/media/logo-egn_eb2a0b16.png", height: 56 },
  // TEDx and Bazaar are solid wordmarks with no padding, so they sit shorter
  // to match the optical weight of the padded logos around them.
  { name: "TEDx", src: "/media/logo-tedx_7667f441.png", height: 50 },
  {
    name: "Harper's Bazaar",
    src: "/media/logo-bazaar_c7cf4a47.png",
    height: 54,
  },
  {
    name: "Encompass HK",
    src: "/media/logo-encompass-hk_15811d1c.png",
    height: 74,
  },
  {
    name: "South China Morning Post",
    src: "/media/logo-scmp_638446ca.png",
    height: 80,
  },
  { name: "CUHK", src: "/media/logo-cuhk_9a7e3202.png", height: 80 },
];

const BOTTOM_ROW: Logo[] = [
  // A tight wordmark with no padding, so it runs shorter than its neighbours.
  { name: "Vodafone", src: "/media/logo-vodafone_66b2fb32.png", height: 54 },
  {
    name: "Hong Kong Academy",
    src: "/media/logo-hk-academy_6ce76ebd.png",
    height: 92,
  },
  {
    name: "Stamford American School Hong Kong",
    src: "/media/logo-stamford-hk-full_e199ae22.png",
    // 80px keeps this wide logo inside the 280px max width, so it isn't shrunk.
    height: 80,
  },
  { name: "RTHK", src: "/media/logo-rthk_12f18f03.jpg", height: 92 },
];

export default function LogoBar() {
  const renderLogo = (logo: Logo) => (
    <img
      key={logo.name}
      src={logo.src}
      alt={logo.name}
      style={{
        height: `min(13vw, ${logo.height}px)`,
        width: "auto",
        maxWidth: "min(26vw, 166px)",
        objectFit: "contain",
      }}
    />
  );

  return (
    <section
      className="py-5 md:py-7 border-y"
      style={{ backgroundColor: "#FFFFFF", borderColor: "#E5E5E5" }}
    >
      <div className="container">
        <div className="flex flex-col gap-3">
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
            Selected stages, collaborations &amp; media
          </div>
          {/* Logo images */}
          <div className="flex flex-col gap-y-8">
            <div className="flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6 gap-y-1">
              {TOP_ROW.filter(logo => logo.name !== "CUHK").map(renderLogo)}
              {BOTTOM_ROW.filter(logo => logo.name === "RTHK").map(renderLogo)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
