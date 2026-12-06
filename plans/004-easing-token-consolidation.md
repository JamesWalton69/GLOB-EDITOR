# 004 — Consolidate easing tokens

- **Status**: TODO
- **Commit**: 89ce03a
- **Severity**: LOW
- **Category**: Cohesion & tokens
- **Estimated scope**: 3 files, ~8 lines

## Problem

Two `:root` blocks define conflicting `--ease-out` and `--ease-in-out` tokens, and settings controls hardcode a third curve. Near-identical curves drift and make motion inconsistent across surfaces.

```css
/* src/tokens.css:7 — current */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);

/* src/theme-core.css:77-78 — current */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);

/* src/App.css:278,296 — current */
transition: background 0.25s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
```

## Target

Single source of truth at `src/theme-core.css:75-80` with the AUDIT.md values:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
--dur-micro: 120ms;
--dur-short: 180ms;
--dur-long: 320ms;
```

In `src/tokens.css:7`, replace the two conflicting values with the same exact curves, keeping `--ease-in` as-is because no UI animation uses it. In `src/App.css:278` and `:296`, replace the hardcoded curve with `var(--ease-out)` and keep `0.25s` (inside the 150-250ms toggle budget).

## Repo conventions to follow

- `src/theme-core.css:75-80` is the canonical token block; it is imported last in `src/main.jsx`.
- `src/theme-core.css:107` is the exemplar: `transition: transform var(--dur-micro) var(--ease-out), background-color var(--dur-short) var(--ease-out);`

## Steps

1. Add `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);` to `src/theme-core.css:78`.
2. In `src/tokens.css:7`, set `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);` and `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);`.
3. In `src/App.css:278`, replace the hardcoded curve with `var(--ease-out)`.
4. In `src/App.css:296`, replace the hardcoded curve with `var(--ease-out)`.
5. Grep for `cubic-bezier(0.4, 0, 0.2, 1)` and confirm no UI transition still uses it.

## Boundaries

- Do NOT change any duration value except through existing tokens.
- Do NOT touch layout, color, or markup.
- Do NOT remove `--ease-in` from `src/tokens.css`.
- Do NOT add dependencies.

## Verification

- **Mechanical**: `npm run lint`, `npm run build`; grep confirms a single definition of each curve in `:root` blocks.
- **Feel check**: toggle Word Wrap and Minimap in Settings, and switch an editor theme; each must settle with the same strong ease-out as buttons elsewhere.
- **Done when**: no hardcoded `cubic-bezier(0.4, 0, 0.2, 1)` remains in a transition declaration.
