# Frontend changelog and manual test checklist

## Frontend changelog (15 bullets; judgment calls included)

- Added a Dashboard-only 10-image queue with skip toggles, drag ordering, touch-friendly up/down controls, removal, sequence badges, and clear cap/type errors; Auto Studio remains without this uploader.
- The ordering request sends audio duration, optional script context, and only included images as repeated `visuals`; if AI ordering fails, upload order remains unchanged and a localized notice explains the fallback.
- Skipped files remain in the queue but are excluded from ordering/export; successful ordering leaves skipped files at the end in their prior relative order so creator work is retained and skip status stays clear.
- Dashboard image drafts persist order/use state and compact data URLs; large images are reduced to at most 1200 px / JPEG quality 0.72 to reduce localStorage pressure, while original bytes are used during the current session.
- Added audio-duration feedback and an audio-first hint; AI ordering is offered only when usable audio duration and at least one included image exist because ordering without a timeline is ambiguous.
- Generate Ideas and Generate Script call the backend first; deterministic local suggestions/scripts remain an offline/network-failure fallback with a friendly notice.
- Auto Studio category mode sends the effective category as `content`, plus the reviewed generated script in an optional `script` field so narration matches what the creator reviewed; the title is sent only to `/generate-script` and remains UI-only for exports.
- Auto Studio speed, ratio, duration, captions, photo-logo and text-watermark values are sent through the existing `/generate-auto` form contract; no idea title is included.
- Caption payloads are serialized as an array of fully styled items (or an empty array when captions are disabled), matching the documented backend shape while keeping existing preview controls and defaults.
- Added caption background-opacity controls to both studios because export opacity was required but no existing control exposed it; 70% preserves the prior preview appearance.
- Dashboard overlay controls use existing values and stable defaults where position/font/color selectors are absent (`top-right` photo logo; `bottom-right`, auto-size, 50%, white text watermark).
- Auto Studio photo and text overlays remain independent; size sliders do not rewrite anchors, explicit dragging maps to the nearest supported export anchor, Reset returns each overlay to its own default anchor, and SVG logos rasterize to PNG in-browser before export for Pillow compatibility.
- The idea title can remain visible in the Auto Studio preview and read-only title field for creator context but is never added to captions, watermark text, or export form data.
- A brief Draft restored badge appears when persisted settings are found; uploaded audio is not persisted because file inputs cannot be restored safely, so the creator reselects it to resume timeline suggestions.
- Existing language, theme, preview, and responsive patterns are preserved; new visible copy uses the app's bilingual English/Burmese UI conventions and no frontend AI calls or runtime dependencies were added.

## Manual test checklist

### Auto Studio
- [ ] Script mode shows the script editor/title; category mode shows category/custom-category controls, ideas list, read-only title, and Generate Script. Switching clears generated video/download, ideas, and script preview while retaining voice, ratio, and duration.
- [ ] Duration options are ordered 60s, 3m, 5m, 8m, 10m, 15m; first visit defaults to 60s and changes survive reload.
- [ ] Entering a custom category deselects fixed categories; selecting a fixed category clears custom text. Verify category and duration reach `/generate-ideas`.
- [ ] Generate Ideas calls `/generate-ideas`, renders returned titles as selectable items, and selection fills the read-only title. Simulate failure and confirm localized offline fallback.
- [ ] Generate Script calls `/generate-script` with selected title/category/duration and fills the script preview. Simulate failure and confirm offline fallback.
- [ ] Confirm no Auto Studio Save Draft button and no Dashboard 10-image uploader appear in Auto Studio.
- [ ] Select 9:16 and 1:1; each preview remains centered at desktop and mobile widths.
- [ ] Change caption padding X/Y and background opacity; preview updates live and export serializes all caption style fields. Disable captions and verify no overlay is exported.
- [ ] Save each logo subsection; see the Saved toast, reload, and confirm photo/text, font, size, color, opacity, and positions restore independently.
- [ ] Choose center anchor and resize: overlay stays centered. Drag an overlay, export, verify its nearest matching anchor is sent; Reset returns to its default.
- [ ] Generate Auto Studio video and verify form includes mode/content/voice/ratio/duration/speed/reviewed script/caption/logo/watermark settings but no title; show AI-image loading state.
- [ ] Confirm generated preview plays at selected speed; title remains UI-only and absent from export fields and captions.

