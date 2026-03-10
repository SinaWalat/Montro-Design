# Project Requirements: Landing Page

## Overview
A visually premium landing page replicating a provided design reference, built with React and Vite. It utilizes GSAP for future animation needs. **Framer Motion must NOT be used under any circumstances.**

## Technical Stack
- **Framework:** React / Vite
- **Styling:** Vanilla CSS (or CSS Modules), no Tailwind unless requested.
- **Animation Engine:** GSAP (GreenSock Animation Platform)

## Layout & Aesthetics
- **Global Padding:** Exactly `13.75px` from all sides. Fixed layout for all screen sizes.
- **Section Gaps:** The header, slang, and paragraph sections use an even gap of `60px` between them.
- **Font:** `PP Neue Montreal` (Weight: THIN / 100).
- **Brand Red:** `#d62d0b` (used for logo, circles, custom cursor, and highlighted text).
- **Aesthetic:** A "wow" factor first impression, premium, dynamic, and modern aesthetics based on the provided reference.

## Structure
### 1. Header
- Contains only a logo, positioned on the far right.
- Logo size must be constant (not too big, not too small).
- Visual specs based on initial interpretation: A red square containing a white circle with "STUDIO" text below.

### 2. Introduction Section (The Typography / "Slang")
- **Left Column:** A large typography heading (e.g., "art direction & visual strategy").
- **Decoration:** A red border circle, absolutely positioned over/around the slang typography.
- **Right Column:** A div containing a descriptive paragraph with `18px` font size, animated using `textify.js` (lines split, stagger: 0.1s).

### 3. Gallery Section
- Uses placeholder boxes (gray/off-white with subtle corners) representing where images will go later.
- **First item:** A full-width placeholder box, maintaining the `13.75px` margins from the edges.
- **Second item (Row):** Two placeholder boxes next to each other, acting as columns.

### 4. Content Rows (Alternating Layout)
- Repeats down to the footer, alternating its layout.
- **First configuration:** Paragraph on the left side, image (placeholder box) on the right side.
- **Second configuration (Reversed):** Image (placeholder box) on the left side, paragraph on the right side.
- This pattern continues until reaching the footer.

## Animation Library: Textify.js
### Style: "Signature Textify Cascade"
Use the class `.large-animation-3` for any paragraph to apply this premium revealed-by-line effect:
- **Type**: Line-by-line cascade.
- **Stagger**: `0.1s`.
- **Duration**: `2.0s`.
- **Easing**: `power4.out`.
- **Behavior**: Each line slides up and fades in smoothly, with a long, elegant tail for a premium feel.
