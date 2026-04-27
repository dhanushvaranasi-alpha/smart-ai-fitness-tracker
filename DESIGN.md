---
name: Modern Athletic System
colors:
  surface: '#f7fafc'
  surface-dim: '#d7dadc'
  surface-bright: '#f7fafc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f6'
  surface-container: '#ebeef0'
  surface-container-high: '#e5e9eb'
  surface-container-highest: '#e0e3e5'
  on-surface: '#181c1e'
  on-surface-variant: '#434656'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eef1f3'
  outline: '#737688'
  outline-variant: '#c3c5d9'
  surface-tint: '#004ced'
  primary: '#003ec7'
  on-primary: '#ffffff'
  primary-container: '#0052ff'
  on-primary-container: '#dfe3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#5d5e61'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e5'
  on-secondary-container: '#636467'
  tertiary: '#005b21'
  on-tertiary: '#ffffff'
  tertiary-container: '#00762e'
  on-tertiary-container: '#79ff8f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001452'
  on-primary-fixed-variant: '#0038b6'
  secondary-fixed: '#e2e2e5'
  secondary-fixed-dim: '#c6c6c9'
  on-secondary-fixed: '#1a1c1e'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#69ff87'
  tertiary-fixed-dim: '#3ce36a'
  on-tertiary-fixed: '#002108'
  on-tertiary-fixed-variant: '#00531e'
  background: '#f7fafc'
  on-background: '#181c1e'
  surface-variant: '#e0e3e5'
typography:
  display-xl:
    fontFamily: Lexend
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 16px
  margin: 24px
---

## Brand & Style

This design system is built on the pillars of **momentum, precision, and inclusivity**. It targets high-performance athletes and casual movers alike, creating an environment that feels both professional-grade and welcoming. 

The aesthetic leans into a **High-Contrast / Modern** style. By pairing a stark, clean white canvas with high-energy bursts of electric blue, the UI mimics the feeling of modern sportswear and high-end fitness tech. The design avoids unnecessary decorative elements, focusing instead on data clarity and "glanceable" metrics. The emotional goal is to reduce cognitive load while providing a visceral sense of progress and energy.

## Colors

The palette is anchored by **Electric Blue**, a high-vibrancy hue designed to draw the eye to primary actions and active states. This is balanced by **Charcoal Grey** for typography to ensure maximum readability without the harshness of pure black.

- **Primary (Electric Blue):** Used for interactive elements, progress indicators, and key highlights.
- **Secondary (Charcoal):** Reserved for primary text and structural icons.
- **Success (Green):** Integrated for goal completion and positive trend data.
- **Neutral (Cool Grey):** Used for card backgrounds and secondary containers to maintain a soft depth against the pure white page background.

## Typography

This design system utilizes a dual-font strategy to balance athletic energy with technical precision. 

**Lexend** is the choice for headings and data displays. Its wide, geometric proportions feel inherently "athletic" and maintain exceptional legibility even at large scales or in motion. **Inter** handles all body copy and UI labels, providing a systematic, neutral foundation that ensures instructions and secondary data remain secondary in the visual hierarchy. 

Numerical data—such as heart rates or step counts—should always use Lexend with a Bold (700) weight to emphasize achievement.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** model based on an 8px square rhythm. This ensures consistency across mobile wearables and desktop dashboards. 

- **Mobile:** 4-column grid with 16px gutters and 24px side margins.
- **Desktop:** 12-column grid with a max-width of 1440px.
- **Rhythm:** Use "md" (24px) for most component spacing to maintain an open, motivating feel. Avoid cramped layouts; whitespace is treated as a functional tool to prevent "data fatigue."

## Elevation & Depth

To maintain a modern, professional appearance, this design system uses **Tonal Layers** combined with **Ambient Shadows**. 

Depth is communicated through subtle shifts in surface color rather than heavy shadows. The base background is always white. Secondary "surface" containers use a light cool-grey. When an element requires elevation (like a floating action button or a modal), a highly diffused, low-opacity shadow (10% opacity of Charcoal Grey) is applied with a large blur radius. This creates a "lifted" effect that feels light and airy, avoiding the "heavy" look of traditional skeuomorphism.

## Shapes

The shape language is **Rounded (Level 2)**. 

Standard components like input fields and small buttons use a 0.5rem (8px) radius. Larger containers, such as workout cards or progress panels, utilize the `rounded-lg` (16px) or `rounded-xl` (24px) tokens. This creates a friendly, accessible silhouette that softens the high-contrast color palette. Progress bars and status tags should use a full-pill radius to distinguish them as dynamic, non-interactive (or semi-interactive) indicators.

## Components

### Buttons
Primary buttons use the Electric Blue background with White text. They are large (min-height: 48px) with bold Lexend labels to ensure easy tapping during physical activity. Secondary buttons use a Charcoal outline with no fill.

### Data Visualization
Charts and progress rings are the heart of this design system. Progress rings should use a thick stroke width (8px+) with rounded caps. The "track" of the progress bar should be a 10% opacity version of the primary color.

### Cards
Cards are white with a subtle 1px border in a light grey or a soft ambient shadow. They should feature generous internal padding (24px) to separate metrics clearly.

### Inputs
Text fields use a light grey fill with a 2px Electric Blue bottom-border or focus-ring to signal activity. Labels are always visible above the field in a "label-sm" style to maintain accessibility.

### Additional Components
- **Activity Chips:** Small pill-shaped badges used for tagging workout types (e.g., "HIIT", "Yoga") using a light blue background and dark blue text.
- **Live Status Indicator:** A pulsing dot using the Electric Blue color to indicate real-time heart rate or GPS tracking.