### Dashboard
- [ ] Add up to 10 PNG/JPG/WebP images; verify sequence badges, drag/up/down reorder, skip/use toggle, remove, and Clear All. An 11th image or unsupported type shows a clear error.
- [ ] Add images before audio and confirm audio-first hint. Add audio and verify duration appears and AI ordering becomes available.
- [ ] Click AI order; inspect `/order-visuals`, confirm thumbnails follow returned indices, then Undo restores prior order. Skipped images are not posted.
- [ ] Generate with selected images; inspect multipart form for one repeated `visuals` part per selected image in displayed order, no legacy `visual` part, and matching `speed`/`captions_data`.
- [ ] Reload with image drafts and verify order/use restore and Draft restored badge appears briefly. Reselect audio and verify duration/order controls refresh.
- [ ] Change speed to 1.5x and 0.75x; audio/video preview playbackRate follows the slider and matching `speed` reaches `/generate`.

### Shared regression
- [ ] Confirm caption JSON is an array and includes enabled/text/font size/text+outline colors/outline width/background toggle+color+opacity/radius/both paddings/position.
- [ ] Confirm title appears only in `/generate-script` input or UI preview; it is absent from `/generate` and `/generate-auto` export fields, captions, and watermark.
- [ ] Test Burmese and English UI, dark mode, and the ≤768px sidebar drawer; inspect browser console for errors.
- [ ] With the backend available, verify duration/pitch, captions, logo, watermark, and visuals in the actual MP4 against preview. These export checks require backend integration and are not certified by frontend-only static checks.
- [ ] Export PNG, JPG, and SVG photo logos from both Dashboard and Auto Studio; verify SVG conversion to PNG keeps transparency and no server-side ImageMagick dependency is needed.

## Multi-audio Dashboard additions

- Dashboard accepts up to 30 MP3, WAV, M4A, AAC, or OGG audio segments with drag/reorder and mobile-friendly arrow controls.
- Segment names/order metadata persist in `redcat.dashboardAudios`; bulk volume/speed persist in `redcat.audioBulk`.
- Bulk controls and optional per-segment overrides are sent as `volume`, `speed`, and `audio_overrides`; Auto Studio remains unchanged.

## Mobile menu and tablet responsive additions

- Added a phone-only sidebar drawer toggle with accessible bars/close icons, backdrop dismissal, Escape handling, focus trapping, focus return, and no persisted drawer state.
- Added phone reflow for the dashboard, horizontally scrolling tabs, stacked upload tiles, two-column logo positions, touch-sized controls, and stacked multi-audio rows.
- Added tablet-only responsive reflow for 768–1024px while keeping the fixed 280px sidebar and omitting the mobile menu toggle.

### Responsive manual checklist

- [ ] Phone below 768px: menu opens/closes, backdrop and Escape close it, `aria-expanded` changes, focus enters the drawer and returns to the toggle.
- [ ] Phone at 430px, 390px, and 360px: no horizontal scroll; dashboard, tabs, uploads, audio rows, and logo controls reflow correctly.
- [ ] Tablet at 768px, 834px, and 1024px: no sidebar toggle, fixed 280px sidebar, stacked dashboard when needed, and no horizontal scroll.
- [ ] Desktop above 1024px: sidebar and layout remain unchanged.
- [ ] Verify light/dark mode, reduced-motion behavior, and no browser console errors.

## API-key prompt removal

- Removed the Gemini API-key prompt banner and its add-key/dismiss controls from Auto Studio; no page renders a prompt banner asking users to add a key.
- Kept the sidebar `API Keys` item and API Keys page save, clear, test, and activation behavior unchanged.

### API-key prompt regression checklist

