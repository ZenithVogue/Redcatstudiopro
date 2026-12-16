(() => {
  const LANG_KEY = "redcat.lang";
  const THEME_KEY = "redcat.theme";
  const legacyThemeKey = "redcat-theme";

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || localStorage.getItem("redcat-language") || "my"; }
    catch (_) { return "my"; }
  }

  function applyLanguage(language) {
    const lang = language === "en" ? "en" : "my";
    const locale = lang === "en" ? "en" : "mm";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-mm]").forEach((element) => {
      const english = element.getAttribute("data-en") || "";
      const burmese = element.getAttribute("data-mm") || "";
      if (!["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName) && element.children.length === 0) {
        element.textContent = locale === "en" ? english : burmese;
      }
      const placeholder = element.getAttribute(`data-${locale}-placeholder`);
      if (placeholder !== null) element.setAttribute("placeholder", placeholder);
      const ariaLabel = element.getAttribute(`data-${locale}-aria-label`);
      if (ariaLabel !== null) element.setAttribute("aria-label", ariaLabel);
    });
    document.title = document.querySelector("title")?.textContent || document.title;
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
  }

  function setTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    document.querySelectorAll(".theme-icon-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", getLang() === "en" ? (dark ? "Switch to light theme" : "Switch to dark theme") : (dark ? "အလင်းရောင် အပြင်အဆင်သို့ ပြောင်းရန်" : "အမှောင် အပြင်အဆင်သို့ ပြောင်းရန်"));
    });
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (_) {}
  }

  function passwordStrength(value) {
    if (!value) return 0;
    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
    if (/\d|[^A-Za-z0-9]/.test(value)) score += 1;
    return Math.max(1, score);
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(getLang());
    const dark = document.body.classList.contains("dark-mode");
    document.querySelectorAll(".theme-icon-toggle").forEach((button) => button.setAttribute("aria-pressed", String(dark)));
    document.addEventListener("click", (event) => {
      const themeButton = event.target.closest(".theme-icon-toggle");
      if (themeButton) setTheme(!document.body.classList.contains("dark-mode"));
      const passwordButton = event.target.closest("[data-password-toggle]");
      if (passwordButton) {
        const input = document.getElementById(passwordButton.dataset.passwordToggle);
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        passwordButton.innerHTML = `<i class="fa-regular fa-eye${show ? "-slash" : ""}" aria-hidden="true"></i>`;
        passwordButton.setAttribute("aria-label", getLang() === "en" ? (show ? "Hide password" : "Show password") : (show ? "စကားဝှက်ဖျောက်ရန်" : "စကားဝှက်ပြရန်"));
      }
      if (event.target.closest("#forgot-password")) {
        event.preventDefault();
        const message = document.getElementById("login-message");
        if (message) {
          message.classList.remove("success");
          message.textContent = getLang() === "en" ? "Password reset is not connected yet." : "စကားဝှက်ပြန်သတ်မှတ်မှုကို မချိတ်ဆက်ရသေးပါ။";
        }
      }
    });

    const password = document.getElementById("signup-password");
    const strength = document.getElementById("password-strength");
    const strengthLabel = document.getElementById("password-strength-label");
    password?.addEventListener("input", () => {
      const level = passwordStrength(password.value);
      strength?.setAttribute("data-level", String(level));
      if (strengthLabel) strengthLabel.textContent = getLang() === "en"
        ? ["Use at least 8 characters.", "Weak", "Good", "Strong"][level]
        : ["အနည်းဆုံး စာလုံး ၈ လုံး အသုံးပြုပါ။", "အားနည်း", "ကောင်းသည်", "အားကောင်းသည်"][level];
    });

    document.querySelectorAll(".auth-form").forEach((form) => form.addEventListener("submit", (event) => {
      event.preventDefault();
      const signup = form.id === "signup-form";
      const message = document.getElementById(signup ? "signup-message" : "login-message");
      const submit = form.querySelector(".auth-submit");
      const passwordInput = document.getElementById(signup ? "signup-password" : "login-password");
      const email = document.getElementById(signup ? "signup-email" : "login-email");
      let error = "";
      if (!email?.validity.valid) error = getLang() === "en" ? "Enter a valid email address." : "မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပါ။";
      else if (!passwordInput?.value || (signup && passwordInput.value.length < 8)) error = getLang() === "en" ? "Use a password with at least 8 characters." : "အနည်းဆုံး စာလုံး ၈ လုံးပါသော စကားဝှက် အသုံးပြုပါ။";
      else if (signup && passwordInput.value !== document.getElementById("signup-confirm-password")?.value) error = getLang() === "en" ? "The passwords do not match." : "စကားဝှက်များ မတူညီပါ။";
      else if (signup && !document.getElementById("signup-terms")?.checked) error = getLang() === "en" ? "Please accept the terms to continue." : "ဆက်လက်ရန် စည်းကမ်းချက်များကို သဘောတူပါ။";
      if (error) {
        if (message) { message.classList.remove("success"); message.textContent = error; }
        const invalid = !email?.validity.valid ? email : signup && passwordInput.value !== document.getElementById("signup-confirm-password")?.value ? document.getElementById("signup-confirm-password") : null;
        invalid?.classList.add("is-invalid");
        invalid?.addEventListener("input", () => invalid.classList.remove("is-invalid"), { once: true });
        return;
      }
      if (!submit) return;
      const previous = submit.innerHTML;
      document.body.classList.add("auth-loading");
      submit.disabled = true;
      submit.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span>${getLang() === "en" ? "Please wait…" : "ခဏစောင့်ပါ…"}</span>`;
      window.setTimeout(() => {
        document.body.classList.remove("auth-loading");
        submit.disabled = false;
        submit.innerHTML = previous;
        if (message) {
          message.classList.remove("success");
          message.textContent = signup
            ? (getLang() === "en" ? "Account creation is not connected yet." : "အကောင့်ဖွင့်စနစ်ကို မချိတ်ဆက်ရသေးပါ။")
            : (getLang() === "en" ? "Authentication is not connected yet." : "အကောင့်ဝင်စနစ်ကို မချိတ်ဆက်ရသေးပါ။");
        }
      }, 420);
    }));
  });
})();
