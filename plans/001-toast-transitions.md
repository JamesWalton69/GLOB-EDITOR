# 001 — Make toasts interruptible with transitions

- **Status**: TODO
- **Commit**: 89ce03a
- **Severity**: HIGH
- **Category**: Interruptibility / performance
- **Estimated scope**: 1 file, ~12 lines

## Problem

Toasts are added rapidly and can be triggered while a previous one is still animating. `src/App.css:481` uses a keyframe animation, which restarts from zero on every retrigger instead of retargeting from the current state.

```css
/* src/App.css:481 — current */
animation: toastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;

/* src/App.css:488-491 — current */
@keyframes toastIn {
  from { opacity: 0; transform: translateX(20px) scale(0.96); }
  to   { opacity: 1; transform: translateX(0) scale(1); }
}
```

## Target

```css
/* src/App.css target */
.toast {
  opacity: 1;
  transform: translateX(0) scale(1);
  transition: opacity 300ms var(--ease-out), transform 300ms var(--ease-out);

  @starting-style {
    opacity: 0;
    transform: translateX(20px) scale(0.96);
  }
}
```

Delete `@keyframes toastIn` and the `animation` declaration. Keep the existing `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` token from `src/theme-core.css:77`. Do not animate `scale(0)` — the entrance starts at `scale(0.96)`.

## Repo conventions to follow

- Tokens `--ease-out`, `--dur-micro`, `--dur-short`, `--dur-long` are defined in `src/theme-core.css:75-80`.
- `src/theme-core.css:302` already uses a transition on `transform` with `var(--dur-long) var(--ease-out)` — imitate that style.
- The command palette at `src/theme-core.css:230` deliberately has no open animation because it is keyboard-initiated; do not add one.

## Steps

1. In `src/App.css`, remove line 481 (`animation: toastIn …`) from `.toast`.
2. In `.toast`, add the settled state `opacity: 1; transform: translateX(0) scale(1);` and the two-property transition shown in Target.
3. Add the nested `@starting-style` block with `opacity: 0; transform: translateX(20px) scale(0.96);`.
4. Delete the `@keyframes toastIn` block at lines 488-491.
5. Leave `.toast.success/.error/.info` box-shadow declarations unchanged.

## Boundaries

- Do NOT change toast markup, message content, duration of auto-dismiss (3000 ms), or positioning.
- Do NOT touch `src/theme-core.css` toast overrides.
- Do NOT add dependencies.
- If `@starting-style` is unsupported in the target browser matrix, keep a `data-mounted` fallback rather than reintroducing keyframes.

## Verification

- **Mechanical**: `npm run lint` and `npm run build` pass.
- **Feel check**: trigger three toasts in quick succession; each must slide from the same right edge and retarget from its current position, never jump back to the start. In DevTools Animations panel, set playback to 10% and confirm opacity and transform move together with a strong ease-out.
- Toggle `prefers-reduced-motion: reduce` and confirm movement is dropped while opacity feedback remains.
- **Done when**: no `@keyframes toastIn` remains and rapid stacking never restarts the entrance.
