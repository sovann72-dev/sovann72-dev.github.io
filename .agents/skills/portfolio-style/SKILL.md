---
name: portfolio-style
description: Match the visual style of Sovann EN's portfolio when creating or editing its pages and components, or when carrying the same design into another project. Covers layout, typography, themes, component states, and motion.
---

# Portfolio style

Use a Swiss editorial layout with flush-left Switzer type, generous section spacing, straight edges, and 1px rules. Let headings, concise copy, and tabular metadata establish hierarchy. Use corporate blue for actions, active states, and fine interaction details. Keep brand colors within project and company reveals.

Read [the design reference](references/design.md) for the palette, responsive measurements, and page patterns. In the portfolio repo, follow the rendered routes in `app/routes.ts`, their components, and `app/app.css` when details have changed. Reuse the shared components and semantic color utilities in the repo. In another codebase, translate the same roles and proportions into its framework, using its own content and assets.

- Use the shared section shell for wide content and cap the article reading column at 44rem. Build lists out of ruled rows and use square frames for logos, controls, and media.
- Preserve the home sequence of light hero, black work, light experience, black blogs, and dark slate contact. Keep the sticky navigation and footer on the document theme. Use the document theme throughout standalone blog pages.
- Reserve the blue-to-ink text accent and faint technical grid for their existing roles. Keep other surfaces flat and the base row content readable on its own.
- Reuse the upward wipe for hover reveals. Keep its visible content aligned with the underlying row and its decorative layer inert. Use visible keyboard focus, instant reduced-motion states, and readable touch and forced-color layouts.
- Check the result at narrow and wide widths in light and dark modes. Check Khmer leading and spacing, keyboard focus, and any hover or scroll effects with reduced motion enabled.
