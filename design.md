# Trade Duty Refund Design System

> Adapted from the Oxide design system for a trade-compliance and customs-refund
> consultancy. The source structure remains deliberate and technical, while the
> TDR brand uses its own turquoise-blue accent and type pairing.

## Foundations

### Brand direction

- Primary accent: `#3B6281`
- Accent palette: neutral steel blues with turquoise-blue highlights
- Default theme: dark
- Light theme: explicit opt-in
- Layout: Swiss-style structure with visible grids and crisp technical details
- Expressive texture: restrained ASCII and grid motifs, not decorative gradients
- Audience: customs, compliance and finance professionals

The page should feel precise, international and operational. It should not feel
like generic software marketing or a warm consumer-services brochure.

### Adapted palette

Use flat, neutral surfaces and keep the accent rationed.

```css
:root {
  --tdr-accent: #3b6281;
  --tdr-accent-hover: #4c7899;
  --tdr-accent-secondary: #8eb4c9;
  --tdr-accent-subtle: #dce8ef;

  --tdr-neutral-0: #11171b;
  --tdr-neutral-100: #172126;
  --tdr-neutral-200: #202c32;
  --tdr-neutral-300: #33444d;
  --tdr-neutral-700: #9dabb2;
  --tdr-neutral-900: #dce3e6;
  --tdr-neutral-1000: #f4f7f8;
  --tdr-neutral-1300: #ffffff;

  --tdr-success: #2c8f78;
  --tdr-error: #c95d55;
  --tdr-warning: #c79b42;
  --tdr-info: #3b6281;
}

[data-theme="light"] {
  --tdr-canvas: var(--tdr-neutral-1300);
  --tdr-surface: var(--tdr-neutral-1000);
  --tdr-text: var(--tdr-neutral-0);
  --tdr-border: #c9d3d7;
}
```

Rules:

- Use one accent object per screen as a primary action or active state.
- Do not use the accent for every heading, card or divider.
- Use semantic success, error, warning and info colors only for their meaning.
- Do not use gradients.
- Flat fills and hairline borders take precedence over heavy shadows.

### Typography

- `Signika` for headlines, prose emphasis and page titles
- `Roboto` for body copy, form values and interface labels
- No Oxide Suisse International or GT America Mono dependency

```css
--font-heading: "Signika", sans-serif;
--font-body: "Roboto", sans-serif;

--text-xs: 12px;
--text-sm: 14px;
--text-md: 16px;
--text-lg: 18px;
--text-xl: 25px;
--text-2xl: 36px;
--text-3xl: 52px;
--text-4xl: 65px;
```

Hierarchy comes from size and tonal contrast, not oversized label capitalization.
Keep body text at 16px or 18px, with a line length below 80 characters.

```css
h1,
h2,
h3,
h4 {
  font-family: var(--font-heading);
  font-weight: 600;
  letter-spacing: -0.02em;
}

body,
input,
textarea,
button {
  font-family: var(--font-body);
}
```

## Layout

- Use a 12-column grid for desktop layouts.
- Align content edges and baselines; avoid floating, detached elements.
- Related items use 8px spacing; separate groups with 16px or more.
- Use 4px increments for spacing and sizing.
- Use 32px to 40px control heights at desktop.
- Hit areas must remain at least 44px on touch devices.
- Reserve layout space for asynchronous content and confirmations.

## Surfaces and borders

- Base canvas: near-black steel blue in the dark theme.
- Raised surfaces: one neutral step lighter than the canvas.
- Cards: 2px radius by default; larger panels use 4px to 6px.
- Borders: 1px hairline strokes.
- Shadows: subtle and functional; never use a single heavy drop shadow.
- Do not round every section or content block.

## Components

### Primary button

Use one primary action per section:

- Flat `#3B6281` fill
- High-contrast white text
- 2px to 4px radius
- Visible keyboard focus ring
- Minimum 44px touch height

Examples of labels: `Message Trade Duty Refund`, `Book a consultation`,
`Download the guide`.

### Secondary button

Use a border and neutral text. Do not compete visually with the primary CTA.

### Text links

Use the accent for the link state and always show an underline or strong affordance
on keyboard focus and hover.

### Forms

- Label every field in plain language.
- Keep validation inline and specific.
- Pair icons or labels with color states.
- Confirm success with the next action, not a vague thank-you.
- Preserve source-page attribution for GA4 conversion events.

### Badges and status

Use sentence case. A badge may communicate state, region or content type, but it
must include text and never rely on color alone.

## Expressive detail

ASCII, grid and terminal motifs may appear as a technical accent:

- A compact process diagram
- A structured divider or status rail
- A sparse hero texture
- A typographic character motif

Keep the motif subordinate to the heading and conversion path. No animated binary
effect, rotating terminal text or decorative pattern may delay or obscure content.

## Motion

- Use short, purposeful transitions only for hover, expansion and state change.
- Avoid page-load effects on every section.
- One orchestrated hero entrance is acceptable if it does not delay content.
- Respect `prefers-reduced-motion`.

## Accessibility

- Minimum WCAG 2.1 AA contrast.
- Never communicate meaning through color alone.
- Keep visible focus states on links, buttons and form controls.
- Preserve native semantics and logical heading order.
- Keep touch targets at 44px or larger.
- Let native controls match `color-scheme`.

## TDR page principles

1. Start with the problem and jurisdiction, not with general company description.
2. Put a clear primary action near the answer to a visitor's problem.
3. Make EU, UK and US pathways unmistakable.
4. Use customs terminology precisely, but explain the commercial outcome.
5. Use case values and operational evidence only when they are verified.
6. Repeat the same CTA vocabulary across the journey.
7. Design every page to answer both human and agentic queries.