- [ ] Dashboard renders without a blue Gemini API-key banner, toast, or add-key prompt.
- [ ] Auto Studio renders without a blue Gemini API-key banner, toast, or add-key prompt.
- [ ] Other pages do not show an API-key add prompt; only the sidebar `API Keys` item exposes the settings page.
- [ ] API Keys page saves a key, shows Saved status, and subsequent AI/export requests include the saved key.
- [ ] API Keys page clear/test controls still work.

## Gemini and AssemblyAI provider cards

- Rebuilt the API Keys page from one `API_PROVIDERS` configuration array with always-visible, full-width Gemini and AssemblyAI key inputs.
- Each provider has independent masked state, eye toggle, status, purpose badge, official link, Save/Test/Clear controls, and bilingual help content.
- Both provider keys persist together in `redcat.apiKeys`; saving or clearing one preserves the other, and saved keys activate matching requests without reload.

### Provider-key regression checklist

- [ ] API Keys page shows Google Gemini and AssemblyAI cards with visible bordered inputs in light and dark modes.
- [ ] Eye buttons toggle password/text; saved values display only the last four characters while full values remain in `redcat.apiKeys`.
- [ ] Saving or clearing one provider leaves the other provider key intact and shows the 1.5-second Saved/Cleared confirmation.
- [ ] Gemini requests attach `gemini_api_key`; AssemblyAI verification uses `assemblyai_api_key`.

## Crop-to-fill label and switch polish

- Localized the Crop to Fill label so English shows only `Crop to Fill` and Burmese shows only `ဖြတ်တောက်မည်`.
- Added an explicit Myanmar-capable font stack for Burmese labels and a contained flex row with a consistent 40×22 switch.
- Preserved existing crop behavior, dark mode, language switching, responsive layout, and request payloads.

### Crop-to-fill regression checklist

- [ ] English shows only `Crop to Fill`; Burmese shows only `ဖြတ်တောက်မည်`.
- [ ] Burmese glyphs use Noto Sans Myanmar and match surrounding UI text.
- [ ] The switch is vertically centered and right-aligned inside the row.
- [ ] Checked, focus-visible, dark-mode, and reduced-width states remain readable.
- [ ] Below 600px the row remains one line with label ellipsis and no horizontal scroll.
- [ ] No console errors and crop behavior remains unchanged.


## Buy Credits payment flow

- Removed the THB currency option and made plan prices explicitly MMK.
- Added plan selection to a Burmese-first Payment page with KPay/WavePay selection, QR fallback/download, receipt preview, and multipart submission.
- Added `assets/payments/` placeholder documentation for merchant QR images.

### Payment manual checklist

- [ ] Each paid plan opens Payment with the correct plan, credits, and MMK amount.
- [ ] THB is absent from Buy Credits and no Thai payment option is shown.
- [ ] KPay and WavePay selection has a clear selected state.
- [ ] Missing QR assets show `QR မရှိသေးပါ`; supplied QR files display and download.
- [ ] Receipt preview, remove, type/10 MB validation, drag/drop, and disabled-until-attached submit work.
- [ ] Submit shows a pending success state and reference in `redcat.lastPaymentRef`.
- [ ] Burmese mode, dark mode, 430/390/360px widths, and console behavior remain usable.


## Design-system audit

- Added shared tokenized control geometry and focus states for buttons, tabs, inputs, and surfaces.
- Fixed Commentary Video Source tabs/link row, premium Load styling, voice-card alignment and metadata wrapping, logo position controls, ratio contrast, and API key input/action alignment.
- Added [`FRONTEND-DESIGN-AUDIT.md`](FRONTEND-DESIGN-AUDIT.md) with the audit findings and manual checklist.

## Commentary layout and ratio follow-up

- Moved Commentary Generate into a separate full-width primary action below the source card/video preview, while keeping Change Video as the secondary preview action.
- Kept Generate visibility synchronized with uploaded and linked video previews without changing generation behavior or payloads.
- Centered and equalized the three ratio buttons in Auto Studio and Commentary Studio with shared 44px controls, 10px gaps, and tokenized focus/active states.
- Added a responsive preview-center wrapper so Commentary 16:9, 9:16, and 1:1 previews stay centered inside the left column without changing their ratio dimensions.

