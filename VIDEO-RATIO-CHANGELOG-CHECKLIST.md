# Video Ratio control update

## Changelog

- Unified Dashboard, Auto Studio, and Commentary Studio on the same labeled ratio-control markup with native buttons and synchronized `aria-pressed` states.
- Added one shared style for equal-width 44px buttons, 10px gaps and corners, token-based inactive colors, a high-contrast active gradient, and visible keyboard focus.
- Kept Commentary Studio’s existing saved-ratio behavior scoped to Commentary. Backend routes and request payloads are unchanged.

## Verification completed

- `node --check script.js` and `git diff --check` passed.
- HTML structure check confirmed three shared controls, the English and Burmese labels, all three ratios, and one initially pressed option per group.
- Browser checks confirmed left-aligned labels, 44px button heights, 10px corners, 600 font weight, white active text on the gradient, 2px focus rings, `aria-pressed` updates, ratio preview changes, and no interaction-time errors in either theme or language. One unrelated page-load 404 for `assets/payments/kpay-qr.png` was observed.
- Chromium screenshot at 375px width confirmed the Dashboard ratio buttons fit without horizontal scrolling.

## Manual checklist

- [ ] In Dashboard, Auto Studio, and Commentary Studio, compare the label above the buttons and confirm the group is left-aligned.
- [ ] Select 16:9, 9:16, and 1:1 in each section; confirm equal-width buttons, 44px height, 10px radius, 10px gap, centered text, and a legible white active label.
- [ ] Switch between English and Burmese; confirm “Video Ratio” / “ဗီဒီယို အချိုး” and the matching accessible group name.
- [ ] Repeat in light and dark themes; confirm active and inactive states remain readable.
- [ ] Use Tab and Enter/Space to operate each button; confirm the focus ring and selected state.
- [ ] Check at phone widths below 768px; confirm all three buttons fit without horizontal scrolling.
- [ ] In Commentary Studio, reload after selecting a ratio and confirm the existing saved selection is restored.
- [ ] Check the browser console for errors and confirm unrelated controls are unchanged.
