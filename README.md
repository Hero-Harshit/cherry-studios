# Cherry Studios

A creative digital studio showcase crafted for **Cherry Studios**, designed around an atmospheric cherry blossom aesthetic with custom handcrafted typography, sculpted 3D carousels, cinema motion walls, and smooth single-page animation gating.

---

## At a Glance

- **5 Interactive Pages**: Full-viewport sections covering Studio Hero, 3D Models & Animation, Video Production & Editing, Website Design & Development, and Founders.
- **10 Classical Sculpture Models**: Custom background-removed marble and bronze statues (`David Marble`, `Apollo Statue`, `Helios Marble`, `Bronze Youth`, `Heracles Marble`, `Titan Marble`, `Hermes Marble`, `Aphrodite Marble`, `Kallipygos Marble`, and `Muse Ivory`), paired with 10 lightweight low-resolution thumbnails for the orbiting showcase cards.
- **65 Custom Visual Assets**: Including 17 individual organic branch and blossom alphabet WebP cutouts, 1 packed canopy sprite atlas (64 blossom clusters), 21 production strip frames, 10 full-resolution statue cutouts, 10 card thumbnails, 3 founder portraits, and 3 hero tree and background layers.
- **Collapsible Golden Top Bar**: Minimalist golden `Cherry Studios` navigation pill on the top-left (expanding horizontally to jump across all 5 pages) and a matching golden `Connect` pill on the top-right linking to GitHub and LinkedIn.

---

## The 5 Pages

### 1. Hero (`We Make Ideas Bloom`)
- **Full-Screen Pixel Curtain Reveal**: Smooth mosaic curtain transition that covers the entire viewport (including the navbar and edges) before revealing the studio stage.
- **Custom Branch & Blossom Typography**: `WE MAKE IDEAS` rendered from 17 individual wood-bark letter cutouts and `BLOOM.` crafted from cherry blossom textures, paired with floating blossoms and subtle ambient sway.
- **Realistic Growing Sakura Tree**: Bottom-up branch growth synced with 64 canopy blossom clusters packed into a single padded WebP sprite atlas, pulsing champagne-gold halo rings behind the canopy, subtle breeze motion, and an interactive wind-gust petal burst on hover or click.
- **Tactile Velvet Spotlight**: Faint rose-gold radial glow tracking pointer movement across the hero card.

### 2. 3D Models & Animation
- **3D Curved Card Orbit (`Three.js`)**: Six translucent rose-plum glass cards curving smoothly outward around the central sculpture, displaying low-resolution previews of the other statues with their names and model numbers (`MODEL 001` to `MODEL 010`).
- **2.5D Sculpture Parallax**: Smooth pointer-reactive depth tilt on the active center sculpture (`Helios Marble` by default) with back-to-front painter sorting so cards pass cleanly behind and in front of the statue.
- **2x5 Model Gallery Modal**: Clicking **Explore 3D** opens a 10-statue showcase grid (2 rows by 5 columns) where selecting any sculpture immediately updates the central stage, backed by idle sequential image preloading.

### 3. Video Production & Editing
- **Deep Concave 3D Cinema Wall**: Three staggered rows of 21 production frames gliding left-to-right across an inward-curved cylindrical arc.
- **Cinema Timeline Capsule**: Interactive bottom playhead bar synced with **Watch Our Work**.
- **21-Frame Production Gallery Modal**: Scroll-locked gallery modal displaying all 21 curated editing, color-grading, and studio stills with an expandable lightbox preview.

### 4. Website Design & Development
- **Cherry-Plum Layered Showcase**: Dark cherry-plum velvet card accented with thin champagne-gold borders, glowing orbital rings, and an angled 3D browser and code-editor stack.
- **Unified Silver Pill Reveals**: Matching letter-by-letter reveal, revolving silver borders, and frosted glass fills for `UI / UX`, `FRONTEND`, and `BACKEND`, plus a dedicated process modal.

### 5. Founders
- **Leadership Showcase**: Features the studio founders in framed editorial portraits aligned with the overall dark cherry-plum and rose-gold design language.

---

## Performance & Motion Craft

- **Single Active-Page Gating**: Only the currently opened page runs its CSS keyframes, `requestAnimationFrame` loops, and WebGL rendering. Off-screen pages pause animations and release GPU compositing layers automatically, and pause completely when the browser tab is hidden.
- **Scroll-Locked Modals**: Opening any gallery or process modal locks background scrolling (wheel, touch, and keyboard) while keeping inner scrolling smooth with custom Cherry Studios dark-plum and rose-gold scrollbars.
- **Idle Asset Preloading**: Full-resolution statue cutouts preload sequentially via `requestIdleCallback` after the intro curtain completes for instant model switching.
- **Accessibility & Reduced Motion**: Honors `prefers-reduced-motion` across all animations, WebGL loops, and interactive controls.

---

## Tech Stack

- **Framework**: Next.js 16 (`App Router` & Turbopack) + React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + custom CSS keyframe choreography
- **3D & Motion**: Three.js, `@fiddle-digital/string-tune`, `sakura-rain`, `lucide-react`
