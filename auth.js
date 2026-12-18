const GOOGLE_AUTH_URL = "https://redcatpro-backend.onrender.com/auth/google/login";
function authText(en, my) { return document.documentElement.lang === "en" ? en : my; }
window.authText = authText;
function applyAuthLanguage() {
  const english = localStorage.getItem("redcat-language") === "en";
  document.documentElement.lang = english ? "en" : "my";
  document.querySelectorAll("[data-en][data-mm]").forEach((el) => { if (el.children.length === 0) el.textContent = english ? el.dataset.en : el.dataset.mm; });
}
function toggleAuthTheme() { document.body.classList.toggle("dark-mode"); try { localStorage.setItem("redcat-theme", document.body.classList.contains("dark-mode") ? "dark" : "light"); } catch (_) {} }
function startGoogleAuth() {
  const button = document.getElementById("google-auth-button"); if (!button) return;
  button.disabled = true; button.classList.add("is-loading"); button.querySelector("span").textContent = authText("Connecting…", "ချိတ်ဆက်နေသည်…");
  window.location.assign(GOOGLE_AUTH_URL);
}
document.addEventListener("DOMContentLoaded", () => { applyAuthLanguage(); if (localStorage.getItem("redcat-theme") === "dark") document.body.classList.add("dark-mode"); const params = new URLSearchParams(location.search); if (params.get("auth") === "error") document.getElementById("auth-message").textContent = authText("Google sign-in failed. Please try again.", "Google ဖြင့် ဝင်ရောက်မှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။"); });
