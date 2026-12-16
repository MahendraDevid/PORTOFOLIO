# DESIGN_GALLERY_SPEC.md — Aceternity UI Design Gallery & Social Media Integration

## 1. Visual Theme & Typography Alignment
- **Strict Light/Mint Theme:** Adapt all Aceternity UI gallery components to match the portfolio's light editorial palette (never dark/black backgrounds):
  - Section / Canvas Tint: `#E3FDFD` & `#CBF1F5`/50
  - Card Surface: `#FFFFFF`
  - Border / Divider: `#A6E3E9`
  - Active Filter / Accent Highlight: `#71C9CE`
  - Primary Text: `#0F172A` / `#134E4A`
- **Typography:**
  - Section & Modal Titles: `Instrument Serif` (`-0.02em` tracking)
  - Descriptions & Body: `Plus Jakarta Sans`
  - Category Badges, Tags & External Links: `IBM Plex Mono`

## 2. Aceternity UI Gallery Architecture (`ui.aceternity.com/components`)
Combine two curated Aceternity UI components to balance tactile interactivity with clean, scannable categorization across all 24 assets in `public/designs/`:

1. **Top Showcase — `Draggable Card` (`components/draggable-card`)**
   - Render an interactive bounded workspace (`bg-[#CBF1F5]/40 border border-[#A6E3E9] rounded-2xl`) featuring 5–6 signature pieces (one representative highlight from each category) styled as tactile editorial artboard/polaroid cards.
   - Include a crisp `"Reset Layout"` control button in the top-right corner and support click-to-inspect lightbox preview.

2. **Full Categorized Archive — `Focus Cards` (`components/focus-cards`)**
   - Render all 24 works from `public/designs/` inside a responsive `Focus Cards` grid where hovering over one card subtly blurs/dims sibling cards (`blur-[2px] opacity-75`) while bringing the hovered card into sharp focus.
   - **Aspect-Ratio Preservation:** Ensure vertical social media posters and landscape UI screenshots display cleanly without awkward cropping (use proportional framing with `object-contain` or natural aspect containers on a clean `#FFFFFF` surface).
   - **Interactive Lightbox Modal:** Clicking any card opens a high-contrast editorial Lightbox Modal displaying the full-resolution image, artwork title, category/role badge, and direct external social link (when applicable).

## 3. Asset Mapping & Category Taxonomy (`src/data/designs.js`)
Automatically scan and map all 24 image files inside `public/designs/` (ignoring `.gitkeep`), extracting clean titles from the suffix after `-`, and organize them into the following filter tabs:

1. **`All`** — Displays all 24 works.
2. **`UI/UX - GasMancing`** — Maps files prefixed with `GasMancing Website - ...` (4 works: *Detail Tempat Pemancingan*, *Ensiklopedia*, *Homepage*, *Search*).
3. **`UI/UX - Clash Combo`** — Maps files prefixed with `UI - ClashCombo...` (4 works: *Clash