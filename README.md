# Cherry Studios

Welcome to the landing page for **Cherry Studios**, a creative digital studio built around a dark cherry-plum and rose-gold atmosphere. Every section pairs custom artwork with thoughtful motion so visitors can explore our work smoothly on both desktop and mobile screens.

---

## What Is Inside

- **5 Full-Viewport Pages**: Studio Hero, 3D Models & Animation, Video Production & Editing, Website Design & Development, and Founders.
- **10 Classical Sculpture Models**: Background-removed marble and bronze statues (`David Marble`, `Apollo Statue`, `Helios Marble`, `Bronze Youth`, `Heracles Marble`, `Titan Marble`, `Hermes Marble`, `Aphrodite Marble`, `Kallipygos Marble`, and `Muse Ivory`), paired with 10 lightweight low-resolution thumbnails for the orbiting showcase cards.
- **66 Custom Visual Assets**: 17 individual wood-bark and cherry blossom letter cutouts, 1 packed canopy sprite atlas holding 64 blossom clusters, 21 production strip frames, 10 full-resolution statue cutouts, 10 card thumbnails, 4 founder portraits, and 3 hero tree and background layers.
- **Minimal Golden Navigation**: A collapsible golden `Cherry Studios` pill sits on the top left to jump between all 5 pages, while a matching `Connect` pill on the top right links to GitHub and LinkedIn. On mobile devices, both open as compact vertical mini-modals tinted to match the studio palette, highlighting the active page with a thin pink border and closing automatically when you tap outside.

---

## A Closer Look at the 5 Pages

### 1. Hero (We Make Ideas Bloom)
- **Loading Screen & Pixel Curtain**: Before the site appears, a lightweight Cherry Studios loading screen preloads and decodes the core hero assets. Once ready, a full-screen mosaic pixel curtain dissolves smoothly across the viewport.
- **4-Act Cinematic Reveal**: Rather than triggering everything at once, the opening plays out in a calm, deliberate sequence: the pixel curtain opens first, the headline and tagline settle in next, the glowing rings and cherry tree grow into bloom, and finally the navigation pills and explore prompt arrive.
- **Custom Branch & Blossom Typography**: `WE MAKE IDEAS` is assembled from individual wood-bark letter cutouts, while `BLOOM.` is sculpted from cherry blossom textures.
- **Realistic Growing Cherry Tree**: A layered trunk grows upward in sync with 64 blossom clusters pulled from a single packed WebP sprite atlas, backed by pulsing champagne-gold halo rings and an interactive wind-gust petal burst on hover, click, or keyboard activation.
- **Pointer-Reactive Spotlight**: Moving your cursor across the hero card casts a soft rose-gold velvet glow and subtle parallax depth shift.

### 2. 3D Models & Animation
- **Curved 3D Card Orbit**: Six translucent rose-plum glass cards glide around the central sculpture using Three.js, curving smoothly outward and displaying low-resolution previews of the other models along with their names and model numbers (`MODEL 001` to `MODEL 010`).
- **2.5D Sculpture Stage**: The active center statue (`Helios Marble` by default) responds gently to pointer movement, with proper depth sorting so orbiting cards pass cleanly behind and in front of it.
- **2x5 Model Gallery Modal**: Selecting **Explore 3D** opens a grid of all 10 sculptures. Clicking any statue swaps it onto the main stage right away.

### 3. Video Production & Editing
- **Concave 3D Cinema Wall**: Three staggered rows of 21 production frames drift steadily across an inward-curved cylindrical wall.
- **Cinema Timeline Bar**: A compact playhead bar along the bottom pairs with the **Watch Our Work** button.
- **21-Frame Gallery Modal**: Opens a scroll-locked gallery showcasing all 21 curated editing, color-grading, and studio stills with an expandable preview banner.

### 4. Website Design & Development
- **Cherry-Plum Layered Showcase**: A dark velvet glass card edged with thin champagne-gold borders, glowing orbital rings, and an angled 3D stack of a code editor and browser preview.
- **Unified Silver Pills**: `UI / UX`, `FRONTEND`, and `BACKEND` use the same animated silver border reveal seen across the opening pages, paired with a four-step process modal.

### 5. Founders
- **Editorial Portrait Deck**: Four framed character portraits sit beside a frosted blush profile card. Hovering or tapping any portrait (or the selector dots below) updates the card immediately.

---

## Built for Smoothness

- **Single Active-Page Gating**: Only the section currently in view runs its animations, `requestAnimationFrame` loops, and WebGL rendering. Off-screen sections pause automatically to save CPU, RAM, and GPU effort, and everything pauses when the browser tab is hidden.
- **Lazy-Mounted WebGL**: The 3D statue orbit initializes only as you approach that section, reducing initial work and keeping scrolling fluid.
- **Atlas-Packed Blossoms & Film Grain**: Packing all 64 hero blossom clusters into one WebP sprite atlas removes dozens of separate image requests on load, while a static CSS film-grain overlay adds cinema texture at almost zero runtime cost.
- **Native Scrolling & Locked Modals**: Scroll handling stays lightweight and jitter-free across desktop trackpads and mobile touch screens. Opening any modal locks background scrolling cleanly while keeping inner modal scrolling smooth with matching dark-plum and rose-gold scrollbars.
- **Idle Model Preloading**: Remaining full-resolution statue cutouts load quietly in the background after the opening sequence completes so switching models feels instant.
- **Accessibility & Reduced Motion**: Respects `prefers-reduced-motion`, supports keyboard focus trapping in modals, and uses clear ARIA labels throughout.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router and Turbopack), React 19, and TypeScript
- **Styling**: Tailwind CSS 4 and custom CSS keyframe choreography
- **3D & Visual Effects**: Three.js, `sakura-rain`, and `lucide-react`
