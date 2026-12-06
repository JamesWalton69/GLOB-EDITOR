# 003 — Replace `transition: all` on item actions

- **Status**: TODO
- **Commit**: 89ce03a
- **Severity**: MEDIUM
- **Category**: Performance / cohesion
- **Estimated scope**: 1 file, 1 line

## Problem

`src/App.css:534` declares an unbounded transition even though `src/theme-core.css:181` later overrides it with exact properties. The stale declaration remains in source and will leak if import order changes.

```css
/* src/App.css:534 — current */
transition: all 0.12s ease;
```

## Target

```css
/* src/App.css target */
transition: background-color var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out);
```

Use the tokens already defined at `src/theme-core.css:75-80`: `--dur-micro: 120ms`, `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`. This matches the override at `src/theme-core.css:181` exactly.

## Repo conventions to follow

- `src/theme-core.css:181` is the exemplar:
  `.item-action-btn { transition: background-color var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out); }`
- Token names and values must be copied, not approximated.

## Steps

1. In `src/App.css`, replace `transition: all 0.12s ease;` with the two-property token-based declaration.
2. Do not change any other declaration in `.item-action-btn`.

## Boundaries

- Do NOT remove the later override in `src/theme-core.css`.
- Do NOT change hover/active colors or markup.
- Do NOT add dependencies.

## Verification

- **Mechanical**: `npm run lint`, `npm run build`; grep source for `transition: all` and confirm zero matches.
- **Feel check**: hover and press a rename/delete icon in the file explorer; only background and text color change, no geometry shift.
- **Done when**: no `transition: all` remains in `src/`.
