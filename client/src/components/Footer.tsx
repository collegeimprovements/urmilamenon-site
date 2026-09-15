/**
 * Footer — White & Christmas Red
 * Dark charcoal footer with white text and red accents
 * Name as brand, navigation, contact, social, copyright
 */

import { useLocation } from "wouter";
import { COMMUNITY_PATH } from "@/lib/community";

const footerLinks = [
  { href: "#book", label: "Color Coded" },
  { href: COMMUNITY_PATH, label: "Community" },
  { href: "#speaking", label: "Speaking" },
  { href: "#programs", label: "Programs" },
  { href: "#media", label: "Media" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/** "#book" → "/#book", so the href works from any page even before JS runs. */
const toHref = (href: string) => (href.startsWith("#") ? `/${href}` : href);

export default function Footer() {
  const [location, navigate] = useLocation();

  // Same two link kinds as the header: home-page anchors and standalone routes.
  const handleNavClick = (href: string) => {
    if (!href.startsWith("#")) {
      if (location !== href) navigate(href);
      return;
    }
    if (location !== "/") {
      navigate(`/${href}`);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ backgroundColor: "#111111" }}>
      {/* Main footer */}
      <div className="container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: "1.25rem",
                color: "#FFFFFF",
                marginBottom: "0.375rem",
                letterSpacing: "0.01em",
              }}
            >
              Urmila Menon
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "0.5625rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#CC0000",
                marginBottom: "1.25rem",
              }}
            >
              TEDx Speaker · Author · Educator · Artist
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8125rem",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.75,
                maxWidth: "240px",
              }}
            >
              Helping organisations build trust, strengthen collaboration and communicate more effectively.
            </p>
            <div className="flex gap-3 mt-6">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/urmila-menon?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ width: "2.25rem", height: "2.25rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #0A66C2", borderRadius: "4px", color: "#0A66C2", backgroundColor: "rgba(10,102,194,0.10)", transition: "color 180ms, border-color 180ms, background-color 180ms" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#0A66C2"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#0A66C2"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(10,102,194,0.10)"; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/urmimenon?igsh=d2lscm43YnB2aG4z&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{ width: "2.25rem", height: "2.25rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #E1306C", borderRadius: "4px", color: "#E1306C", backgroundColor: "rgba(225,48,108,0.10)", transition: "color 180ms, border-color 180ms, background-color 180ms" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#E1306C"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#E1306C"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(225,48,108,0.10)"; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              {/* Substack */}
              <a
                href="https://substack.com/@urmilamenon?r=2hxtwc&utm_campaign=profile&utm_medium=profile-page"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Substack"
                style={{ width: "2.25rem", height: "2.25rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #FF6719", borderRadius: "4px", color: "#FF6719", backgroundColor: "rgba(255,103,25,0.10)", transition: "color 180ms, border-color 180ms, background-color 180ms" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#FF6719"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FF6719"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(255,103,25,0.10)"; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/></svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.625rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#CC0000",
                marginBottom: "1.25rem",
              }}
            >
              Navigate
            </div>
            <ul className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={toHref(link.href)}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.875rem",
                      color: "rgba(255,255,255,0.5)",
                      textDecoration: "none",
                      transition: "color 180ms",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.625rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#CC0000",
                marginBottom: "1.25rem",
              }}
            >
              Get in Touch
            </div>
            <div className="flex flex-col gap-3 mb-6">
              {[
{ label: "Email", email: "hello@urmilamenon.com" },
              ].map((c) => (
                <div key={c.label}>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.5625rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.25)",
                      marginBottom: "2px",
                    }}
                  >
                    {c.label}
                  </div>
                  <a
                    href={`mailto:${c.email}`}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.8125rem",
                      color: "rgba(255,255,255,0.55)",
                      transition: "color 180ms",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.55)")}
                  >
                    {c.email}
                  </a>
                </div>
              ))}
            </div>

            {/* Newsletter mini */}
            <div
              className="border-t pt-6"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.625rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#CC0000",
                  marginBottom: "0.75rem",
                }}
              >
                Connect on LinkedIn
              </div>
              <form
                className="flex"
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = e.currentTarget.querySelector("input") as HTMLInputElement;
                  if (input.value) {
                    input.value = "";
                    import("sonner").then(({ toast }) =>
                      toast.success("You're subscribed to Connect on LinkedIn!")
                    );
                  }
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.8125rem",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRight: "none",
                    color: "#FFFFFF",
                    padding: "0.5rem 0.875rem",
                    flex: 1,
                    outline: "none",
                    borderRadius: 0,
                    minWidth: 0,
                  }}
                />
                <button
                  type="submit"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.625rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    backgroundColor: "#CC0000",
                    color: "#FFFFFF",
                    border: "none",
                    padding: "0.5rem 1rem",
                    flexShrink: 0,
                    cursor: "pointer",
                    transition: "background-color 180ms",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#AA0000")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#CC0000")}
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.25)",
            }}
          >
            © {new Date().getFullYear()} Urmila Menon. All rights reserved.
          </p>
          {/* Real destinations only — these were href="#" placeholders that went nowhere. */}
          <div className="flex gap-5">
            {[
              { label: "Press Kit", href: "/media/UrmilaMenonCorporateSpeakerPage_255f7cd8.pdf", external: true },
              { label: "Join the Community", href: COMMUNITY_PATH, external: false },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : { onClick: (e: React.MouseEvent) => { e.preventDefault(); handleNavClick(item.href); } })}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.25)",
                  textDecoration: "none",
                  transition: "color 180ms",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.6)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.25)")}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
