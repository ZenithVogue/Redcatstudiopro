# Dark-mode readability fix

## Changelog

- Added `design-tokens.css` with paired light and dark values for the required UI color tokens: `--color-bg`, `--color-surface-1/2/3`, `--color-text`, `--color-text-muted`, `--color-text-subtle`, `--color-border`, `--color-border-strong`, `--color-primary`, `--color-primary-hover`, `--color-primary-text`, `--color-primary-button`, `--color-accent`, `--color-danger`, `--color-success`, `--color-warning`, `--color-info`, `--color-input-bg`, `--color-input-text`, `--color-input-placeholder`, `--color-label`, `--color-heading`, and `--color-helper`. Existing legacy variables are mapped to these values for compatibility; the light input surface remains `#f8fafc`.
- Added explicit light/dark native `color-scheme` behavior and token-backed foreground/background rules for text inputs, textareas, selects, options, placeholders, and disabled inputs. Added readable token-based heading, label, helper, and filename colors for the screenshot-reported Dashboard controls and API helpers.
- Replaced fixed red/green/purple text colors in `.dashboard-visual-error`, `.api-status-pill.invalid`, `.api-status-pill.saved`, `.dashboard-visual-loop[aria-pressed="true"]`, `.api-optional-badge`, `.auth-message`, and auth invalid-field borders with semantic tokens. Original brand red/gradient and accent purple remain intact; primary-colored text now uses a contrast-safe text token, and selected option buttons use a deeper red with white labels.
- Replaced the chat UI's fixed inline bubble colors in `script.js` with `.chat-message-*` classes using theme surfaces and text tokens. Remaining `element.style.color` / `backgroundColor` writes are user-selected caption/watermark colors or computed media-preview opacity, not fixed UI text colors.
- Loaded the shared token stylesheet after the legacy stylesheet on `index.html`, `login.html`, and `signup.html` so the SPA and auth routes use the same values.

## Contrast and verification

Contrast ratios were calculated from the token hex colors using the WCAG relative-luminance formula. Key pair results: dark body text on the dark app background **16.96:1**; dark muted/helper text on the dark card surface **9.28:1**; dark placeholder text on the dark input surface **8.59:1**; dark labels on the dark card surface **10.88:1**; light body text on the light background **15.45:1**; light helper text on white **5.43:1**; light placeholder text on its actual `#f8fafc` input surface **4.89:1**; light primary text on the app surface **6.2:1**; dark primary text on a dark card **6.1:1**; and white text on the selected-option red **6.5:1**. These exceed 4.5:1 for normal text. Large text has greater contrast than the 3:1 threshold.

Browser smoke checks were run on the Dashboard, Auto Studio, API Keys, and login route. Dark-mode computed text colors used the dark tokens; input and placeholder colors were checked on login and signup; Auto Studio and API Keys text/input colors were checked in both schemes; and the rendered dark Dashboard, Auto Studio, API Keys, and login views were visually inspected. The initial light Dashboard and auth renders were also inspected. `node --check script.js` passed, required token pairs and stylesheet links were checked, and no console/runtime errors were reported during these checks.

## Manual test checklist

- [ ] **Dashboard — dark:** verify Crop to Fill and helper copy, Platform Preview title and all four platform buttons, Media Uploads and Clear All, both upload-box headings and file-format hints, Audio segments title/filename/duration, the per-segment title input, Audio settings helper, Volume/Speed labels and readouts, and Visual timeline/Audio duration. Confirm no black or dark-gray text on dark surfaces.
- [ ] **Dashboard — light:** repeat the same elements and confirm the existing light appearance is preserved.
- [ ] **Auto Studio — both themes:** inspect headings, labels, textareas, placeholders, duration/aspect controls, logo settings, and any helper/notice text.
- [ ] **API Keys — both themes:** inspect provider headings, optional/status badges, provider links, password fields and placeholders, helper/security notes, details/summary text, and action buttons.
- [ ] **Login and Signup — both themes:** inspect title and intro, labels, email/password fields, placeholders, password visibility controls, validation/error/success messages, and buttons.
- [ ] **Form states — both themes:** test focused and disabled text inputs, textarea, selects/options, checkboxes, sliders, and file/color controls; confirm placeholders and disabled text remain legible and native controls follow the active scheme.
- [ ] **Behavior/regressions:** toggle light ↔ dark and reload to check persistence; check buttons, cards, toggles, upload interactions, API-key visibility, and auth links; confirm there are no browser console errors.
