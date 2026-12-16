# PORTFOLIO_COMPONENTS.md — Curated Aceternity UI Integration & Theme Harmonization

## 1. Core Theme & Anti-AI Slop Guardrails
- **Strict Light/Mint Palette:** Adapt ALL imported Aceternity UI components from dark mode to our light editorial palette:
  - Canvas Background: `#E3FDFD`
  - Elevated Surface / Cards: `#FFFFFF` and `#CBF1F5`
  - Subtle Borders / Grid Lines: `#A6E3E9`
  - Primary Accent / Active Hover: `#71C9CE`
  - Primary Text: `#0F172A` / `#134E4A` (Muted Text: `#334155`)
- **Typography Pairing:**
  - Headings: `Instrument Serif` (tight tracking `-0.02em`)
  - Body: `Plus Jakarta Sans`
  - Labels / Metadata / Code Tags: `IBM Plex Mono`
  - *Constraint:* Zero dark/black backgrounds, zero generic purple/blue neon glows, zero default AI fonts (`Inter`, `Space Grotesk`).

## 2. Strategic Component Mapping (Harmonized Layout)
Integrate the following Aceternity UI components (`ui.aceternity.com`) by assigning each a distinct functional role so animations complement rather than clash with each other:

1. **Navigation — `Simple Navbar with Hover Effects`**
   - Source: `blocks/navbars/simple-navbar-with-hover-effects`
   - Adaptation: Sticky glassmorphism bar (`bg-[#E3FDFD]/80 backdrop-blur-md border-b border-[#A6E3E9]/60`). Use a smooth sliding hover pill in `#CBF1F5` with `#134E4A` text, plus a crisp `Download CV` button (`/cv.pdf`) styled in `#71C9CE`.

2. **Hero Section — `Hero Section with Mousemove` + `Background Ripple Effect` + `Text Generate Effect`**
   - Sources: `blocks/hero-sections/hero-section-with-mousemove`, `components/background-ripple-effect`, `components/text-generate-effect`, and inspiration from `blocks/hero-sections/hero-with-generated-prompt`
   - Adaptation:
     - **Layer 1 (Subtle Ambient Base):** `Background Ripple Effect` rendered with low-opacity mint grid borders (`border-[#A6E3E9]/35`) and soft `#CBF1F5` ripple highlights on click/hover so it never distracts from readability.
     - **Layer 2 (Editorial Typography):** Use `Text Generate Effect` for the main `Instrument Serif` headline and role introduction sourced from the CV PDF in `public/`.
     - **Layer 3 (Interactive Depth):** Apply subtle `Mousemove` parallax physics to the asymmetrical profile frame (`public/profile.jpg`) and floating role/skill badges (`Software Dev`, `Data Analyst`, `UI/UX`, `Best Bureau Head`).
     - **Interactive Prompt/Role Switcher (from `hero-with-generated-prompt`):** Repurpose the prompt-pill interaction into an interactive **"Explore My Focus"** pill bar (e.g., `[Web & Backend]`, `[Data Analytics]`, `[UI/UX & Creative]`) that dynamically highlights matching skills/summary points cleanly without clutter.

3. **Editorial Statement Section — `Text Reveal Card`**
   - Source: `components/text-reveal-card`
   - Adaptation: Place between Hero and Experience as a tactile interactive divider. Restyle the card container from dark black to a crisp `#FFFFFF` / `#CBF1F5` surface with `#A6E3E9` border. Reveal an editorial statement on cursor hover (e.g., base text: *"Computer Science & Visual Storytelling"* → revealed text: *"Turning Raw Data & Code into Intuitive Experiences"*).

4. **Interactive Design Showcase — `Draggable Card`**
   - Source: `components/draggable-card`
   - Adaptation: Integrate into the **Design Gallery** section (connected to `public/designs/` and `src/data/designs.js`). Present featured graphic & UI/UX designs as tactile, draggable artboard/polaroid cards scattered organically on a bounded mint canvas (`#CBF1F5`/50 with subtle dot-grid), complete with a `"Reset Layout"` button and click-to-zoom lightbox modal so users can both play with the cards and inspect designs clearly.

## 3. Performance & UX Polish Rules
- Ensure `framer-motion` animations use smooth spring physics (`stiffness: 120, damping: 20`) and respect `prefers-reduced-motion`.
- Maintain clear visual breathing room (`py-20` / `py-28` section spacing) so the editorial typography stands out cleanly around the interactive components.