### Commentary layout regression checklist

- [ ] Generate is full-width, 48px high, gradient-filled, and visually separated below the Commentary source card.
- [ ] Change Video remains inside the preview controls and never shares a row with Generate.
- [ ] Auto Studio and Commentary Studio ratio buttons are centered, equal width, readable in both themes, and do not cause horizontal scrolling at 430/390/360px.
- [ ] Commentary 9:16 and 1:1 preview boxes have equal left/right space in light/dark mode and remain contained on mobile.


## Gemini verification and Commentary/Dashboard layout follow-up

- Kept optional provider keys local to this browser, prevented focusing an unchanged masked Gemini key from accidentally replacing the saved value, and handled browser storage failures visibly.
- Localized verification outcomes without displaying raw backend error details; quota, invalid-key, and network failures receive concise bilingual guidance.
- Kept Gemini-key forwarding limited to matching AI requests and verification; ordinary export, TTS, and visual-to-GIF requests do not receive the key.
- Left-aligned Commentary mode and ratio controls, provided equal-width ratio buttons with readable active/focus states, and centered the Dashboard preview at every supported ratio with responsive containment.

### Follow-up regression checklist

- [ ] Saving without editing the masked saved Gemini key preserves the existing value; replacement requires typing a new value, and clear removes only that provider's key.
- [ ] Valid, invalid, quota-limited, and network-failure verification responses show safe, localized messages and never echo a key or raw backend exception.
- [ ] Only `/generate-ideas`, `/generate-script`, `/generate-auto`, `/order-visuals`, and `/verify-api-key` receive the optional Gemini key; `/generate`, `/tts`, and `/visual-to-gif` do not.
- [ ] Commentary mode and ratio controls align to the left; active ratio text is white on the red active background and keyboard focus is visible.
- [ ] Dashboard 16:9, 9:16, and 1:1 preview boxes are horizontally centered and contained on mobile without horizontal scrolling.
- [ ] Existing Commentary mode, language, theme, and responsive behavior remain intact; GIF-conversion failure copy still recommends Loop in English and Burmese.


## Profile dashboard redesign

- Replaced the old Profile panel with a responsive account dashboard, including a profile hero, summary, four usage cards, 8/4 plan and account details cards, activity empty state, quick links, and a danger zone.
- Added English/Myanmar Profile translations using `data-i18n`; plan and usage counts use the existing local `RedCatPlanUsage` data source.
- Added browser-local profile editing and an honest deletion confirmation that routes to Support because account deletion and authentication are not connected. No backend routes or payloads changed.

### Profile manual checklist

- [ ] Hero shows a 72px initials avatar with gradient ring, name, email, plan pill/crown, available member-since date, Edit Profile, and small outline Log out; verify logout retains its existing mock behavior.
- [ ] Four stat cards form four columns on desktop, two on tablet, and one on phone; counts match the existing local plan/usage source.
- [ ] Plan and usage card displays the current plan, available renewal date, dynamic local export counts, and accurately labeled sample credits; upgrade and buy links navigate to Buy Credits.
- [ ] Account Details shows email, current MY/EN language, member date when available, and the truthful password-change notice; profile edits save only in this browser.
- [ ] Recent Activity shows the friendly empty state rather than sample History records; History and create-video actions navigate to their existing sections.
- [ ] Quick links open API Keys, History, Buy Credits, and Support; internal navigation stays within the existing SPA sections.
- [ ] Delete Account opens the confirmation dialog, accurately states that deletion is not connected, and routes to Support without claiming deletion succeeded.
- [ ] Switch MY/EN and light/dark modes; new visible text remains translated and all cards, dialogs, progress bars, borders, and text remain readable.
- [ ] At 430px, 390px, and 360px widths, Profile has no horizontal overflow; phone layout stacks content and every interactive target is at least 44px high.
- [ ] Check visible keyboard focus rings, dialog open/cancel/close behavior, and browser console for errors; verify no backend route or payload changes.
