/**
 * ContactSection — Urmila Menon
 * Real email: urmilamenon.author@gmail.com
 * Real LinkedIn: linkedin.com/in/urmilamenon
 * Updated enquiry types to match Urmila's actual programs
 */

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { toast } from "sonner";

const enquiryTypes = [
  { value: "keynote", label: "Keynote Speaking" },
  { value: "private", label: "Color-Coded Conversations — Private Experience" },
  { value: "workshop", label: "Workshop or Masterclass" },
  { value: "schools", label: "Schools & Universities" },
  { value: "panel", label: "Conversation or Panel" },
  { value: "author", label: "Book or Author Talk" },
  { value: "other", label: "Other" },
];

export default function ContactSection({ initialType = "" }: { initialType?: string }) {
  const headingRef = useScrollReveal(0.2) as React.RefObject<HTMLDivElement>;
  const formRef = useScrollReveal(0.1) as React.RefObject<HTMLDivElement>;
  const sideRef = useScrollReveal(0.15) as React.RefObject<HTMLDivElement>;

  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    type: initialType,
    eventDate: "",
    message: "",
    company_website: "", // honeypot — real users never fill this
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const typeLabel = enquiryTypes.find((t) => t.value === form.type)?.label || form.type;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, typeLabel }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data && data.error) || `Request failed (${res.status})`);
      }
      (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", {
        engagement_type: form.type, page_path: window.location.pathname
      });
      toast.success("Thank you — your enquiry has been sent. Urmila will be in touch within 48 hours.");
      setForm({ name: "", organisation: "", email: "", type: initialType, eventDate: "", message: "", company_website: "" });
    } catch (err) {
      toast.error(
        "Sorry, something went wrong sending your enquiry. Please email hello@urmilamenon.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid #E5E5E5",
    color: "#2D2D2D",
    fontSize: "1.0625rem",
    padding: "0.75rem 0",
    width: "100%",
    outline: "none",
    transition: "border-color 200ms",
    borderRadius: 0,
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.75rem",
    fontWeight: 600,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#CC0000",
    display: "block",
    marginBottom: "0.375rem",
  };

  const focusRed = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    (e.target as HTMLElement).style.borderBottomColor = "#CC0000";
  };
  const blurGray = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    (e.target as HTMLElement).style.borderBottomColor = "#E5E5E5";
  };

  return (
    <section
      id="contact"
      className="py-14 md:py-20"
      style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid #E5E5E5" }}
    >
      <div className="container">
        {/* Section header */}
        <div ref={headingRef as any} className="mb-14 md:mb-16">
          <div className="section-label mb-5">Contact</div>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 600,
              fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
              color: "#2D2D2D",
              lineHeight: 1.1,
              marginBottom: "1rem",
            }}
          >
            Check Urmila’s availability
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              color: "#555555",
              lineHeight: 1.75,
              maxWidth: "560px",
            }}
          >
            Share your preferred dates, city and audience. Urmila will reply within 48 hours to discuss availability, format and fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Form */}
          <div ref={formRef as any} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* Honeypot — hidden from users, catches bots. Do not remove. */}
              <input
                type="text"
                name="company_website"
                value={form.company_website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label style={labelStyle}>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    style={inputStyle}
                    onFocus={focusRed}
                    onBlur={blurGray}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Organisation</label>
                  <input
                    type="text"
                    name="organisation"
                    value={form.organisation}
                    onChange={handleChange}
                    placeholder="Company or school name"
                    style={inputStyle}
                    onFocus={focusRed}
                    onBlur={blurGray}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={focusRed}
                    onBlur={blurGray}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Event Date (approx.)</label>
                  <input
                    type="text"
                    name="eventDate"
                    value={form.eventDate}
                    onChange={handleChange}
                    placeholder="Month / Year"
                    style={inputStyle}
                    onFocus={focusRed}
                    onBlur={blurGray}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Type of Engagement *</label>
                <select
                  name="type"
                  required
                  value={form.type}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23CC0000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 0 center",
                    paddingRight: "1.5rem",
                    cursor: "pointer",
                  }}
                  onFocus={focusRed}
                  onBlur={blurGray}
                >
                  <option value="" disabled>Select type...</option>
                  {enquiryTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Tell Urmila About Your Event</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="City, guest count, event goals and indicative budget (if known)"
                  rows={4}
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={focusRed}
                  onBlur={blurGray}
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-red disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ minWidth: "160px" }}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Enquiry"
                  )}
                </button>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    color: "#666666",
                  }}
                >
                  Response within 48 hours
                </p>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div ref={sideRef as any} className="lg:col-span-5 flex flex-col gap-10">
            <div className="hidden lg:block h-px w-full" style={{ backgroundColor: "#E5E5E5" }} />

            <div>
              <div className="section-label mb-4">Direct Contact</div>
              <div className="flex flex-col gap-4">
                <div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#666666",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Email
                  </div>
                  <a
                    href="mailto:hello@urmilamenon.com"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "1.0625rem",
                      color: "#2D2D2D",
                      textDecoration: "none",
                      transition: "color 180ms",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#CC0000")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#2D2D2D")}
                  >
                    hello@urmilamenon.com
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t pt-8" style={{ borderColor: "#E5E5E5" }}>
              <div className="section-label mb-4">Connect</div>
              <div className="flex gap-3">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/urmila-menon?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  style={{ width: "2.5rem", height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #0A66C2", borderRadius: "4px", color: "#0A66C2", backgroundColor: "rgba(10,102,194,0.08)", transition: "color 180ms, background-color 180ms" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#0A66C2"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#0A66C2"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(10,102,194,0.08)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/urmimenon?igsh=d2lscm43YnB2aG4z&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  style={{ width: "2.5rem", height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #E1306C", borderRadius: "4px", color: "#E1306C", backgroundColor: "rgba(225,48,108,0.08)", transition: "color 180ms, background-color 180ms" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#E1306C"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#E1306C"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(225,48,108,0.08)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                {/* Substack */}
                <a
                  href="https://substack.com/@urmilamenon?r=2hxtwc&utm_campaign=profile&utm_medium=profile-page"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Substack"
                  title="Substack"
                  style={{ width: "2.5rem", height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #FF6719", borderRadius: "4px", color: "#FF6719", backgroundColor: "rgba(255,103,25,0.08)", transition: "color 180ms, background-color 180ms" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#FF6719"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FF6719"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(255,103,25,0.08)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/></svg>
                </a>
              </div>
            </div>

            <div className="border-t pt-8" style={{ borderColor: "#E5E5E5" }}>
              <div className="section-label mb-4">Available for</div>
              <div className="flex flex-col gap-2">
                {[
                  "Keynotes",
                  "Leadership Forums",
                  "Executive Networks",
                  "Employee Engagement",
                  "Conferences",
                  "Panels",
                  "Literacy Week",
                  "Assembly Talks",
                  "Student Workshops",
                  "Private client experiences",
                  "Author talks and festivals",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "1rem",
                      color: "#555555",
                    }}
                  >
                    <span style={{ color: "#CC0000", fontWeight: 700 }}>—</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
