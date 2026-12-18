# Design tokens

`tokens.json` is the source of the library's design tokens, in the [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) format. `npm run tokens` turns it into `src/stylesheets/*.ts`, which the components import, and into the token lists in `src/docs/*.mdx`, which people and agents read. Those files and lists are generated: never edit them by hand.

| Path | What |
|---|---|
| `tokens.json` | Primitives (`palette`), semantic colors (`color`), spacing, radius, shadow, font family, size and weight |
| `build.mjs` | [Style Dictionary](https://styledictionary.com/) config: names, value transforms, the `var(--name, fallback)` chain |

To change a token, edit `tokens.json`, run `npm run tokens` and commit both. CI runs `npm run tokens:check`, which fails when `src/stylesheets` or `src/docs` does not match `tokens.json`.

- A color carries `components` (required by DTCG) and `hex` (for people); the build fails if they disagree.
- `$description` says when to use the token, and shows in the token lists. Leave it out until a purpose is agreed (see `docs/decisions/0006-*`).
- `$extensions.org.bigbluebutton` keeps what the code needs and a design tool does not: `cssVars` (the CSS variables a host page overrides, in lookup order), `colorsKey` (the token's place in the grouped `colors` object), `figma` (the token's names in the Figma file) and `internal` (the token is not exported; other tokens alias it).
- A CSS variable's last-resort fallback is set once, in an `internal` token under `color.base`, which the tokens that end in that variable alias instead of listing it in their own `cssVars`. The build fails when two tokens give the same variable different fallbacks.
- `$deprecated` keeps a renamed token as an alias of its replacement: the generated export gets a `@deprecated` JSDoc that names the replacement. For a color, the row in the token lists names it too.
