# Manual Test Checklist

- [ ] Login and Register show the rendered app/sidebar/header behind a dimmed blurred overlay; card glow is visible and reduced-motion removes entrance animation.
- [ ] Auth pages have no language selector; theme icon changes the page theme; outside click does not close the dedicated route; Escape does not close it.
- [ ] Google button appears on both pages, shows loading on click, redirects to `/auth/google/login`, and displays a friendly error when returned with `auth=error`.
- [ ] At 1440, 1280, 1024, 834, 768, 430, 390, and 360px there is no horizontal page scroll, text overflow, or clipped controls across Dashboard, Auto Studio, Commentary Studio, Buy Credits, History, API Keys, Support, Profile, Login, and Register.
- [ ] Dashboard accepts up to 10 PNG/JPG/WebP images; skip/use, remove, up/down, drag reorder, AI order, undo, and reload persistence work.
- [ ] Dashboard export sends repeated `visuals` in current order and uses legacy `visual` only when needed; audio-first pacing remains even across actual audio duration.
- [ ] Captions drag with mouse and touch in Dashboard, Auto Studio, and Commentary Studio; they stay inside the preview, survive ratio changes/reload, and arrow/Shift+arrow keyboard movement works.
- [ ] Exported `captions_data` includes percentage position and backend renders it without title text; padding, Myanmar font, timing, style, and z-order remain correct.
- [ ] Auto Studio duration persists in `redcat.duration`; mode switching clears generated output while retaining voice/ratio/duration; ideas/scripts use endpoints and fall back gracefully.
- [ ] Photo logo and text watermark remain independent, draggable, persistent, simultaneous, and present in FormData/export.
- [ ] Speed preview playbackRate matches export speed and backend uses pitch-preserving `atempo`.
- [ ] Dark mode, `my/en` language toggle, theme toggle, existing routes/payloads, and Burmese Noto Sans Myanmar typography still work.
- [ ] Browser console has no new errors during upload, reorder, dragging, OAuth failure, export, ratio switching, and reload flows.
