# Frontend design audit and manual test checklist

## Audit findings

- `style.css` `.commentary-source-tabs`, `.commentary-source-tab`, `.commentary-link-row`, `.commentary-paste-button`, and `.commentary-load-button`: mixed legacy sizing, grid-based link layout, and gold Load styling caused inconsistent source controls and poor dark-mode contrast.
- `style.css` `.voice-option`, `.voice-option-description`, `.voice-preview-button-small`, and generated voice-card selectors: descriptions were single-line ellipsized and avatar/play controls were inconsistently sized and aligned.
- `style.css` `#auto-studio .logo-position-button` and `.logo-position-row`: small raw-looking controls and narrow five-column layout reduced readability and active-state clarity.
- `style.css` `.ratio-group .btn-option` and `.commentary-ratio-group .btn-option.active`: active ratio used a dark primary-text token on a red background.
- `index.html` Commentary Studio preview actions: Generate shared a row with Change Video, making its relationship to the video preview unclear.
- `index.html` and `style.css` Commentary preview: narrow 9:16 and 1:1 previews lacked a centering wrapper and could anchor to the left edge of the column.
- `script.js` `renderApiProviderCards()` and `style.css` `.api-key-input-row`: the eye toggle was a sibling outside the input, with mismatched action geometry and weak helper/status styling.
- Shared button, tab, input, focus, token, and responsive layers were duplicated across late CSS sections, so component states were not consistently theme-aware.

## Manual test checklist

- [ ] Video Source tabs are equal-width, 44px high, readable, and focused correctly in light/dark mode.
- [ ] Paste-link row stays aligned: icon input, 44px paste button, and primary Load button.
- [ ] Voice cards keep avatars and play buttons aligned; Myanmar metadata is not awkwardly truncated.
- [ ] Logo position controls form five columns on desktop/tablet and two columns on phones, with a clear active state.
- [ ] Ratio active state uses white text on the primary gradient; inactive controls remain readable.
- [ ] Commentary Generate is a separate full-width 48px primary action below the source card/video preview; Change Video remains a secondary preview action.
- [ ] Auto Studio and Commentary Studio ratio groups are centered, equal-width, and separated by a 10px gap at desktop and phone widths.
- [ ] Commentary 16:9, 9:16, and 1:1 preview boxes remain centered with equal side space and no mobile overflow.
- [ ] API eye control is inside the input; Save/Test/Trash share 44px height and 10px radius.
- [ ] Shared buttons, tabs, inputs, toggles, badges, and focus states remain consistent across Dashboard, Auto Studio, Commentary Studio, Buy Credits, History, API Keys, Profile, and Auth.
- [ ] Dark mode has readable labels, helper text, placeholders, disabled states, and active controls.
- [ ] Burmese mode uses Noto Sans Myanmar and no newly changed label mixes languages.
- [ ] At 430px, 390px, and 360px widths there is no horizontal scroll and touch targets remain usable.
- [ ] Reduced-motion mode suppresses lift/transition effects.
- [ ] No console errors or broken JS selectors.
