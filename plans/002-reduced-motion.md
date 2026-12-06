# 002 — Keep feedback in reduced motion

- **Status**: TODO
- **Commit**: 89ce03a
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file, ~14 lines

## Problem

`src/base.css:25` reduces every animation and transition to `0.01ms`, which removes opacity and color feedback along with movement. Reduced motion should remove position/transform changes, not all comprehension cues.

```css
/* src/base.css:25 — current */
@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }
```

## Target

```css
/* src/base.css target */
@media (prefers-reduced-motion: reduce) {
  *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
  .btn-primary, .btn-secondary, .btn-icon, .glp-btn, .glp-nav-signin,
  .tab, .cmd-item, .explorer-item, .context-menu-item, .search-result,
  .settings-toggle, .lp-field {
    transition: background-color 120ms ease, color 120ms ease,
                border-color 120ms ease, opacity 120ms ease !important;
  }
  .glp-shot, .glp-stage-card, .welcome-stack span, .welcome-icon {
    transform: none !important;
    transition: none !important;
  }
}
```

Keep `animation-duration: 0.01ms` for spinners and the tagline reveal (movement is removed); retain 120ms `ease` opacity/color feedback on controls.

## Repo conventions to follow

- The existing reduced-motion block is the only one (`src/base.css:25`); edit it in place.
- Easing tokens live at `src/theme-core.css:75-80`; `ease` is the documented choice for hover/color changes.
- Press feedback uses `scale(0.96)`/`scale(0.97)` in `src/theme-core.css:105-121` — these are the transforms to drop in reduced motion.

## Steps

1. Replace the one-line rule at `src/base.css:25` with the multi-line block in Target.
2. Remove `transition-duration: 0.01ms !important` from the universal selector.
3. Add the control-specific transition list with `120ms ease`.
4. Add the transform reset for the 3D stage and welcome stack.
5. Leave `src/components/LandingPage.jsx:35` early-return for the word reveal unchanged.

## Boundaries

- Do NOT disable reduced motion entirely; do not set `transition: none` globally.
- Do NOT change markup, component state, or add hooks such as `useReducedMotion`.
- Do NOT touch `src/mobile.css` hover resets.
- If selectors drift from this commit, STOP and report.

## Verification

- **Mechanical**: `npm run lint` and `npm run build` pass.
- **Feel check**: enable `prefers-reduced-motion: reduce` in DevTools Rendering, then hover/press a button and open a toast: color/opacity must still fade over 120ms, but no element translates or scales. The 3D hero cards must be flat.
- **Done when**: reduced motion no longer sets a global `transition-duration`, and controls still show color feedback.
