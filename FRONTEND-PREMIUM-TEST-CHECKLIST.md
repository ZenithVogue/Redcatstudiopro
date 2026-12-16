# Premium Frontend Refresh — Manual Test Checklist

## Theme and language
- [ ] Theme icon toggle switches between light and dark on the app, login, and signup screens.
- [ ] Theme persists after reload under `redcat.theme`; with no saved preference, the OS color scheme is used.
- [ ] Language toggle switches Burmese/English and persists under `redcat.lang` after reload.
- [ ] All existing `data-en` / `data-mm` copy refreshes; language changes do not clear entered form values.
- [ ] Login and signup contain no language selector or language toggle.
- [ ] Both desktop sidebar toggles and mobile-header quick toggles expose the correct pressed state and accessible labels.

## Auth screens
- [ ] Login includes email, password visibility control, forgot-password helper, Create Account link, and placeholder auth status.
- [ ] Signup includes name, email, password and confirmation visibility controls, strength meter, required terms, and Login link.
- [ ] Invalid email, short password, mismatched confirmation, and unchecked terms display helpful errors and preserve entered values.
- [ ] Submit displays a disabled loading state and then the existing “not connected” message (authentication is not backed by an API yet).
- [ ] Theme, font fallback, focus ring, and autofill remain readable in both themes.

## App and responsive behavior
- [ ] Sidebar Create Account and header Create Account navigate to `signup.html`; Login navigates to `login.html`.
- [ ] Sidebar drawer/backdrop and tablet breakpoints still work.
- [ ] Check app at 430px, 390px, and 360px widths; no horizontal scrolling.
- [ ] Check login and signup at 430px, 390px, and 360px; cards fit with no horizontal scrolling.
- [ ] Controls have visible keyboard focus; reduced-motion preference disables nonessential motion.
- [ ] Existing dashboard, Auto Studio, video generation, API key, history, and profile flows continue to work; no backend routes or payloads were changed.
