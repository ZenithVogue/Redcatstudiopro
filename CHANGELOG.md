# Red Cat Studio Frontend Changelog

- Rebuilt Login and Register as fixed blurred app-overlay routes with glowing cards, responsive phone padding, theme icon, and no auth-page language selector.
- Added shared Google OAuth redirect/loading/error behavior and inline official Google G mark.
- Added Dashboard multi-image upload state (up to 10), skip/use, reorder, drag reorder, AI-order endpoint, undo, persistence, and repeated `visuals` export fields with legacy `visual` fallback.
- Wired Auto Studio ideas and scripts to backend endpoints with loading/error states; backend fallback remains authoritative when Gemini is unavailable.
- Added persistent percentage caption dragging for Dashboard, Auto Studio, and Commentary Studio, including pointer capture, resize restoration, clamping, and keyboard movement.
- Preserved `position` while also exporting direct `x`/`y` percentage fields for compatibility with older and newer backends.
- Added targeted overflow protections: zero-width flex/grid children, wrapping, horizontal tab scrolling, stacked columns below 1024px, and 40px icon controls.
- Judgment call: auth uses full-page dedicated overlays with an iframe app underlay so existing SPA markup and routes remain untouched.
- Judgment call: Google OAuth uses a redirect flow rather than a popup to avoid popup blockers and keeps secrets exclusively server-side.

## 2026-12-19 — Studio cohesion and interaction fixes
- Added ratio-aware caption persistence/export, active-frame pointer/touch clamping, position presets, and clean focus treatment.
- Added Auto Studio temporary non-exported preview stage, Commentary caption availability guards, shared segmented ratio behavior, and centered portrait/square previews.
- Matched Auto voice filtering to the language-locked voice model used by Commentary, including search/filter controls.
- Added live rounded-corner controls for Auto and Commentary photo logos and serialized `logo_corner_radius` export data.
- Corrected API-key eye visibility semantics and accessible labels/tooltips.
