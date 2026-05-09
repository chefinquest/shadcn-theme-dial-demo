# shadcn Theme Dial Demo

A small Vite + React + shadcn-style demo that explains a themeable component system using the dial/keypad images from our chat:

- **Dark device**: polished sci-fi keypad, gradients, glow, hard shadows.
- **Blue sketch**: same anatomy, but themed as a hand-drawn ballpoint concept sketch.

The point of the project is not the keypad itself — it is to show how **shadcn works as editable component source** and how a shared component anatomy can be visually re-skinned with CSS variables.

## What this demonstrates

The dial is one React component with the same parts in both themes:

```tsx
<Dial data-dial-theme="device | sketch">
  <Shell>
    <LeftCap />
    <KeyGrid><Key /></KeyGrid>
    <Display>1234</Display>
  </Shell>
</Dial>
```

The component anatomy stays stable:

- shell
- left cap
- screw details
- 12 keypad buttons
- side display
- display value

The theme changes the costume:

- colors
- borders
- fonts
- gradients
- shadows
- paper texture
- glow
- sketchy outlines
- hatch shading

## How shadcn is represented here

This is intentionally simple and educational:

- `src/components/ui/button.tsx` and `src/components/ui/card.tsx` are shadcn-style primitives.
- `src/lib/utils.ts` includes the standard `cn()` helper pattern used by shadcn.
- `components.json` is included so more shadcn components can be added later.
- `src/App.tsx` composes those primitives into the explainer page.
- `src/index.css` holds the design tokens and `[data-dial-theme]` overrides.

shadcn is different from a black-box component library: you copy component source into your repo, then you own it.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints, usually <http://localhost:5173>.

## Build

```bash
npm run build
```

## Key idea

**Components define anatomy. Themes define costume.**

If two designs share the same anatomy, a theme swap can produce a dramatic visual change. If a design needs new anatomy — different layout, different parts, more controls — that should become a component/layout variant instead of being hidden inside a theme.
