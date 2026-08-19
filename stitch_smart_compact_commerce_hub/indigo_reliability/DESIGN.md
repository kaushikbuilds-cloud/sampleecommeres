---
name: Indigo Reliability
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#464553'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#777584'
  outline-variant: '#c8c4d5'
  surface-tint: '#544fc0'
  primary: '#1f108e'
  on-primary: '#ffffff'
  primary-container: '#3730a3'
  on-primary-container: '#a9a7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#006e2d'
  on-secondary: '#ffffff'
  secondary-container: '#7cf994'
  on-secondary-container: '#007230'
  tertiary: '#422700'
  on-tertiary: '#ffffff'
  tertiary-container: '#603b00'
  on-tertiary-container: '#f49d09'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3b35a7'
  secondary-fixed: '#7ffc97'
  secondary-fixed-dim: '#62df7d'
  on-secondary-fixed: '#002109'
  on-secondary-fixed-variant: '#005320'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  button-text:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
---

## Brand & Style

This design system is built on the principles of **Modern Corporate Minimalism**, prioritizing clarity, trust, and frictionless conversion. The target audience includes mobile-first shoppers and merchants who require a sense of security during high-value transactions.

The visual language avoids unnecessary decoration, focusing instead on structural integrity and "Smooth & Reliable" interactions. By utilizing generous whitespace and a systematic approach to depth, the UI evokes an emotional response of professional competence and technological sophistication. 

**Key Style Pillars:**
- **Clarity over Flourish:** Every element serves a functional purpose in the conversion funnel.
- **Trust-Centric:** Precise alignment and consistent use of professional color tones.
- **Action-Oriented:** Vital touchpoints are emphasized with high-contrast vibrancy.

## Colors

The color palette is engineered to balance authority with momentum. 

- **Primary (Deep Indigo):** Used for headers, primary navigation, and core branding to establish a foundation of trust and reliability.
- **Secondary (Vibrant Green):** Reserved exclusively for conversion-critical actions, WhatsApp integrations, and successful transaction states. It provides high contrast against the indigo to draw the eye toward "Next" steps.
- **Tertiary (Amber):** Used sparingly for status indicators, such as "Pending Payment" or "In Transit" notifications.
- **Neutral:** A range of slate grays is used for text and iconography to maintain a softer, more modern look than pure black.

**Surface Strategy:** Use subtle off-white backgrounds (#F8FAFC) for the main page body to make white cards pop with clarity.

## Typography

The design system utilizes **Inter** for all roles to ensure maximum legibility and a systematic, utilitarian aesthetic. Inter’s tall x-height makes it exceptionally readable on mobile devices, even at smaller sizes in data-heavy tracking dashboards.

**Hierarchy Rules:**
- Use `display-lg` only for hero sections or landing value propositions.
- Use `headline-sm` for product titles in card views to maximize the amount of information visible above the fold.
- Use `label-md` in all-caps for category headers or secondary metadata to create a clear visual distinction from body copy.

## Layout & Spacing

The layout follows a **Fluid Grid** model based on a 4px baseline shift. For mobile viewports, we utilize a 4-column grid with 16px side margins and 16px gutters.

**Mobile Reflow:**
- Cards should occupy either 2 columns (for grid-based product browsing) or 4 columns (for detailed tracking lists).
- Vertical rhythm is maintained by using 8px (sm) for internal element spacing and 24px (lg) between distinct content sections.
- For the tracking dashboard, use 12px horizontal padding within containers to maximize data visualization area.

## Elevation & Depth

To maintain the "Smooth & Reliable" feel, this design system uses **Tonal Layers** combined with **Ambient Shadows**. 

- **Level 0 (Background):** #F8FAFC (Slate-50).
- **Level 1 (Cards/Surface):** Pure White (#FFFFFF). Uses a very soft, diffused shadow: `0px 2px 4px rgba(30, 41, 59, 0.05)`.
- **Level 2 (Active Elements/Modals):** Pure White (#FFFFFF). Uses a more pronounced shadow to indicate interactivity: `0px 10px 15px -3px rgba(30, 41, 59, 0.1)`.

Avoid heavy borders. Depth should be communicated through slight color shifts and soft shadows, creating a "lifted" effect for actionable items.

## Shapes

The shape language is **Rounded**, reflecting a modern and approachable personality while maintaining professional boundaries. 

- **Buttons & Inputs:** Use the `base` roundedness (0.5rem) to provide a soft touch that feels ergonomic for thumb-driven mobile navigation.
- **Product Cards:** Utilize `rounded-lg` (1rem) for the outer container to create a distinct, friendly boundary for product imagery.
- **Selection Indicators:** Small badges or status chips should use the `rounded-xl` (1.5rem) setting to mimic a pill-shape, differentiating them from interactive buttons.

## Components

### Buttons
- **Primary Action:** Solid `secondary_color_hex` (Green) with white text. High contrast for checkout.
- **Secondary/Ghost:** `primary_color_hex` (Indigo) outline with indigo text. Used for "Add to Cart" or "View Details".
- **WhatsApp Button:** Specific use of the vibrant green with the brand's icon, always anchored or high-visibility.

### Product Cards
- Top-aligned image with a 1:1 aspect ratio.
- Title in `headline-sm`, price in `headline-md` (Primary Indigo).
- Minimalist shadow to lift the card from the slate background.

### Input Fields
- White background with a 1px Slate-200 border. 
- On focus, the border transitions to Primary Indigo with a 2px stroke.
- Error states utilize a soft red (#EF4444) text and border.

### Data Visualization (Tracking Dashboard)
- **Progress Bars:** Thicker 8px bars with rounded ends. Use Green for completed stages and Slate-200 for remaining distance.
- **Status Chips:** Small, pill-shaped labels with low-opacity backgrounds and high-opacity text (e.g., Light green background with Dark green text for "Delivered").

### Lists
- Clean, full-width rows with 16px vertical padding.
- Use a single-pixel Slate-100 divider between items.
- Chevron icons should be Slate-400 to indicate drill-down capability without competing for attention.