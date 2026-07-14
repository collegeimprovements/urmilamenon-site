/**
 * LogoBar — Urmila Menon
 * "Trusted By & Featured In" logos from corporate and school profiles
 * Full colour logos always visible, larger sizes
 */
const logos = [
  {
    name: "Multicultural Inclusion Network",
    src: "/media/logo-multicultural-inclusion-network_6080c496.jpg",
    height: 56,
  },
  {
    name: "Hong Kong Academy",
    src: "/media/logo-hk-academy_6ce76ebd.png",
    height: 62,
  },
  {
    name: "Women of Hong Kong",
    src: "/media/logo-women-of-hk_4d035b83.png",
    height: 62,
  },
  {
    name: "Stamford American School Hong Kong",
    src: "/media/logo-stamford-hk-full_e199ae22.png",
    height: 56,
  },
  {
    name: "South China Morning Post",
    src: "/media/logo-scmp_638446ca.png",
    height: 62,
  },
  {
    name: "CUHK",
    src: "/media/logo-cuhk_dafdc6a6.png",
    height: 62,
  },
  {
    name: "RTHK",
    src: "/media/logo-rthk_12f18f03.jpg",
    height: 62,
  },
  {
    name: "Encompass HK",
    src: "/media/logo-encompass-hk_15811d1c.png",
    height: 56,
  },
];

export default function LogoBar() {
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
              color: "#AAAAAA",
            }}
          >
            Trusted by &amp; featured in
          </div>
          {/* Logo images */}
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            {logos.map((logo) => (
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                style={{
                  height: `${logo.height}px`,
                  width: "auto",
                  maxWidth: "200px",
                  objectFit: "contain",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
