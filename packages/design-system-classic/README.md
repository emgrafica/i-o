# @i-o/design-system-classic

The earlier i-o component library: 18 components (cards, top navigation, footer, dialogs, comments, upload) built on **Ant Design 4**. It's kept runnable in Storybook as the reference for the portal it came from, until its components are folded into `@i-o/design-system`.

```bash
# from the repo root
npm install
npm run storybook:classic      # http://localhost:6008
```

**2026 changes:** Create React App and Storybook 6 were replaced with Vite 6 and Storybook 8, and node-sass with Dart Sass. The purple brand colours are now black and greys, as in `@i-o/design-system` (55 replacements, listed in `.recolor-log.json`). Customer text in sample props (copyright line, links) is listed in `docs/CUSTOMER_ASSETS.md` at the repo root.
