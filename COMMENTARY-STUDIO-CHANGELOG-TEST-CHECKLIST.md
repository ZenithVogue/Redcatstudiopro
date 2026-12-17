# Commentary Studio redesign

## Changelog

- Combined video upload and paste-link entry into a spacious two-tab source card. Upload supports drag and drop; link entry validates HTTP/HTTPS and renders the submitted URL as text. Switching source tabs clears the previous source and preview.
- Removed Generate Ideas from Commentary Studio while leaving Auto Studio unchanged. Removed the sidebar Create Account link and retained the header button.
- Added Video, Voice, Captions, and Logo settings tabs. Video settings include Auto/Original mode and persistent 16:9, 9:16, and 1:1 ratios. Voice, captions, photo logo, and watermark controls use Commentary-specific IDs, state, and persistence.
- Added responsive, theme-token-based styling for the right settings card, horizontal mobile tabs, and stacked narrow layouts. Empty logo thumbnails remain hidden until an image is loaded or restored.
- Kept the existing `/generate` route and multipart field conventions. Commentary adds `commentary_mode`; `ratio` uses the existing field. Pasted URLs remain preview-only because the current generation request expects the uploaded video in `visual`; no URL field or backend change was introduced.

## Verification completed

- `node --check script.js` and `git diff --check` pass.
- Managed-browser checks passed for Burmese/English switching, invalid-scheme rejection, valid HTTPS URL text rendering, source-switch clearing, ratio persistence, voice language filtering and volume control, caption visibility, watermark persistence, and dark-mode switching.
- No browser runtime errors appeared during the interaction checks.
- Earlier Playwright checks measured no horizontal overflow at 430, 390, or 360 px. The latest CSS changes preserve the stacked layout at tablet/mobile widths.

## Manual test checklist

- [ ] Confirm the sidebar Create Account link is absent and the header Create Account button remains.
- [ ] Confirm Language and Theme toggles still work; switch Burmese → English → Burmese and light → dark → light.
- [ ] In Commentary Studio, verify Upload Video and Paste Link are tabs within one card. Drag/drop a video, then switch tabs and confirm the source preview and input state clear.
- [ ] Enter an invalid URL scheme and confirm inline validation rejects it. Enter an HTTP/HTTPS URL, press Load, and confirm the preview displays the URL safely as text.
- [ ] Confirm Generate Ideas is absent in Commentary Studio and remains in Auto Studio.
- [ ] Open Video, Voice, Captions, and Logo tabs and verify the right panel aligns with the source card and scrolls independently on desktop.
- [ ] Change Auto/Original mode and each ratio. Reload and confirm mode and ratio persist; the default ratio on a clean browser is 16:9.
- [ ] In Voice, change language, search/filter voices, play a preview, and adjust speed and volume.
- [ ] In Captions, toggle captions and change text/font/color/outline/box/padding/position settings.
- [ ] In Logo, load a photo logo, change position/size/opacity, save, reload, and confirm it restores. Save a text watermark and confirm it restores.
- [ ] At 430 px, 390 px, and 360 px widths, confirm the right panel stacks below the source panel, tabs scroll horizontally, and the page has no horizontal overflow.
- [ ] Check light and dark themes for readable text, fields, borders, and controls. Confirm the browser console has no errors.
