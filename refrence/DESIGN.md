# Design System Strategy: The Luminescent Blueprint

## 1. Overview & Creative North Star
This design system is built upon the **"Architectural Technicality"** North Star. We are moving away from the generic, flat SaaS aesthetic and toward a high-end, editorial experience that feels engineered, precise, and deeply atmospheric. 

The system treats the UI as a digital blueprint—a sophisticated environment where data and interface elements don't just sit on a screen, but exist within a pressurized, dark-mode vacuum. We break the "template" look by utilizing intentional asymmetry, wide-tracking labels, and a hierarchy of light. Instead of using lines to define space, we use the glow of the `primary` and the depth of our `surface` tiers to guide the eye.

## 2. Colors & Tonal Depth
Our palette is rooted in the contrast between the void of space and the electric hum of high-performance technology.

### The Palette
- **Primary (`#00f2ff` / `primary_container`):** Use this as a functional beacon. It is the "power on" state. Use sparingly for critical actions and data highlights.
- **Secondary (`#2d5bff` / `secondary_container`):** Our depth color. It provides a cooling counterpoint to the cyan, used for secondary actions and structural accents.
- **Surface & Background (`#0a0a0c` to `#1a1c1e`):** A sophisticated range of dark grays that prevent the "pure black" fatigue while maintaining premium contrast.

### The "No-Line" Rule
**Explicit Instruction:** You are prohibited from using 1px solid borders for sectioning or layout divisions. Structural boundaries must be defined solely through background color shifts.
- To separate a sidebar: Use `surface-container-low` against the `background`.
- To separate a header: Use a subtle `surface-blur` glassmorphism effect.

### Surface Hierarchy & Nesting
Think of the UI as a series of physical layers.
1.  **Base:** `surface` (#131315) – The floor of the application.
2.  **Sectioning:** `surface-container-low` – Use for large layout blocks.
3.  **Floating Elements:** `surface-container-highest` – For cards or modals that need to "pop."
4.  **Glass & Gradient:** For hero areas or CTAs, use a linear gradient transitioning from `primary` to `secondary_container` at a 135-degree angle to provide a "soul" that flat fills lack.

## 3. Typography
The typography scale is designed to feel architectural and high-contrast. We use **Space Grotesk** for structural elements and **Inter** for long-form data.

*   **Display (Space Grotesk):** Large, airy, and commanding. Use `display-lg` for hero statements with slightly tighter letter spacing (-2%) to feel "locked-in."
*   **Headlines (Space Grotesk):** Our primary storytelling tool. Use `headline-md` for section titles, always in `on_surface`.
*   **Body (Inter):** Designed for high-speed scanning. Use `body-md` for the bulk of the content. Inter’s neutrality balances the aggression of the display type.
*   **Labels (Space Grotesk):** All labels (`label-md`) should be uppercase with a +5% to +10% letter spacing to mimic technical schematics.

## 4. Elevation & Depth: The Layering Principle
We do not use structural lines; we use **Tonal Layering** and **Atmospheric Light.**

### Ambient Shadows
Traditional drop shadows are forbidden. When a "floating" effect is required (e.g., a modal), use an **Extra-Diffused Shadow**:
- **Color:** A tinted version of the `primary` or `secondary` at 5-8% opacity.
- **Blur:** 40px to 60px.
- **Spread:** -5px.
This creates a "glow" rather than a "shadow," making the element appear to emit light onto the surface below it.

### The "Ghost Border" Fallback
If an element *must* have a border for accessibility (like an input field), use a **Ghost Border**:
- Token: `outline-variant`
- Opacity: 15%
- Weight: 1px
This provides just enough definition to hold the shape without breaking the seamless, dark-mode flow.

### Glassmorphism
For navigation bars and floating menus, use the following stack:
- **Background:** `surface_variant` at 60% opacity.
- **Backdrop Blur:** 12px to 20px.
- **Edge:** A top-only 1px "Ghost Border" to catch the light.

## 5. Components

### Buttons
- **Primary:** High-glow cyan (`primary_container`). Text should be `on_primary` (Dark). No border.
- **Secondary:** Transparent background with a `secondary_fixed_dim` 1px Ghost Border.
- **Interaction:** On hover, primary buttons should increase their "ambient glow" (box-shadow) rather than changing background color.

### Input Fields
Avoid boxes. Use a `surface-container-highest` background with a bottom-only 2px highlight in `primary` when focused. Labels should always be in the uppercase `label-md` style, positioned above the field.

### Chips & Tags
Use `surface-container-high` with `primary` text. Corners should follow the `md` (0.375rem) roundedness scale to maintain the technical, geometric feel.

### Cards & Lists
**Strict Rule:** No dividers. Separate list items using 8px or 12px of vertical white space. For cards, use a subtle tonal shift (e.g., a `surface-container-low` card on a `surface` background).

### Tooltips
Technical and precise. Use `surface-container-highest` with a `primary` 1px left-border accent. Typography should be `label-sm`.

## 6. Do’s and Don’ts

### Do:
- **Embrace Asymmetry:** Align text to the left but allow imagery or data visualizations to bleed off the right edge of the grid.
- **Use "Glow" as Feedback:** Use the `primary_fixed_dim` color to indicate active states or successful interactions.
- **Prioritize Breathing Room:** Use the Spacing Scale aggressively. A technical system feels "premium" when it isn't crowded.

### Don’t:
- **Don’t use 100% White:** Use `on_surface` (#e5e1e4) or `white_smoke`. Pure `#FFFFFF` is too harsh and breaks the dark-mode depth.
- **Don’t use standard "Cards":** Avoid the white-box-on-gray-background trope. If you need a container, use a darker `surface-container-lowest` or a blurred glass layer.
- **Don’t use rounded corners everywhere:** Stick strictly to the `md` (0.375rem) and `lg` (0.5rem) scales. Avoid fully rounded "pill" buttons unless they are small selection chips.