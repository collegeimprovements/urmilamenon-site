# Alexandra Mercer — Speaker & Author Brand Website
## Design Brainstorm

### Three Stylistic Approaches

**Approach 1: Monochrome Editorial**
A stark black-and-white editorial aesthetic inspired by high-end print magazines. Probability: 0.07

**Approach 2: Warm Ivory & Ink**
A warm, literary aesthetic using ivory, deep charcoal, and a single burnished gold accent. Probability: 0.08

**Approach 3: Modern Architectural**
A bold, asymmetric layout with raw geometric structure, generous negative space, and a signature terracotta-rust accent on a near-white ground. Probability: 0.04

---

## ✅ Chosen Approach: Warm Ivory & Ink

### Design Movement
**New Traditionalism** — the gravitas of classic editorial print (think *The Atlantic*, *Monocle*) fused with contemporary digital minimalism. Authoritative yet approachable.

### Core Principles
1. **Type as Architecture** — typography is the primary visual element; headlines carry the weight of imagery
2. **Intentional Restraint** — every element earns its place; nothing decorative without purpose
3. **Warmth with Authority** — ivory warmth prevents coldness; deep ink grounds credibility
4. **Conversion Through Story** — sections flow as narrative chapters, each leading naturally to the next CTA

### Color Philosophy
- **Background:** Warm ivory `oklch(0.97 0.012 80)` — evokes aged paper, literary warmth
- **Foreground/Ink:** Deep charcoal `oklch(0.14 0.010 50)` — authoritative, not harsh black
- **Signature Accent:** Burnished gold `oklch(0.62 0.085 68)` — ownable, premium, editorial
- **Secondary Surface:** Warm off-white `oklch(0.94 0.010 75)` — subtle section differentiation
- **Muted Text:** Warm mid-gray `oklch(0.52 0.018 65)` — supporting copy without competing

### Layout Paradigm
**Asymmetric Editorial Grid** — inspired by magazine layouts. Sections use offset columns, large type anchored left with imagery offset right. The hero breaks the grid intentionally with an oversized display headline that bleeds off-screen. No centered hero layout.

### Signature Elements
1. **Thin horizontal rules** — hairline dividers in gold accent, used sparingly to separate chapters
2. **Large display numerals** — oversized section numbers (01, 02, 03) in muted tone as structural anchors
3. **Pullquote typesetting** — key testimonials and quotes set in large italic serif, full-width

### Interaction Philosophy
Deliberate, unhurried. Hover states reveal rather than transform. Scroll-triggered reveals feel like turning pages. No gratuitous animation — motion serves comprehension.

### Animation
- Entrance: `opacity: 0 → 1` + `translateY(24px → 0)` over 600ms `cubic-bezier(0.23, 1, 0.32, 1)`
- Stagger: 80ms between sibling elements
- Hover on CTAs: subtle `translateY(-2px)` + shadow deepening, 200ms ease-out
- Nav: fade-in on scroll past hero, 250ms
- No parallax — it conflicts with the editorial stillness

### Typography System
- **Display / Headlines:** `Cormorant Garamond` — elegant, high-contrast serif with literary authority. Used at 72–120px for hero, 40–56px for section heads.
- **Body / UI:** `DM Sans` — clean, geometric sans-serif with warmth. Used at 16–18px for body, 13–14px for labels/nav.
- **Accent / Pullquotes:** `Cormorant Garamond Italic` — for testimonials, chapter numbers, and emphasis
- **Hierarchy:** Display → Section Head → Subhead → Body → Caption / Label

### Brand Essence
*The voice that changes the room — for leaders ready to think differently.*
Personality: **Authoritative · Warm · Provocative**

### Brand Voice
Headlines sound like the opening line of a great essay — declarative, surprising, earned.
CTAs are invitations, not commands.
- Example headline: *"The ideas that built your career may be the ones holding it back."*
- Example CTA: *"Let's talk about your next event"* (not "Book Now")
Banned phrases: "Welcome to my website", "Get started today", "Passionate about", "Thought leader"

### Wordmark & Logo
A stylized ligature of **A** and **M** — the two letters forming a minimal geometric mark. Clean, scalable, memorable. The mark sits beside the name in small caps.

### Signature Brand Color
**Burnished Gold** `oklch(0.62 0.085 68)` — the color of ink on aged paper, of a well-worn book spine.

---

## Style Decisions
- Use `Cormorant Garamond` for all display text and `DM Sans` for UI/body
- Gold accent used only for: dividers, CTA underlines, active nav states, and the logo mark
- Section numbers (01–06) rendered in `Cormorant Garamond` at ~120px, opacity 0.06, as background anchors
- Hero layout: name left-anchored, headline spanning 8/12 columns, portrait image offset right with slight crop
- All CTAs use outlined style with gold underline animation on hover, never filled button for primary actions (except the booking CTA which uses filled gold)
- The site may use dark ink sections, but the dominant first impression must remain warm ivory editorial; black backgrounds function as chapter punctuation, not the primary brand surface.
- The AM ligature and small-caps Alexandra Mercer wordmark should appear as a recognizable author imprint, with burnished gold reserved for the mark/accent rather than general decoration.
- Imagery should feel like one editorial magazine profile: warm directional light, literary/professional settings, restrained contrast, and no generic conference-stock styling.
- Contact section uses underline-only form inputs (no box borders) for an editorial, invitation-like feel.
