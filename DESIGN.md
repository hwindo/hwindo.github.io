---
name: Windo
description: A clear, night-sky guide for practical business technology.
colors:
  night: "#081b22"
  deep: "#0d2d35"
  paper: "#ece9df"
  mist: "#c9d4ce"
  route-lime: "#cdf160"
  sky-note: "#92c8d1"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(3.5rem, 7.5vw, 5.8rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.038em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.35rem, 4.5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.55rem, 2.1vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
  lede:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1.5vw, 1.25rem)"
    fontWeight: 500
    lineHeight: 1.68
  small:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  control: "999px"
spacing:
  page-gutter: "2rem"
  control-y: "0.75rem"
components:
  button-accent:
    backgroundColor: "{colors.route-lime}"
    textColor: "{colors.night}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.25rem"
    height: "52px"
  button-dark:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.25rem"
    height: "52px"
---

# Design System: Windo

## Overview

**Creative North Star: "The Business Weather Report"**

Windo is a faceless, mountain-weather world for business owners approaching a technology decision. The page has the calm of a night route: dark, expansive surfaces make room for a direct statement, while a pale green action is a clear signal rather than decoration.

It avoids the familiar agency portfolio pose. Real product screens are the evidence; clouds and ridge imagery provide the metaphor for uncertainty becoming a readable route. The visitor is the actor. Windo is the guide who makes the terrain legible.

**Key Characteristics:**

- Faceless, landscape-led imagery rather than personality-led portraiture.
- Dark, editorially spacious surfaces with one high-visibility route accent.
- Large serif statements paired with precise mono wayfinding.
- Product work shown as moving, usable evidence rather than decorative cards.

## Colors

The palette is nocturnal and atmospheric: warm paper for legibility, layered blue-green for depth, and one lime route marker for decisions.

### Primary

- **Route Lime** (`#cdf160`): Reserved for primary actions, hover signals, and tiny decisive details.
- **Sky Note** (`#92c8d1`): Used for quiet metadata and wayfinding on dark surfaces.

### Neutral

- **Night** (`#081b22`): The dominant page ground and dark-button color.
- **Deep** (`#0d2d35`): A tonal content surface used behind product narratives and calls to action.
- **Paper** (`#ece9df`): Primary light text and the light closing surface.
- **Mist** (`#c9d4ce`): The rare daylight proof surface.

### Named Rules

**The Route Marker Rule.** Lime is used to make action unmistakable, never to fill decorative areas or compete with the work.

## Typography

**Display Font:** Newsreader (with Georgia fallback)

**Body Font:** Manrope (with sans-serif fallback)

**Label/Mono Font:** DM Mono (with monospace fallback)

**Character:** Newsreader carries thoughtful, human-scale decisions; Manrope keeps the product language plain and capable. DM Mono is limited to contextual notes and metadata, never used as technical costume.

### Hierarchy

- **Display** (600, `clamp(3.5rem, 7.5vw, 5.8rem)`, 0.98): Hero statements and the most important page proposition.
- **Headline** (600, `clamp(2.35rem, 4.5vw, 4.5rem)`, 1.02): Section turns and project narratives.
- **Title** (600, `clamp(1.55rem, 2.1vw, 2rem)`, 1.1): Individual moving-work titles.
- **Lede** (500, `clamp(1.0625rem, 1.5vw, 1.25rem)`, 1.68): Explanatory copy immediately after a decision statement.
- **Body** (400, 16px, 1.7): Plain-language explanation, kept to a 65ch maximum measure.
- **Label** (400, 0.75rem, 0.07em, uppercase): Context that earns a precise, compact reading.

## Layout

The desktop frame is capped at 1400px with a 2rem minimum gutter. The home begins with a two-part hero: direct decision language alongside a full-height landscape, with the image intentionally bleeding toward the viewport edge. Product proof is a three-part uninterrupted rail divided only by hairlines. On small screens, the hero stacks and the product rail becomes an intentional horizontal scroll with snap alignment; other split layouts resolve to a single clear column below 800px.

## Elevation & Depth

Depth is tonal, not card-driven. Night, Deep, Mist, and Paper establish layers through surface contrast; dividers keep the route readable. Media changes scale and brightness on hover but does not sit in floating chrome.

## Shapes

The system is mostly square and edge-led: project media, major sections, and image frames are unrounded. Only active controls use a complete 999px pill silhouette, which makes actions read as deliberate instruments rather than containers.

## Components

### Buttons

- **Shape:** Fully rounded action control (`999px`), 52px minimum height.
- **Primary:** Route Lime with Night text and `0.75rem 1.25rem` padding.
- **Hover / Focus:** Raises by 3px on hover; focus uses a 3px Route Lime outline offset by 4px.
- **Dark:** Night control with Paper text for light surfaces.

### Navigation

Navigation is compact Manrope text with a single pill CTA. Links turn Route Lime on hover and the current page uses the same signal. Mobile keeps the complete navigation visible rather than hiding core routes behind a menu.

### Moving Work Rail

Real project videos sit on Deep surfaces and are separated by a 1px dark-surface rule. Media enlarges subtly on hover; copy is below the evidence, not over it.

### Case Stream

Long-form projects alternate image placement on desktop and preserve natural order on mobile. There are no framed portfolio cards or invented result badges.

## Do's and Don'ts

### Do:

- **Do** make the visitor's business decision the largest statement on the page.
- **Do** use mountain and cloud imagery as physical atmosphere, not as generic motivation.
- **Do** reserve the lime accent for a real action or navigational signal.
- **Do** show real project interfaces before discussing capability.

### Don't:

- **Don't** use faces or personal portraits as the primary visual proof.
- **Don't** add unverified results, invented client praise, or generic technology claims.
- **Don't** turn every section into rounded cards or stack decorative surfaces.
- **Don't** add eyebrows above headings; contextual mono notes must serve a real reading purpose.
