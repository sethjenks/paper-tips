---
title: Components stay linked to the code they came from
date: 2026-12-15
summary: Paper components are JSX with props, slots, and overrides. Pull them from the codebase, or turn a frame into a component, then keep the two in sync through an agent.
image: /images/notes/components-in-paper.webp
imageAlt: Paper's Components tab listing 21 components beside a canvas of buttons, icons, and plant cards.
imageCredit: Paper
imageCreditHref: https://paper.design/docs/components
source: https://paper.design/blog/components
guideHref: /#components
guideLabel: Components
---

Paper shipped components on December 15, 2026. They are reusable elements, written in JSX, and they sit next to tokens as the design system on the canvas. Components are in public beta.

The useful part is the link. A component brought in from your codebase remembers where it lives, so an agent can push later edits back to that same file.

## Bring them in from code

Ask the agent. The official prompt is:

```prompt Build components from the codebase
Build all UI components from my codebase as components in Paper, using the tokens from my codebase. Add one instance of each to a frame titled "Components".
```

They show up in the Components tab. Click or drag one onto the canvas to place an instance.

## Or start from a frame

Select a frame, then right-click and choose Create component, press Option-Command-K, or ask the agent. If the piece has several states, design the main ones and ask the agent to combine them into one component.

## Props, slots, overrides

Props are inputs such as a title or a variant. They show in the properties panel. Slots are the layers that are not dimmed in the layer list: drop anything into them. Overrides are instance-only edits, like a one-off color. Updating the main component keeps those overrides.

Reset an instance with right-click, Reset instance. To push an instance's overrides back to the main component, ask the agent. Direct canvas editing of the main component is still coming.

Detach when you need to rearrange layers. The copy becomes a regular frame and stops following the main component.

Sources: [Components announcement](https://paper.design/blog/components), [Components docs](https://paper.design/docs/components). See also the Guide's [components section](/#components).
