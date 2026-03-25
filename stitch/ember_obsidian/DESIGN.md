# Design System Specification: The Vitreous Hearth

## 1. Overview & Creative North Star
This design system is built to transform complex health data into a high-end, editorial experience. We are moving away from the "SaaS dashboard" aesthetic and toward a visual language that feels like a premium digital concierge.

**Creative North Star: The Vitreous Hearth**
The system centers on the tension between cold, clinical precision and the warm, vital pulse of human health. We achieve this through "Vitreous" (glass-like) surfaces that provide clarity and a "Hearth" (ember-toned) color palette that provides comfort and urgency. 

To break the "template" look, we utilize:
*   **Intentional Asymmetry:** Using the `16` (5.5rem) and `20` (7rem) spacing tokens to create staggered layouts.
*   **Textural Depth:** Layering semi-transparent glass over deep, warm charcoals.
*   **High-Contrast Typography:** Pairing massive, thin-weighted Sora displays with dense, utilitarian Inter body text.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep earth tones, punctuated by high-energy oranges.

### Tonal Hierarchy
*   **Background (`#151311`):** The foundation. Never pure black; always a warm, breathing charcoal.
*   **Primary (`#ffb59a` / Ember Orange):** Used for critical health insights and primary actions.
*   **Secondary (`#ffb59f` / Terracotta):** Used for supportive data and secondary interactions.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. Sectioning must be achieved through background shifts. For example, a `surface_container_low` section should sit adjacent to a `surface` background to create a boundary through value alone.

### Surface Hierarchy & Nesting
Treat the UI as physical layers. Use the following tokens to create "stacked" importance:
1.  **Level 0 (Base):** `surface_dim` (#151311)
2.  **Level 1 (Section):** `surface_container_low` (#1d1b19)
3.  **Level 2 (Card):** `surface_container` (#221f1d)
4.  **Level 3 (Interactive):** `surface_container_high` (#2c2927)

### The "Glass & Gradient" Rule
Floating elements (modals, dropdowns, sticky headers) must use Glassmorphism. 
*   **Fill:** `surface_container` at 70% opacity.
*   **Effect:** `backdrop-filter: blur(20px)`.
*   **Gradient:** Use a subtle linear gradient from `primary` to `primary_container` for hero CTAs to give them a "simmering" energy.

---

## 3. Typography
We use typography as a brand element, not just a delivery mechanism.

| Token | Font | Size | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **display-lg** | Sora | 3.5rem | Bold | Hero health scores / Vital stats |
| **headline-md** | Sora | 1.75rem | Bold | Section headers / Card titles |
| **title-lg** | Inter | 1.375rem | Semi-Bold | Sub-section leads |
| **body-lg** | Inter | 1rem | Regular | Detailed health analysis / Reports |
| **label-md** | Inter | 0.75rem | Medium | Metadata / Small captions |

**Editorial Note:** Use `display-lg` sparingly. When presenting a single, critical health metric, use it with a `-0.04em` letter-spacing to create a compact, authoritative "stamp" effect.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen.

### The Layering Principle
Depth is achieved by stacking. Place a `surface_container_lowest` card on top of a `surface_container_low` background. This "recessed" look suggests the data is embedded into the interface rather than sitting on top of it.

### Ambient Shadows
Shadows must mimic natural light hitting frosted glass.
*   **Blur:** 40px – 80px.
*   **Color:** `on_surface` (#e8e1dd) at **4% opacity**. 
*   **Purpose:** To create a soft lift for high-priority modals without introducing "dirt" into the warm dark mode.

### The "Ghost Border" Fallback
If an element lacks contrast against its background, use a **Ghost Border**:
*   **Stroke:** 1px solid.
*   **Color:** `outline_variant` (#5a4138) at **20% opacity**.
*   This provides a structural hint without a "boxed-in" feel.

---

## 5. Components

### Buttons
*   **Primary:** Background `primary_container` (#ff6a2a), Text `on_primary_fixed` (#380d00). 
    *   **The Glow:** On hover, apply an outer glow using `primary` at 30% opacity with a 20px blur.
*   **Secondary:** Ghost Border style. Background `transparent`, Border `outline` (#a98a7f) at 30% opacity.

### Cards (The "Analysis" Container)
*   **Styling:** Use `xl` (1.5rem) corner radius. 
*   **Content:** No divider lines. Use `spacing-6` (2rem) of vertical white space to separate the card title from the content body.

### Chips (Health Tags)
*   **Styling:** `full` (9999px) radius. 
*   **Color:** Use `secondary_container` (#a22d02) with `on_secondary_container` (#ffbeac) text for high-importance health alerts.

### Input Fields
*   **Styling:** `surface_container_lowest` background. 
*   **Active State:** The bottom border transforms into a 2px `primary_container` line with a soft `primary_glow` under-light.

### AI Pulse Loader (Contextual Component)
For the "AI Health Analyzer" context, use a non-linear, organic shape (SVG blob) using the `primary_glow` color at 15% opacity, pulsing slowly behind the main data points to indicate active AI processing.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use "Breathing Space." If a layout feels cramped, increase the padding to the next step in the spacing scale (e.g., from `8` to `10`).
*   **Do** use tonal shifts. A "Selected" state should be a move from `surface_container` to `surface_container_highest`.
*   **Do** treat health data with "Authority." Use bold Sora weights for numbers to make them feel indisputable.

### Don't:
*   **Don't** use pure white (#FFFFFF). It will break the "Vitreous Hearth" warmth. Always use `on_surface` (#e8e1dd).
*   **Don't** use standard 1px separators. If you must separate list items, use a 1px gap that reveals the `background` color beneath the `surface` layer.
*   **Don't** use harsh transitions. All state changes (hover, active, focus) should have a minimum 200ms ease-out transition to maintain the premium feel.