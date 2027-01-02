// ================== English / Burmese UI localization ==================
const LANGUAGE_STORAGE_KEY = "redcat.lang";

function getUiLanguage() {
  try { return (localStorage.getItem(LANGUAGE_STORAGE_KEY) || localStorage.getItem("redcat-language")) === "en" ? "en" : "my"; }
  catch (_) { return "my"; }
}

function uiText(english, burmese) {
  return getUiLanguage() === "en" ? english : burmese;
}

function changeLanguage(lang) {
  const language = lang === "en" ? "en" : "my";
  const attributeLanguage = language === "en" ? "en" : "mm";
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-mm]").forEach((element) => {
    const english = element.getAttribute("data-en") || "";
    const burmese = element.getAttribute("data-mm") || "";
    const translated = attributeLanguage === "en" ? english : burmese;
    const placeholder = element.getAttribute(`data-${attributeLanguage}-placeholder`);
    const ariaLabel = element.getAttribute(`data-${attributeLanguage}-aria-label`);
    if (placeholder !== null) element.setAttribute("placeholder", placeholder);
    if (ariaLabel !== null) element.setAttribute("aria-label", ariaLabel);

    // Only replace standalone text when it matches one of the translations.
    // This keeps icon-only buttons, nested markup, and their event handlers intact.
    const tag = element.tagName;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
    if (tag === "OPTION" || tag === "TITLE" || element.children.length === 0) {
      const currentText = (element.innerText || element.textContent || "").trim();
      if (tag === "OPTION" || tag === "TITLE" || currentText === english || currentText === burmese) {
        // Language switching changes text only; layout and inline styles stay untouched.
        element.innerText = translated;
      }
    }
  });

  try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch (_) {}
  document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  if (typeof applyAutoStudioTranslations === "function") applyAutoStudioTranslations();
  if (typeof renderAutoStudioScriptStyles === "function") renderAutoStudioScriptStyles();
  if (typeof applyProfileTranslations === "function") applyProfileTranslations();
  const selector = document.getElementById("voice-lang-select");
  if (selector && selector.value !== language) selector.value = language;
  if (typeof refreshVoicePanels === "function") refreshVoicePanels();
  if (typeof refreshPlanUsageUI === "function") refreshPlanUsageUI();
  if (typeof renderDashboardVisuals === "function") renderDashboardVisuals();
  if (typeof renderCaptionPreviews === "function") renderCaptionPreviews();
  if (typeof refreshVoiceControlAvailability === "function") refreshVoiceControlAvailability();
}

document.addEventListener("DOMContentLoaded", function () {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle && !themeToggle.checked) document.body.classList.add("dark-mode");
  themeToggle?.addEventListener("change", () => {
    if (themeToggle.checked) document.body.classList.remove("dark-mode");
    else document.body.classList.add("dark-mode");
  });

  // Nav Menu & Page Switching
  const navItems = document.querySelectorAll(".nav-menu li");
  const pages = document.querySelectorAll(".page-section");
  navItems.forEach((item) => {
    item.addEventListener("click", function () {
      navItems.forEach((nav) => nav.classList.remove("active"));
      this.classList.add("active");
      pages.forEach((page) => page.classList.remove("active"));
      const targetId = this.getAttribute("data-target");
      const targetPage = document.getElementById(targetId);
      if (targetPage) targetPage.classList.add("active");
    });
  });

  // Button Group Toggle
  document.querySelectorAll(".btn-group").forEach((group) => {
    group.querySelectorAll(".btn-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        group
          .querySelectorAll(".btn-option")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  });

  // Login/Logout Mock Logic
  const btnLogin = document.getElementById("btn-login");
  const userCredits = document.getElementById("user-credits");

  btnLogin.addEventListener("click", () => {
    // Login ဝင်လိုက်တဲ့ ပုံစံ ပြောင်းမယ်
    btnLogin.style.display = "none";
    userCredits.style.display = "flex";
  });

  const btnLogout = document.querySelector("#profile .btn-login");
  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      userCredits.style.display = "none";
      btnLogin.style.display = "block";
      // Profile မှ ထွက်ပြီး Dashboard ကို ပြောင်းမယ်
      document.querySelector('[data-target="dashboard"]').click();
    });
  }
});

// ====================== GIF / Image Preview Function ======================
document.addEventListener("DOMContentLoaded", function () {
  // 1. Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle && !themeToggle.checked) document.body.classList.add("dark-mode");
  themeToggle?.addEventListener("change", () => {
    if (themeToggle.checked) document.body.classList.remove("dark-mode");
    else document.body.classList.add("dark-mode");
  });

  // 2. Left Nav Menu Switching
  const navItems = document.querySelectorAll(".nav-menu li");
  const pages = document.querySelectorAll(".page-section");
  navItems.forEach((item) => {
    item.addEventListener("click", function () {
      navItems.forEach((nav) => nav.classList.remove("active"));
      this.classList.add("active");
      pages.forEach((page) => page.classList.remove("active"));
      const targetId = this.getAttribute("data-target");
      const targetPage = document.getElementById(targetId);
      if (targetPage) targetPage.classList.add("active");
    });
  });

  // 3. Button Group Toggle (Ratio, Quality)
  document.querySelectorAll(".btn-group").forEach((group) => {
    group.querySelectorAll(".btn-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        group
          .querySelectorAll(".btn-option")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (group.closest("#commentary-studio") && group.classList.contains("video-ratio-group")) {
          try { localStorage.setItem("redcat.commentaryRatio", btn.dataset.ratio); } catch (_) {}
          group.querySelectorAll(".btn-option").forEach((item) => item.setAttribute("aria-pressed", String(item === btn)));
        }
      });
    });
  });

  // 4. RIGHT SIDEBAR TABS LOGIC (အသစ်ထည့်ထားသည်)
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      // နှိပ်လိုက်တဲ့ Tab ရဲ့ Container (Card) ကို ရှာမယ်
      const card = this.closest(".card");

      // အဲဒီ Card ထဲက Tab အားလုံးကို ပိတ်မယ်
      card
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      card
        .querySelectorAll(".tab-pane")
        .forEach((p) => p.classList.remove("active"));

      // နှိပ်လိုက်တဲ့ Tab ကို ဖွင့်မယ်
      this.classList.add("active");
      const targetId = this.getAttribute("data-tab");
      card.querySelector(`#${targetId}`).classList.add("active");
    });
  });

  // 5. Login/Logout Mock Logic
  const btnLogin = document.getElementById("btn-login");
  const userCredits = document.getElementById("user-credits");
  if (btnLogin && userCredits) {
    btnLogin.addEventListener("click", () => {
      btnLogin.style.display = "none";
      userCredits.style.display = "flex";
    });
    const btnLogout = document.querySelector("#profile .btn-login");
    if (btnLogout) {
      btnLogout.addEventListener("click", () => {
        userCredits.style.display = "none";
        btnLogin.style.display = "block";
        document.querySelector('[data-target="dashboard"]').click();
      });
    }
  }
});

// 6. GIF / Image Preview Function (ဗီဒီယို သို့မဟုတ် ပုံတင်လိုက်ရင် Preview မှာ ပြမယ်)
function previewMedia(input, previewId) {
  const previewBox = document.getElementById(previewId);
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const fileType = file.type;

    // ဖိုင်အဟောင်းတွေကို ရှင်းမယ်
    previewBox.innerHTML = "";

    if (fileType.startsWith("image/")) {
      // ပုံ ဒါမှမဟုတ် GIF ဖြစ်ရင်
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      previewBox.appendChild(img);
    } else if (fileType.startsWith("video/")) {
      // ဗီဒီယိုဖြစ်ရင် (MP4)
      const video = document.createElement("video");
      video.src = URL.createObjectURL(file);
      video.controls = true;
      video.autoplay = false;
      video.loop = true;
      previewBox.appendChild(video);
    }
  }
}
// ================== အသစ်ထပ်တိုးထားသော Function များ ==================

// 1. ပုံ/ဗီဒီယို တင်လိုက်ရင် Preview မှာ ပြမယ်၊ Delete ခလုတ်ပါ ပေါ်လာမယ်
function previewMedia(input, previewId, deleteBtnId) {
  const previewBox = document.getElementById(previewId);
  const deleteBtn = document.getElementById(deleteBtnId);

  if (input.files && input.files[0]) {
    const file = input.files[0];
    const fileType = file.type;

    // အဟောင်းတွေ ရှင်းမယ် (စာသားနဲ့ ပုံဟောင်း)
    const textSpan = previewBox.querySelector(".preview-text");
    if (textSpan) textSpan.style.display = "none";

    const oldMedia = previewBox.querySelector(".uploaded-visual");
    if (oldMedia) oldMedia.remove();

    if (fileType.startsWith("image/")) {
      const img = document.createElement("img");
      img.className = "uploaded-visual";
      img.src = URL.createObjectURL(file);
      img.style.cssText = "position:absolute; inset:0; z-index:0; width:100%; height:100%; object-fit:contain;";
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "contain";
      previewBox.appendChild(img);
    } else if (fileType.startsWith("video/")) {
      const video = document.createElement("video");
      video.className = "uploaded-visual";
      video.src = URL.createObjectURL(file);
      video.controls = true;
      video.autoplay = false;
      video.loop = true;
      video.preload = "metadata";
      video.style.cssText = "position:absolute; inset:0; z-index:0; width:100%; height:100%; object-fit:contain;";
      video.style.width = "100%";
      video.style.height = "100%";
      video.style.objectFit = "contain";
      previewBox.appendChild(video);
    }

    // Delete ခလုတ် ပေါ်လာအောင် လုပ်မယ်
    if (deleteBtn) deleteBtn.style.display = "flex";
  }
}

// 2. ပုံ/ဗီဒီယို ဖျက်မယ်
function removeVisual(type) {
  const previewId =
    type === "dashboard" ? "preview-dashboard" : "preview-autostudio";
  const deleteBtnId =
    type === "dashboard" ? "delete-dash-visual" : "delete-auto-visual";
  const inputId =
    type === "dashboard" ? "file-dash-visual" : "file-auto-visual";

  const previewBox = document.getElementById(previewId);
  const deleteBtn = document.getElementById(deleteBtnId);
  const input = document.getElementById(inputId);

  // ပုံ/ဗီဒီယို ဖျက်မယ်
  const media = previewBox.querySelector(".uploaded-visual");
  if (media) media.remove();

  // စာသား ပြန်ပြမယ်
  const textSpan = previewBox.querySelector(".preview-text");
  if (textSpan) textSpan.style.display = "block";

  // Input ဖျက်မယ်၊ ခလုတ်ဖျောက်မယ်
  input.value = "";
  deleteBtn.style.display = "none";
}

// 3. Audio တင်လိုက်ရင် Player ပေါ်လာမယ်
function loadAudio(input, playerBoxId) {
  const playerBox = document.getElementById(playerBoxId);
  const audioTag = playerBox.querySelector("audio");

  if (input.files && input.files[0]) {
    const file = input.files[0];
    audioTag.src = URL.createObjectURL(file);
    playerBox.style.display = "block";
    // တင်ပြီးတာနဲ့ တစ်ခါတည်း နားထောင်ကြည့်လို့ရအောင်
    audioTag.pause();
    audioTag.currentTime = 0;
    audioTag.preload = "metadata";
  }
}

// 4. Captions အမှန်ခြစ်လိုက်ရင် Preview မှာ စာသားပေါ်လာမယ်
function toggleCaption(type, isChecked) {
  const overlayId = `caption-overlay-${type}`;
  const settingsId = `${type}-caption-settings`;

  const overlay = document.getElementById(overlayId);
  const settings = document.getElementById(settingsId);

  if (isChecked) {
    overlay.style.display = "block"; // Preview မှာ ပြမယ်
    settings.style.display = "block"; // Settings တွေ ပြမယ်
  } else {
    overlay.style.display = "none";
    settings.style.display = "none";
  }
}

// 5. စာတန်းထိုးကို Mouse နဲ့ ဆွဲရွှေ့လို့ရအောင် လုပ်ခြင်း
// ================== Drag လုပ်တဲ့အခါ အကွက်အပြင်မထွက်အောင် ထိန်းချုပ်ခြင်း ==================
function makeDraggable(element) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    element.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        
        // တွက်ချက်မယ်
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        
        let newTop = element.offsetTop - pos2;
        let newLeft = element.offsetLeft - pos1;

        // မိခင်အကွက် (Video Preview) ရဲ့ အရွယ်အစားကို ယူမယ်
        const parent = element.parentElement;
        const parentWidth = parent.clientWidth;
        const parentHeight = parent.clientHeight;
        const elWidth = element.clientWidth;
        const elHeight = element.clientHeight;

        // အကွက်အပြင်မထွက်အောင် ကန့်သတ်မယ် (Clamp)
        if (newTop < 0) newTop = 0;
        if (newLeft < 0) newLeft = 0;
        if (newTop + elHeight > parentHeight) newTop = parentHeight - elHeight;
        if (newLeft + elWidth > parentWidth) newLeft = parentWidth - elWidth;

        // နေရာအသစ် သတ်မှတ်မယ်
        element.style.top = newTop + "px";
        element.style.left = newLeft + "px";
        element.style.transform = 'none'; 
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
document.addEventListener("DOMContentLoaded", function () {
  // 1. Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle && !themeToggle.checked) document.body.classList.add("dark-mode");
  themeToggle?.addEventListener("change", () => {
    if (themeToggle.checked) document.body.classList.remove("dark-mode");
    else document.body.classList.add("dark-mode");
  });

  // 2. Left Nav Menu Switching
  const navItems = document.querySelectorAll(".nav-menu li");
  const pages = document.querySelectorAll(".page-section");
  navItems.forEach((item) => {
    item.addEventListener("click", function () {
      navItems.forEach((nav) => nav.classList.remove("active"));
      this.classList.add("active");
      pages.forEach((page) => page.classList.remove("active"));
      const targetId = this.getAttribute("data-target");
      const targetPage = document.getElementById(targetId);
      if (targetPage) targetPage.classList.add("active");
    });
  });

  // 3. Right Sidebar Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const card = this.closest(".card");
      card
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      card
        .querySelectorAll(".tab-pane")
        .forEach((p) => p.classList.remove("active"));
      this.classList.add("active");
      const targetId = this.getAttribute("data-tab");
      card.querySelector(`#${targetId}`).classList.add("active");
    });
  });

  // 4. Ratio Switching Logic (Preview အလိုက် ပြောင်းမယ်)
  document.querySelectorAll(".ratio-group").forEach((group) => {
    const targetPreviewId = group.getAttribute("data-target-preview");
    const previewBox = document.getElementById(targetPreviewId);

    group.querySelectorAll(".btn-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        group
          .querySelectorAll(".btn-option")
          .forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        // ရှိပြီးသား ratio class တွေ ဖျက်မယ်
        previewBox.classList.remove("ratio-16-9", "ratio-9-16", "ratio-1-1");

        // အသစ် ထည့်မယ်
        const newRatio = btn.getAttribute("data-ratio");
        group.querySelectorAll(".btn-option").forEach((item) => item.setAttribute("aria-pressed", String(item === btn)));
        previewBox.classList.add(`ratio-${newRatio}`);
        if (targetPreviewId === "preview-dashboard") updateDashboardPreviewEffects();
      });
    });
  });

  // 5. Login/Logout Mock Logic
  const btnLogin = document.getElementById("btn-login");
  const userCredits = document.getElementById("user-credits");
  if (btnLogin && userCredits) {
    btnLogin.addEventListener("click", () => {
      btnLogin.style.display = "none";
      userCredits.style.display = "flex";
    });
    const btnLogout = document.querySelector("#profile .btn-login");
    if (btnLogout) {
      btnLogout.addEventListener("click", () => {
        userCredits.style.display = "none";
        btnLogin.style.display = "block";
        document.querySelector('[data-target="dashboard"]').click();
      });
    }
  }
});

// ================== Media Upload / Delete ==================

function previewMedia(input, previewId, deleteBtnId) {
  const previewBox = document.getElementById(previewId);
  const deleteBtn = document.getElementById(deleteBtnId);

  if (input.files && input.files[0]) {
    const isDashboardUpload = previewId === "preview-dashboard";
    if (isDashboardUpload) {
      showDashboardProgress();
      hideDashboardProgress(550);
    }
    const file = input.files[0];
    const fileType = file.type;
    const textSpan = previewBox.querySelector(".preview-text");
    if (textSpan) textSpan.style.display = "none";

    const oldMedia = previewBox.querySelector(".uploaded-visual");
    if (oldMedia) oldMedia.remove();

    if (fileType.startsWith("image/")) {
      const img = document.createElement("img");
      img.className = "uploaded-visual";
      img.src = URL.createObjectURL(file);
      img.style.cssText = "position:absolute; inset:0; z-index:0; width:100%; height:100%; object-fit:contain;";
      previewBox.appendChild(img);
    } else if (fileType.startsWith("video/")) {
      const video = document.createElement("video");
      video.className = "uploaded-visual";
      video.src = URL.createObjectURL(file);
      video.controls = true;
      video.controlsList = "nofullscreen";
      video.setAttribute("controlsList", "nofullscreen");
      video.autoplay = false;
      video.loop = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.style.cssText = "position:absolute; inset:0; z-index:0; width:100%; height:100%; object-fit:contain;";
      previewBox.appendChild(video);
    }
    if (deleteBtn) deleteBtn.style.display = "flex";
    if (isDashboardUpload) {
      syncPlatformPreviewMedia();
      updateDashboardPreviewEffects();
      showDraftSaved();
      updateWorkflowFromUploads();
    }
  }
}

function removeVisual(type) {
  const previewId =
    type === "dashboard" ? "preview-dashboard" : "preview-autostudio";
  const deleteBtnId =
    type === "dashboard" ? "delete-dash-visual" : "delete-auto-visual";
  const inputId =
    type === "dashboard" ? "file-dash-visual" : "file-auto-visual";

  const previewBox = document.getElementById(previewId);
  const deleteBtn = document.getElementById(deleteBtnId);
  const input = document.getElementById(inputId);

  const media = previewBox.querySelector(".uploaded-visual");
  if (media) {
    if (media.src && media.src.startsWith("blob:")) URL.revokeObjectURL(media.src);
    media.remove();
  }

  const textSpan = previewBox.querySelector(".preview-text");
  if (textSpan) textSpan.style.display = textSpan.classList.contains("preview-empty-state") ? "flex" : "block";

  input.value = "";
  deleteBtn.style.display = "none";
  if (type === "dashboard") {
    syncPlatformPreviewMedia();
    updateDashboardPreviewEffects();
    updateWorkflowFromUploads();
  }
}

const DASHBOARD_AUDIOS_KEY = "redcat.dashboardAudios";
const DASHBOARD_AUDIO_BULK_KEY = "redcat.audioBulk";
let dashboardAudios = [];
let dashboardAudioBulk = { volume: 1, speed: 1 };
function formatAudioDuration(seconds) { if (!Number.isFinite(seconds) || seconds <= 0) return "—"; const total = Math.round(seconds); return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`; }
function getDashboardAudioTotalDuration() { return dashboardAudios.reduce((total, item) => { const speed = Number(item.override?.speed ?? 1) * Number(dashboardAudioBulk.speed || 1); return total + (Number(item.duration) || 0) / speed; }, 0); }
function showDashboardAudioError(message) { const node = document.getElementById("dashboard-audio-error"); if (node) { node.textContent = message || ""; node.hidden = !message; } }
function persistDashboardAudioOrder() { try { localStorage.setItem(DASHBOARD_AUDIOS_KEY, JSON.stringify(dashboardAudios.map((item) => ({ name: item.file.name, duration: item.duration, override: item.override || null })))); localStorage.setItem(DASHBOARD_AUDIO_BULK_KEY, JSON.stringify(dashboardAudioBulk)); } catch (_) {} }
function updateDashboardAudioTotal() { const total = getDashboardAudioTotalDuration(); const node = document.getElementById("dashboard-audio-total"); if (node) node.textContent = `${uiText("Total", "စုစုပေါင်း")}: ${formatAudioDuration(total)}`; const player = document.getElementById("dash-audio"); if (player && dashboardAudios[0] && !player.src) player.src = dashboardAudios[0].url; document.querySelectorAll(".dashboard-audio-preview").forEach((preview, index) => { const item = dashboardAudios[index]; if (!item) return; preview.playbackRate = Math.min(4, Math.max(.25, Number(item.override?.speed ?? 1) * Number(dashboardAudioBulk.speed || 1))); preview.volume = Math.min(1, Math.max(0, Number(item.override?.volume ?? 1) * Number(dashboardAudioBulk.volume ?? 1))); }); updateDashboardAudioTimeline(); }
function moveDashboardAudio(from, to) { if (from < 0 || to < 0 || to >= dashboardAudios.length || from === to) return; const [item] = dashboardAudios.splice(from, 1); dashboardAudios.splice(to, 0, item); renderDashboardAudios(); persistDashboardAudioOrder(); }
function removeDashboardAudio(index) { const item = dashboardAudios[index]; if (item?.url) URL.revokeObjectURL(item.url); dashboardAudios.splice(index, 1); renderDashboardAudios(); persistDashboardAudioOrder(); updateDashboardAudioTotal(); updateWorkflowFromUploads(); void refreshCaptionContent("dash"); updateVoiceControlAvailability("dash"); }
function renderDashboardAudios() {
  const list = document.getElementById("dashboard-audio-list"); if (!list) return; list.replaceChildren();
  dashboardAudios.forEach((item, index) => {
    const row = document.createElement("article"); row.className = "dashboard-audio-row"; row.draggable = true;
    const number = document.createElement("span"); number.className = "dashboard-audio-number"; number.textContent = String(index + 1);
    const details = document.createElement("div"); details.className = "dashboard-audio-details";
    const name = document.createElement("span"); name.className = "dashboard-audio-name"; name.textContent = item.file.name; name.title = item.file.name;
    const duration = document.createElement("span"); duration.className = "dashboard-audio-row-duration"; duration.textContent = formatAudioDuration(item.duration);
    details.append(name, duration);
    const preview = document.createElement("audio"); preview.className = "dashboard-audio-preview"; preview.controls = true; preview.preload = "metadata"; preview.src = item.url;
    const actions = document.createElement("div"); actions.className = "dashboard-audio-row-actions";
    const up = document.createElement("button"); up.type = "button"; up.className = "btn-sm"; up.textContent = "↑"; up.disabled = index === 0; up.onclick = () => moveDashboardAudio(index, index - 1);
    const down = document.createElement("button"); down.type = "button"; down.className = "btn-sm"; down.textContent = "↓"; down.disabled = index === dashboardAudios.length - 1; down.onclick = () => moveDashboardAudio(index, index + 1);
    const overrideToggle = document.createElement("button"); overrideToggle.type = "button"; overrideToggle.className = "btn-sm dashboard-audio-override-toggle"; overrideToggle.textContent = uiText("Adjust this segment", "ဒီအပိုင်းကို သီးသန့်ချိန်ညှိမည်"); overrideToggle.setAttribute("aria-expanded", String(Boolean(item.override))); overrideToggle.onclick = () => { item.override = item.override ? null : { volume: 1, speed: 1 }; renderDashboardAudios(); persistDashboardAudioOrder(); updateDashboardAudioTotal(); };
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "dashboard-visual-remove"; remove.textContent = "×"; remove.onclick = () => removeDashboardAudio(index);
    actions.append(up, down, overrideToggle, remove); row.append(number, details, preview, actions);
    if (item.override) { const panel = document.createElement("div"); panel.className = "dashboard-audio-override-panel"; panel.innerHTML = `<label>${uiText("Volume", "အသံအတိုးအကျယ်")} <output>${Math.round(item.override.volume * 100)}%</output><input type="range" min="0" max="2" step="0.01" value="${item.override.volume}"></label><label>${uiText("Speed", "အမြန်နှုန်း")} <output>${Number(item.override.speed).toFixed(1)}x</output><input type="range" min="0.5" max="2" step="0.1" value="${item.override.speed}"></label>`; const inputs = panel.querySelectorAll("input"); inputs[0].oninput = (event) => { item.override.volume = Number(event.target.value); renderDashboardAudios(); persistDashboardAudioOrder(); updateDashboardAudioTotal(); }; inputs[1].oninput = (event) => { item.override.speed = Number(event.target.value); renderDashboardAudios(); persistDashboardAudioOrder(); updateDashboardAudioTotal(); }; row.appendChild(panel); }
    if (item.override) { const badge = document.createElement("span"); badge.className = "dashboard-audio-override-badge"; badge.textContent = "•"; badge.title = uiText("Override active", "သီးသန့်ချိန်ညှိမှု ဖွင့်ထားသည်"); row.appendChild(badge); }
    row.addEventListener("dragstart", (event) => { event.dataTransfer.setData("text/plain", String(index)); }); row.addEventListener("dragover", (event) => event.preventDefault()); row.addEventListener("drop", (event) => { event.preventDefault(); moveDashboardAudio(Number(event.dataTransfer.getData("text/plain")), index); }); list.appendChild(row);
  });
  updateDashboardAudioTotal();
}
async function addDashboardAudioFiles(fileList) {
  const files = Array.from(fileList || []); if (!files.length) return;
  const allowed = files.filter((file) => ["audio/mpeg", "audio/wav", "audio/x-wav", "audio/mp4", "audio/aac", "audio/ogg"].includes(file.type) || /\.(mp3|wav|m4a|aac|ogg)$/i.test(file.name));
  if (allowed.length !== files.length) showDashboardAudioError(uiText("Only MP3, WAV, M4A, AAC, and OGG files are supported.", "MP3၊ WAV၊ M4A၊ AAC နှင့် OGG ဖိုင်များကိုသာ အသုံးပြုနိုင်ပါသည်။")); else showDashboardAudioError("");
  const room = Math.max(0, 30 - dashboardAudios.length); if (allowed.length > room) showDashboardAudioError(uiText("You can add up to 30 audio segments.", "အသံအပိုင်း ၃၀ အထိ ထည့်နိုင်ပါသည်။"));
  for (const file of allowed.slice(0, room)) { const url = URL.createObjectURL(file); const item = { file, url, duration: 0, override: null }; await new Promise((resolve) => { const probe = new Audio(); probe.preload = "metadata"; probe.onloadedmetadata = () => { item.duration = Number(probe.duration) || 0; resolve(); }; probe.onerror = resolve; probe.src = url; }); dashboardAudios.push(item); }
  renderDashboardAudios(); persistDashboardAudioOrder(); showDraftSaved(); updateWorkflowFromUploads();
  void refreshCaptionContent("dash");
  updateVoiceControlAvailability("dash");
}
function setupDashboardAudioControls() {
  try { const saved = JSON.parse(localStorage.getItem(DASHBOARD_AUDIO_BULK_KEY) || "{}"); if (Number.isFinite(Number(saved.volume))) dashboardAudioBulk.volume = Math.min(2, Math.max(0, Number(saved.volume))); if (Number.isFinite(Number(saved.speed))) dashboardAudioBulk.speed = Math.min(2, Math.max(.5, Number(saved.speed))); } catch (_) {}
  const volume = document.getElementById("dashboard-audio-bulk-volume"); const speed = document.getElementById("dashboard-audio-bulk-speed"); const update = () => { dashboardAudioBulk.volume = Number(volume?.value ?? 1); dashboardAudioBulk.speed = Number(speed?.value ?? 1); const vo = document.getElementById("dashboard-audio-bulk-volume-value"); const so = document.getElementById("dashboard-audio-bulk-speed-value"); if (vo) vo.textContent = `${Math.round(dashboardAudioBulk.volume * 100)}%`; if (so) so.textContent = `${dashboardAudioBulk.speed.toFixed(1)}x`; persistDashboardAudioOrder(); updateDashboardAudioTotal(); }; if (volume) { volume.value = String(dashboardAudioBulk.volume); volume.addEventListener("input", update); } if (speed) { speed.value = String(dashboardAudioBulk.speed); speed.addEventListener("input", update); } update(); }
document.addEventListener("DOMContentLoaded", setupDashboardAudioControls);

function loadAudio(input, playerBoxId, audioId) {
  const playerBox = document.getElementById(playerBoxId);
  const audioTag = document.getElementById(audioId);

  if (input.files && input.files[0]) {
    const isDashboardUpload = input.id === "file-dash-audio" || input.id === "file-dash-bgm";
    if (isDashboardUpload) {
      showDashboardProgress();
      hideDashboardProgress(550);
    }
    const file = input.files[0];
    audioTag.src = URL.createObjectURL(file);
    playerBox.style.display = "block";
    audioTag.pause();
    audioTag.currentTime = 0;
    audioTag.preload = "metadata";
    if (isDashboardUpload) {
      showDraftSaved();
      updateWorkflowFromUploads();
    }
  }
}

function removeAudio(playerBoxId, inputId) {
  const playerBox = document.getElementById(playerBoxId);
  const audioTag = playerBox.querySelector("audio");
  const input = document.getElementById(inputId);

  audioTag.pause();
  if (audioTag.src && audioTag.src.startsWith("blob:")) URL.revokeObjectURL(audioTag.src);
  audioTag.removeAttribute("src");
  audioTag.load();
  playerBox.style.display = "none";
  input.value = "";
  if (inputId === "file-dash-audio" || inputId === "file-dash-bgm") {
    showDraftSaved();
    updateWorkflowFromUploads();
  }
  if (inputId === "file-dash-audio") {
    void refreshCaptionContent("dash");
    updateVoiceControlAvailability("dash");
  }
}

function clearDashboardMedia() {
  if (typeof dashboardAudios !== "undefined") { dashboardAudios.forEach((item) => { if (item.url) URL.revokeObjectURL(item.url); }); dashboardAudios.length = 0; renderDashboardAudios(); persistDashboardAudioOrder(); }
  removeAudio("dash-audio-player-box", "file-dash-audio");
  removeAudio("dash-bgm-player-box", "file-dash-bgm");
  removeVisual("dashboard");
  removeOverlay("dash", "logo");
  removeOverlay("dash", "watermark-image");
  const watermarkText = document.getElementById("dash-wm-text");
  if (watermarkText) {
    watermarkText.value = "";
    updateWatermark("dash", "");
  }

  const voicePlayer = document.getElementById("tts-audio-dash");
  if (voicePlayer) {
    if (voicePlayer.dataset.objectUrl) URL.revokeObjectURL(voicePlayer.dataset.objectUrl);
    delete voicePlayer.dataset.objectUrl;
    delete voicePlayer.dataset.audioFilename;
    const voiceNote = document.getElementById("tts-audio-dash-note");
    if (voiceNote) voiceNote.hidden = true;
    voicePlayer.pause();
    voicePlayer.removeAttribute("src");
    voicePlayer.hidden = true;
    voicePlayer.load();
  }

  const previewBox = document.getElementById("preview-dashboard");
  if (previewBox) {
    if (generatedVideoUrls.dashboard) URL.revokeObjectURL(generatedVideoUrls.dashboard);
    delete generatedVideoUrls.dashboard;
    previewBox.querySelectorAll(".generated-output-video, .btn-download-icon").forEach((element) => element.remove());
    const previewText = previewBox.querySelector(".preview-text");
    if (previewText) previewText.style.display = "flex";
  }
  syncPlatformPreviewMedia();
  updateDashboardPreviewEffects();
  updateWorkflowFromUploads();
  const deleteButton = document.getElementById("delete-dash-visual");
  if (deleteButton) deleteButton.style.display = "none";
}

// ================== Captions Logic ==================

function toggleCaption(type, isChecked) {
  const wrapperId = `caption-wrapper-${type}`;
  const settingsId = `${type}-caption-settings`;

  const wrapper = document.getElementById(wrapperId);
  const settings = document.getElementById(settingsId);
  const commentaryOverlay = type === "commentary" ? document.getElementById("caption-overlay-commentary") : null;

  if (isChecked) {
    wrapper.style.display = "block";
    settings.style.display = "block";
    if (commentaryOverlay) commentaryOverlay.style.display = "block";
  } else {
    wrapper.style.display = "none";
    settings.style.display = "none";
    if (commentaryOverlay) commentaryOverlay.style.display = "none";
  }
}

function makeDraggable(element) {
  let pos1 = 0,
    pos2 = 0,
    pos3 = 0,
    pos4 = 0;
  element.onmousedown = dragMouseDown;

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    element.style.top = element.offsetTop - pos2 + "px";
    element.style.left = element.offsetLeft - pos1 + "px";
    element.style.transform = "none"; // ဗဟိုချက်ကနေ လွှတ်မယ်
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

function updateCaptionStyle(type, property, value, element) {
  const textId = `caption-text-${type}`;
  const wrapperId = `caption-wrapper-${type}`;
  const textEl = document.getElementById(textId);
  const wrapperEl = document.getElementById(wrapperId);

  if (property === "size") {
    textEl.style.fontSize = value;
    document.getElementById(`cap-size-val-${type}`).innerText = value;
  } else if (property === "color") {
    textEl.style.color = value;
    if (element) {
      element.parentElement
        .querySelectorAll(".color-dot")
        .forEach((d) => d.classList.remove("active"));
      if (element.classList.contains("color-dot"))
        element.classList.add("active");
    }
  } else if (property === "outline") {
    // Outline ကို text-shadow နဲ့ လုပ်မယ်
    let width = textEl.style.textShadow
      ? textEl.style.textShadow.split("px")[0].replace("-", "")
      : 2;
    textEl.style.textShadow = `-${width}px -${width}px 0 ${value}, ${width}px -${width}px 0 ${value}, -${width}px ${width}px 0 ${value}, ${width}px ${width}px 0 ${value}`;
  } else if (property === "outlineWidth") {
    let color = textEl.style.textShadow
      ? textEl.style.textShadow.split("0 ")[1].trim()
      : "#000";
    let w = value.replace("px", "");
    textEl.style.textShadow = `-${w}px -${w}px 0 ${color}, ${w}px -${w}px 0 ${color}, -${w}px ${w}px 0 ${color}, ${w}px ${w}px 0 ${color}`;
    document.getElementById(`cap-outline-val-${type}`).innerText = value;
  } else if (property === "bg") {
    wrapperEl.style.background = value ? "rgba(0, 0, 0, 0.7)" : "transparent";
  }
}

// ================== Logo & Watermark Logic ==================

function loadOverlay(input, type, overlayType) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const previewId =
      type === "dash" ? "preview-dashboard" : "preview-autostudio";
    const previewBox = document.getElementById(previewId);
    const settingsId =
      type === "dash"
        ? `dash-${overlayType}-settings`
        : `auto-${overlayType}-settings`;

    // အဟောင်း ဖျက်မယ်
    const oldOverlay = previewBox.querySelector(`.overlay-${overlayType}`);
    if (oldOverlay) oldOverlay.remove();

    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.classList.add("overlay-element", `overlay-${overlayType}`);

    // Logo က ညာဘက်အပေါ်၊ Watermark က ဘယ်ဘက်အောက်
    if (overlayType === "logo") {
      img.style.position = "absolute";
      img.style.top = "10px";
      img.style.right = "10px";
      img.style.width = "50px";
      img.style.zIndex = "5";
    } else {
      img.style.position = "absolute";
      img.style.bottom = "10px";
      img.style.left = "10px";
      img.style.width = "100px";
      img.style.opacity = "0.3";
      img.style.zIndex = "5";
    }

    previewBox.appendChild(img);
    document.getElementById(settingsId).style.display = "block";

    // Drag လုပ်လို့ရအောင်
    makeDraggable(img);
  }
}

function updateOverlayStyle(type, overlayType, property, value) {
  const previewId =
    type === "dash" ? "preview-dashboard" : "preview-autostudio";
  const previewBox = document.getElementById(previewId);
  const overlay = previewBox.querySelector(`.overlay-${overlayType}`);

  if (overlay) {
    overlay.style[property] = value;
  }
}

// ================== AI Mock ==================
function mockGenerateIdea() {
  const topic = document.getElementById("ai-topic").value;
  const output = document.getElementById("ai-output");
  if (!topic) {
    alert("ခေါင်းစဉ်တစ်ခု အရင်ရိုက်ထည့်ပါ!");
    return;
  }

  output.value = "AI က စဉ်းစားနေပါတယ်...";
  setTimeout(() => {
    output.value = `[AI Generated]\n\nခေါင်းစဉ်: မင်းရဲ့ ဘဝကို ပြောင်းလဲပစ်မယ့် ${topic}\n\nဇာတ်ညွှန်း:\nဒီနေ့ မင်းလုပ်လိုက်တဲ့ လုပ်ရပ်လေးက မင်းရဲ့ မနက်ဖြန်ကို ဆုံးဖြတ်နေတယ်။ ${topic} ဆိုတာ စကားလုံးတစ်လုံးတည်း မဟုတ်ဘူး...`;
  }, 1500);
}
// ... (အပေါ်က JS တွေ အတိုင်းပဲ ထားပါ၊ အောက်ကဟာတွေ ထပ်ဖြည့်ပါ) ...

// Caption Outline နဲ့ Background Box ကို ထိန်းချုပ်ခြင်း
let captionStates = {
  dash: {
    bgColor: "#000000",
    bgRadius: "5px",
    outlineColor: "#000000",
    outlineWidth: "2px",
    boxPadX: 12,
    boxPadY: 6,
  },
  auto: {
    bgColor: "#000000",
    bgRadius: "5px",
    outlineColor: "#000000",
    outlineWidth: "2px",
    boxPadX: 12,
    boxPadY: 6,
  },
  commentary: { bgColor: "#000000", bgRadius: "5px", outlineColor: "#000000", outlineWidth: "2px", boxPadX: 12, boxPadY: 6 },
};

// ================== Caption language + caption content ==================
// Caption language is independent from the UI language. It defaults to Burmese
// ("my") in every studio and is persisted per section. Caption text is derived
// from the real source (audio transcript / generated script) and time-sliced
// across the audio duration; the old hardcoded sample strings are gone.
const CAPTION_LANGUAGE_KEY = "redcat.captionLanguages";
const CAPTION_TEXT_CACHE_KEY = "redcat.captionTexts.v1";
const CAPTION_LANGUAGES = ["my", "en", "th"];
const CAPTION_TYPES = ["dash", "auto", "commentary"];
const CAPTION_LANGUAGE_NAMES = { my: "မြန်မာ", en: "English", th: "ไทย" };
const CAPTION_HINTS = {
  my: "အသံ/ဇာတ်ညွှန်း အသင့်ဖြစ်သောအခါ စာတန်းထိုး ပေါ်လာမည်",
  en: "Captions will appear after audio/script is ready",
  th: "คำบรรยายจะปรากฏเมื่อเสียง/สคริปต์พร้อม",
};
const captionLanguages = { dash: "my", auto: "my", commentary: "my" };
const captionLanguageTouched = { dash: false, auto: false, commentary: false };
const captionCache = { dash: {}, auto: {}, commentary: {} };
const captionTranscriptState = {};

function captionTypeFromPrefix(prefix) {
  return prefix === "dash" ? "dash" : prefix === "commentary" ? "commentary" : "auto";
}

function normalizeCaptionLanguage(language) {
  return CAPTION_LANGUAGES.includes(language) ? language : "my";
}

function readStoredCaptionLanguages() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CAPTION_LANGUAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) { return {}; }
}

function persistCaptionLanguages() {
  try { localStorage.setItem(CAPTION_LANGUAGE_KEY, JSON.stringify(captionLanguages)); } catch (_) {}
}

function readCaptionTextCache() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CAPTION_TEXT_CACHE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) { return {}; }
}

function writeCaptionTextCache() {
  try {
    const serializable = {};
    let total = 0;
    CAPTION_TYPES.forEach((type) => {
      serializable[type] = {};
      Object.entries(captionCache[type] || {}).forEach(([lang, entry]) => {
        const text = entry?.text || "";
        if (total + text.length > 60000) return;
        total += text.length;
        serializable[type][lang] = entry;
      });
    });
    localStorage.setItem(CAPTION_TEXT_CACHE_KEY, JSON.stringify(serializable));
  } catch (_) {}
}

function captionSourceSignature(source) {
  const raw = `${source.kind}|${Math.round(Number(source.duration) || 0)}|${source.text || ""}|${source.file ? source.file.name : ""}`;
  let hash = 0;
  for (let index = 0; index < raw.length; index += 1) hash = (hash * 31 + raw.charCodeAt(index)) | 0;
  return `${hash}:${raw.length}`;
}

function detectCaptionTextLanguage(text) {
  const value = String(text || "");
  if (/[\u1000-\u109f]/.test(value)) return "my";
  if (/[\u0e00-\u0e7f]/.test(value)) return "th";
  return "en";
}

function splitCaptionSentences(text) {
  const normalized = String(text || "").replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").trim();
  if (!normalized) return [];
  let parts = normalized.match(/[^။.!?]+[။.!?]?/g) || [];
  parts = parts.map((part) => part.trim()).filter(Boolean);
  if (parts.length === 1 && parts[0].length > 160) {
    const clauses = parts[0].match(/[^,;၊]+[,;၊]?/g) || [];
    parts = clauses.map((part) => part.trim()).filter(Boolean);
  }
  return parts.slice(0, 40);
}

function buildCaptionSegments(text, duration) {
  const parts = splitCaptionSentences(text);
  if (!parts.length) return [];
  const total = Number(duration);
  const roundedTotal = Number.isFinite(total) && total > 0 ? Math.round(total * 100) / 100 : 0;
  if (!roundedTotal) return [{ text: parts.join(" "), start: 0, end: 3600 }];
  if (parts.length === 1) return [{ text: parts[0], start: 0, end: roundedTotal }];
  const step = roundedTotal / parts.length;
  if (step <= 0.05) return [{ text: parts.join(" "), start: 0, end: roundedTotal }];
  return parts.map((part, index) => ({
    text: part,
    start: Math.round(index * step * 100) / 100,
    end: Math.round(Math.min(roundedTotal, (index + 1) * step) * 100) / 100,
  }));
}

function getCaptionSource(type) {
  if (type === "auto") {
    const mode = typeof getAutoStudioMode === "function" ? getAutoStudioMode() : "script";
    const scriptElement = mode === "category"
      ? document.getElementById("auto-category-script-preview-text")
      : document.getElementById("auto-script-input");
    const text = String(scriptElement?.value || "").trim();
    const selected = typeof getAutoStudioDuration === "function" ? getAutoStudioDuration() : "60s";
    const seconds = String(selected).match(/^(\d+)s$/i);
    const minutes = String(selected).match(/^(\d+)m$/i);
    let duration = seconds ? Number(seconds[1]) : minutes ? Number(minutes[1]) * 60 : 60;
    const generated = document.getElementById("tts-audio-auto");
    const generatedDuration = Number(generated?.duration) || 0;
    if (generatedDuration > 0) duration = generatedDuration;
    return { kind: text ? "script" : "none", text, duration, file: null, fallbackText: "" };
  }

  if (type === "dash") {
    const script = String(document.getElementById("tts-script")?.value || "").trim();
    const items = Array.isArray(dashboardAudios) ? dashboardAudios : [];
    const uploadedFile = document.getElementById("file-dash-audio")?.files?.[0] || (items.length ? items[0].file : null);
    let duration = items.reduce((total, item) => total + (Number(item.duration) || 0), 0);
    if (!duration && uploadedFile) duration = Number(document.getElementById("dash-audio")?.duration) || 0;
    if (items.length || uploadedFile) {
      return { kind: "audio", text: "", duration, file: uploadedFile, fallbackText: script };
    }
    const generated = document.getElementById("tts-audio-dash");
    const generatedDuration = Number(generated?.duration) || 0;
    if (generated?.dataset.objectUrl) {
      return { kind: "script", text: script, duration: generatedDuration, file: null, fallbackText: "" };
    }
    if (script) return { kind: "script", text: script, duration: 0, file: null, fallbackText: "" };
    return { kind: "none", text: "", duration: 0, file: null, fallbackText: "" };
  }

  // Commentary Studio: original mode uses the uploaded video's own audio, auto
  // mode uses the generated TTS script. Without a generated voice the uploaded
  // video audio is used so the export still has a real audio track.
  const videoFile = document.getElementById("file-comm-video")?.files?.[0] || null;
  const previewVideo = document.querySelector("#preview-commentary video");
  const videoDuration = Number(previewVideo?.duration) || 0;
  const script = String(document.getElementById("tts-script-commentary")?.value || "").trim();
  const generated = document.getElementById("tts-audio-commentary");
  const generatedDuration = Number(generated?.duration) || 0;
  if (videoFile && (commentaryMode === "original" || !generated?.dataset.objectUrl)) {
    return { kind: "audio", text: "", duration: videoDuration, file: videoFile, fallbackText: script };
  }
  if (generated?.dataset.objectUrl) {
    return { kind: "script", text: script, duration: generatedDuration || videoDuration, file: null, fallbackText: "" };
  }
  if (script) return { kind: "script", text: script, duration: videoDuration, file: null, fallbackText: "" };
  return { kind: "none", text: "", duration: videoDuration, file: null, fallbackText: "" };
}

function getCachedCaption(type, language, signature) {
  const entry = captionCache[type]?.[language];
  return entry && entry.signature === signature ? entry : null;
}

function storeCaption(type, language, signature, segments) {
  if (!segments.length) return;
  captionCache[type] = captionCache[type] || {};
  captionCache[type][language] = {
    signature,
    segments,
    text: segments.map((segment) => segment.text).join(" "),
    at: Date.now(),
  };
  writeCaptionTextCache();
}

function getCaptionSegments(type) {
  const language = captionLanguages[type] || "my";
  return captionCache[type]?.[language]?.segments || [];
}

function captionHint(language) {
  return CAPTION_HINTS[language] || CAPTION_HINTS.my;
}

function applyCaptionContent(type) {
  const language = captionLanguages[type] || "my";
  const segments = getCaptionSegments(type);
  const hint = captionHint(language);
  const fullText = segments.map((segment) => segment.text).join(" ");
  const previewBox = document.getElementById(`cap-preview-${type}`);
  const previewElement = previewBox
    ? (previewBox.querySelector("[data-caption-preview-text]") || previewBox)
    : null;
  if (previewElement) {
    previewElement.textContent = segments.length ? fullText : hint;
    previewElement.classList.toggle("is-placeholder", !segments.length);
  }
  const overlayElement = document.getElementById(`caption-text-${type}`);
  if (overlayElement) {
    const overlayText = segments.length ? segments[0].text : hint;
    if (overlayElement.textContent !== overlayText) overlayElement.textContent = overlayText;
    overlayElement.classList.toggle("is-placeholder", !segments.length);
  }
}

function renderCaptionPreviews() {
  CAPTION_TYPES.forEach((type) => applyCaptionContent(type));
  updateAllCaptionScales();
}

// Subtitles must stay readable now that the preview fills the workspace.
// The chosen caption size stays the base value; the preview scales it.
function updateCaptionPreviewScale(type) {
  const preview = document.getElementById(
    type === "dash" ? "preview-dashboard" : type === "auto" ? "preview-autostudio" : "preview-commentary",
  );
  if (!preview) return;
  const width = Number(preview.clientWidth) || 0;
  const scale = Math.min(2.5, Math.max(1, width / 340));
  preview.style.setProperty("--cap-scale", String(Math.round(scale * 100) / 100));
}

function updateAllCaptionScales() {
  CAPTION_TYPES.forEach(updateCaptionPreviewScale);
}

function observeCaptionPreviewScaling() {
  if (typeof ResizeObserver === "undefined") return;
  const observer = new ResizeObserver(() => updateAllCaptionScales());
  ["preview-dashboard", "preview-autostudio", "preview-commentary"].forEach((id) => {
    const element = document.getElementById(id);
    if (element) observer.observe(element);
  });
}

// Seed the caption base size from each studio's size slider so the preview
// scaling always has an explicit --cap-px value to multiply.
function updateCaptionPreviewSizeFromControls() {
  CAPTION_TYPES.forEach((type) => {
    const slider = document.querySelector(`#${type}-caption-settings input[type="range"]`);
    const textEl = document.getElementById(`caption-text-${type}`);
    if (!textEl) return;
    const fontSize = Math.max(1, Number.parseFloat(slider?.value) || 18);
    textEl.style.setProperty("--cap-px", `${fontSize}px`);
  });
}

async function transcribeCaptionAudio(file, language) {
  try {
    const form = new FormData();
    form.append("audio", file, file.name || "audio.mp3");
    form.append("language", language);
    const apiKey = typeof window.getApiKey === "function" ? window.getApiKey("assemblyai") : "";
    if (apiKey) form.append("assemblyai_api_key", apiKey);
    logApiKeyAttachment("assemblyai", apiKey, "/transcribe-audio");
    const response = await fetch("https://redcatpro-backend.onrender.com/transcribe-audio", {
      method: "POST",
      body: form,
    });
    if (!response.ok) return "";
    const data = await response.json();
    return String(data?.transcript || "").trim();
  } catch (_) { return ""; }
}

function applyCaptionLanguageSelection(type, language) {
  captionLanguages[type] = language;
  const select = document.getElementById(`caption-language-${type}`);
  if (select) select.value = language;
  persistCaptionLanguages();
}

async function refreshCaptionContent(type, options = {}) {
  let language = normalizeCaptionLanguage(options.language || captionLanguages[type]);
  if (options.language) applyCaptionLanguageSelection(type, language);
  const source = getCaptionSource(type);

  // Until the creator picks a language manually, keep the dropdown aligned with
  // the language the source (script/transcript) is actually written in.
  if (!captionLanguageTouched[type] && source.kind === "script" && source.text) {
    const detected = detectCaptionTextLanguage(source.text);
    if (detected && detected !== language) {
      language = detected;
      applyCaptionLanguageSelection(type, detected);
    }
  }

  const signature = captionSourceSignature(source);
  const cached = getCachedCaption(type, language, signature);
  if (cached) {
    applyCaptionContent(type);
    return;
  }

  if (source.kind === "script" && source.text) {
    // Only render script captions in the language the script was written in.
    // A cached per-language caption (when available) was checked above.
    if (detectCaptionTextLanguage(source.text) === language) {
      storeCaption(type, language, signature, buildCaptionSegments(source.text, source.duration));
    }
    applyCaptionContent(type);
    return;
  }

  if (source.kind === "audio" && source.file) {
    // Keep the preview language-correct while the transcript is requested.
    applyCaptionContent(type);
    const key = `${type}:${language}`;
    if (captionTranscriptState[key]) return;
    captionTranscriptState[key] = true;
    const token = (captionTranscriptState[`${key}:token`] || 0) + 1;
    captionTranscriptState[`${key}:token`] = token;
    const transcript = await transcribeCaptionAudio(source.file, language);
    captionTranscriptState[key] = false;
    if (captionTranscriptState[`${key}:token`] !== token) return;
    if (!captionLanguageTouched[type] && transcript) {
      const detected = detectCaptionTextLanguage(transcript);
      if (detected && detected !== language) {
        language = detected;
        applyCaptionLanguageSelection(type, detected);
      }
    }
    const candidate = [transcript, source.fallbackText].find(
      (text) => text && detectCaptionTextLanguage(text) === language,
    );
    if (candidate) storeCaption(type, language, signature, buildCaptionSegments(candidate, source.duration));
    applyCaptionContent(type);
    return;
  }

  applyCaptionContent(type);
}

function updateCaptionLanguage(type, language) {
  const normalized = normalizeCaptionLanguage(language);
  captionLanguageTouched[type] = true;
  applyCaptionLanguageSelection(type, normalized);
  void refreshCaptionContent(type);
}

function initializeCaptionLanguages() {
  const stored = readStoredCaptionLanguages();
  const savedCache = readCaptionTextCache();
  CAPTION_TYPES.forEach((type) => {
    if (savedCache[type] && typeof savedCache[type] === "object") {
      captionCache[type] = { ...(savedCache[type] || {}) };
    }
    const language = normalizeCaptionLanguage(stored[type]);
    captionLanguages[type] = language;
    // A saved language counts as an explicit choice; only an unsaved default
    // stays eligible for source-language auto-detection.
    captionLanguageTouched[type] = Boolean(stored[type]);
    const select = document.getElementById(`caption-language-${type}`);
    if (select) select.value = language;
    void refreshCaptionContent(type);
  });
}

function updateCaptionOverlayForTime(type, time) {
  const segments = getCaptionSegments(type);
  if (!segments.length) return;
  let active = segments[0];
  for (const segment of segments) {
    if (time >= segment.start && time < segment.end) { active = segment; break; }
    if (time >= segment.end) active = segment;
  }
  const overlayElement = document.getElementById(`caption-text-${type}`);
  if (overlayElement && overlayElement.textContent !== active.text) {
    overlayElement.textContent = active.text;
  }
}

function bindCaptionPlaybackAndMetadata() {
  document.addEventListener("timeupdate", (event) => {
    const media = event.target;
    if (!media || !(media instanceof HTMLMediaElement)) return;
    const type = media.closest("#auto-studio") ? "auto"
      : media.closest("#commentary-studio") ? "commentary"
      : media.closest("#dashboard") ? "dash" : null;
    if (type) updateCaptionOverlayForTime(type, Number(media.currentTime) || 0);
  }, true);
  document.addEventListener("loadedmetadata", (event) => {
    const media = event.target;
    if (!media || !(media instanceof HTMLMediaElement)) return;
    const type = media.closest("#auto-studio") ? "auto"
      : media.closest("#commentary-studio") ? "commentary"
      : media.closest("#dashboard") ? "dash" : null;
    if (type) void refreshCaptionContent(type);
  }, true);
}

function bindCaptionSourceListeners() {
  document.getElementById("tts-script")?.addEventListener("input", () => void refreshCaptionContent("dash"));
  document.getElementById("auto-script-input")?.addEventListener("input", () => void refreshCaptionContent("auto"));
  document.getElementById("auto-category-script-preview-text")?.addEventListener("input", () => void refreshCaptionContent("auto"));
  document.getElementById("tts-script-commentary")?.addEventListener("input", () => void refreshCaptionContent("commentary"));
}

function getCaptionExportItems(prefix) {
  const type = captionTypeFromPrefix(prefix);
  const base = getCaptionExportData(prefix);
  const segments = getCaptionSegments(type);
  if (!base || !base.enabled || !segments.length) return [];
  return segments.map((segment) => ({
    ...base,
    text: segment.text,
    start: segment.start,
    end: segment.end,
  }));
}

// ================== Voice controls applicability ==================
function isUploadedAudioMode(studio) {
  if (studio === "dash") {
    return Boolean((Array.isArray(dashboardAudios) && dashboardAudios.length) || document.getElementById("file-dash-audio")?.files?.length);
  }
  if (studio === "commentary") {
    const videoFile = document.getElementById("file-comm-video")?.files?.[0];
    if (!videoFile) return false;
    if (commentaryMode === "original") return true;
    return !document.getElementById("tts-audio-commentary")?.dataset.objectUrl;
  }
  // Auto Studio always generates its voice with TTS.
  return false;
}

function updateVoiceControlAvailability(studio) {
  const panel = document.querySelector(`[data-voice-panel="${studio}"]`)
    || document.getElementById(studio === "dash" ? "dash-voice" : studio === "auto" ? "auto-voice" : "comm-voice-tab");
  const controls = panel?.querySelector(".voice-controls");
  if (!controls) return;
  const uploaded = isUploadedAudioMode(studio);
  controls.classList.toggle("is-disabled", uploaded);
  controls.setAttribute("aria-disabled", String(uploaded));
  controls.querySelectorAll("input, button").forEach((element) => { element.disabled = uploaded; });
  let note = document.getElementById(`voice-note-${studio}`);
  if (!note) {
    note = document.createElement("p");
    note.className = "voice-controls-note";
    note.id = `voice-note-${studio}`;
    note.setAttribute("role", "note");
    controls.after(note);
  }
  note.textContent = uploaded
    ? uiText(
      "Uploaded audio keeps its original speed, pitch, and volume. Voice controls apply to generated voice.",
      "တင်ထားသော အသံသည် မူလ အမြန်နှုန်း၊ အသံအနိမ့်အမြင့်နှင့် အသံအတိုးအကျယ်ကို ထိန်းသိမ်းထားပါသည်။ Voice controls များသည် ဖန်တီးထားသော အသံအတွက်သာ ဖြစ်သည်။",
    )
    : uiText(
      "Voice controls apply to the generated voice.",
      "Voice controls များသည် ဖန်တီးထားသော အသံအတွက်သာ ဖြစ်သည်။",
    );
  note.hidden = false;
}

function refreshVoiceControlAvailability() {
  ["dash", "auto", "commentary"].forEach((studio) => updateVoiceControlAvailability(studio));
}

function updateCaptionStyle(type, property, value, element) {
  const textId = `caption-text-${type}`;
  const wrapperId = `caption-wrapper-${type}`;
  const textEl = document.getElementById(textId);
  const wrapperEl = document.getElementById(wrapperId);

  if (property === "size") {
    const fontSize = Math.max(1, Number.parseFloat(value) || 1);
    // Keep the chosen size as the base value; the preview scales it with the
    // rendered preview width (--cap-scale) and the export keeps the raw pixels.
    textEl.style.setProperty("--cap-px", `${fontSize}px`);
    textEl.style.fontWeight = "700";
    document.getElementById(`cap-size-val-${type}`).innerText = `${fontSize}px`;
    clampElementToPreview(wrapperEl);
  } else if (property === "fontFamily") {
    textEl.style.fontFamily = value;
    const captionPreview = document.getElementById(`cap-preview-${type}`);
    if (captionPreview) captionPreview.style.fontFamily = value;
  } else if (property === "color") {
    textEl.style.color = value;
    const captionPreview = document.getElementById(`cap-preview-${type}`);
    if (captionPreview) captionPreview.style.color = value;
    const colorWheel = document.getElementById(`cap-color-wheel-${type}`);
    if (colorWheel && /^#[0-9a-f]{6}$/i.test(value)) colorWheel.value = value;
    if (element) {
      element.parentElement
        .querySelectorAll(".color-dot")
        .forEach((d) => d.classList.remove("active"));
      if (element.classList.contains("color-dot"))
        element.classList.add("active");
    }
  } else if (property === "outline") {
    captionStates[type].outlineColor = value;
    const outlineWheel = document.getElementById(`cap-outline-wheel-${type}`);
    if (outlineWheel && /^#[0-9a-f]{6}$/i.test(value)) outlineWheel.value = value;
    if (element) {
      element.parentElement
        .querySelectorAll(".color-dot")
        .forEach((dot) => dot.classList.remove("active"));
      if (element.classList.contains("color-dot")) element.classList.add("active");
    }
    applyOutline(type);
  } else if (property === "outlineWidth") {
    captionStates[type].outlineWidth = value;
    document.getElementById(`cap-outline-val-${type}`).innerText = value;
    applyOutline(type);
  } else if (property === "bgColor") {
    captionStates[type].bgColor = value;
    const bgWheel = document.getElementById(`cap-bg-wheel-${type}`);
    if (bgWheel && /^#[0-9a-f]{6}$/i.test(value)) bgWheel.value = value;
    if (element) {
      element.parentElement
        .querySelectorAll(".color-dot")
        .forEach((d) => d.classList.remove("active"));
      if (element.classList.contains("color-dot"))
        element.classList.add("active");
    }
    applyBgStyle(type);
  } else if (property === "bgRadius") {
    captionStates[type].bgRadius = value;
    document.getElementById(`cap-radius-val-${type}`).innerText = value;
    applyBgStyle(type);
  }
}

const CAPTION_BOX_PADDING_KEY = "redcat.captionBoxPad";
const AUDIO_SPEED_KEY = "redcat.audioSpeed";

function updateCaptionBoxPadding(type, axis, rawValue) {
  const value = Math.min(60, Math.max(0, Math.round(Number(rawValue) || 0)));
  if (!captionStates[type]) return;
  if (axis === "x") captionStates[type].boxPadX = value;
  else captionStates[type].boxPadY = value;
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  if (wrapper) {
    wrapper.style.setProperty("--box-pad-x", `${captionStates[type].boxPadX}px`);
    wrapper.style.setProperty("--box-pad-y", `${captionStates[type].boxPadY}px`);
  }
  const input = document.getElementById(`caption-box-pad-${axis}-${type}`);
  const output = document.getElementById(`caption-box-pad-${axis}-value-${type}`);
  if (input) input.value = String(value);
  if (output) output.textContent = `${value}px`;
  try {
    const stored = JSON.parse(localStorage.getItem(CAPTION_BOX_PADDING_KEY) || "{}") || {};
    stored[type] = { x: captionStates[type].boxPadX, y: captionStates[type].boxPadY };
    localStorage.setItem(CAPTION_BOX_PADDING_KEY, JSON.stringify(stored));
  } catch (error) { console.warn("Could not save caption box padding:", error); }
  clampElementToPreview(wrapper);
}

function initializeCaptionBoxPadding() {
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(CAPTION_BOX_PADDING_KEY) || "{}") || {}; } catch (_) {}
  ["dash", "auto", "commentary"].forEach((type) => {
    updateCaptionBoxPadding(type, "x", stored[type]?.x ?? 12);
    updateCaptionBoxPadding(type, "y", stored[type]?.y ?? 6);
  });
}

function getCaptionExportData(prefix) {
  const type = prefix === "dash" ? "dash" : prefix === "commentary" ? "commentary" : "auto";
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  const text = document.getElementById(`caption-text-${type}`);
  const size = document.querySelector(`#${prefix}-caption-settings input[type="range"]`);
  const preview = wrapper?.closest(".video-preview");
  const left = Number.parseFloat(wrapper?.style.left || "") || (preview ? (preview.clientWidth - wrapper.clientWidth) / 2 : 0);
  const top = Number.parseFloat(wrapper?.style.top || "") || (preview ? preview.clientHeight * 0.8 : 0);
  const position = { x: preview?.clientWidth ? left / preview.clientWidth : 0.5, y: preview?.clientHeight ? top / preview.clientHeight : 0.8 };
  return {
    enabled: Boolean(document.getElementById(`toggle-${prefix}-caption`)?.checked),
    text: text?.innerText?.trim() || "",
    start: 0, end: 3600,
    font_size: Number.parseFloat(size?.value || "18") || 18,
    color: text?.style.color || "#FFD700",
    outline_color: captionStates[type]?.outlineColor || "#000000",
    outline_width: Number.parseInt(captionStates[type]?.outlineWidth || "2", 10) || 0,
    bg_enabled: Boolean(document.getElementById(`toggle-bg-${type}`)?.checked),
    bg_color: captionStates[type]?.bgColor || "#000000",
    bg_opacity: 0.7,
    corner_radius: Number.parseInt(captionStates[type]?.bgRadius || "5", 10) || 0,
    box_pad_x: captionStates[type]?.boxPadX ?? 12,
    box_pad_y: captionStates[type]?.boxPadY ?? 6,
    position,
    x: position.x,
    y: position.y,
  };
}

// Outline ကို အလုပ်လုပ်စေမယ့် function
function applyOutline(type) {
  const textEl = document.getElementById(`caption-text-${type}`);
  const captionPreview = document.getElementById(`cap-preview-${type}`);
  const color = captionStates[type].outlineColor;
  const width = parseInt(captionStates[type].outlineWidth);
  const shadow = width > 0
    ? `-${width}px -${width}px 0 ${color}, ${width}px -${width}px 0 ${color}, -${width}px ${width}px 0 ${color}, ${width}px ${width}px 0 ${color}`
    : "none";
  if (textEl) textEl.style.textShadow = shadow;
  if (captionPreview) captionPreview.style.textShadow = shadow;
}

// Background Box အလုပ်လုပ်ပုံ
function toggleBgBox(type, isChecked) {
  const wrapperEl = document.getElementById(`caption-wrapper-${type}`);
  const settingsEl = document.getElementById(`${type}-bg-settings`);

  if (isChecked) {
    settingsEl.style.display = "block";
    wrapperEl.style.background = captionStates[type].bgColor;
    wrapperEl.style.borderRadius = captionStates[type].bgRadius;
    document.getElementById(`caption-text-${type}`).style.fontWeight = "700";
  } else {
    settingsEl.style.display = "none";
    wrapperEl.style.background = "transparent";
    wrapperEl.style.borderRadius = "0px";
    document.getElementById(`caption-text-${type}`).style.fontWeight = "700";
  }
  applyBgStyle(type);
  clampElementToPreview(wrapperEl);
}

function applyBgStyle(type) {
  const wrapperEl = document.getElementById(`caption-wrapper-${type}`);
  const backgroundEnabled = document.getElementById(`toggle-bg-${type}`)?.checked;
  wrapperEl.style.background = backgroundEnabled ? captionStates[type].bgColor : "transparent";
  wrapperEl.style.borderRadius = backgroundEnabled ? captionStates[type].bgRadius : "0px";
  const captionPreview = document.getElementById(`cap-preview-${type}`);
  if (captionPreview) {
    captionPreview.style.backgroundColor = backgroundEnabled ? captionStates[type].bgColor : "";
    captionPreview.style.borderRadius = backgroundEnabled ? captionStates[type].bgRadius : "";
  }
}

// Watermark Text အလုပ်လုပ်ပုံ
function updateWatermark(type, text) {
  const wmEl = document.getElementById(`overlay-wm-${type}`);
  if (text.trim() === "") {
    wmEl.style.display = "none";
  } else {
    wmEl.style.display = "block";
    wmEl.innerText = text;
    makeDraggable(wmEl);
    clampElementToPreview(wmEl);
  }
}

// Logo တင်ရင် Preview ပြပြီး Delete လုပ်လို့ရအောင် လုပ်ခြင်း
function loadOverlay(input, type, overlayType) {
  if (!input.files || !input.files[0]) return;

  if (type === "dash") {
    showDashboardProgress();
    hideDashboardProgress(550);
  }
  const file = input.files[0];
  const previewId = type === "dash" ? "preview-dashboard" : "preview-autostudio";
  const previewBox = document.getElementById(previewId);
  if (!previewBox) return;

  const isLogo = overlayType === "logo";
  const imageId = isLogo
    ? `overlay-logo-${type}`
    : `overlay-watermark-image-${type}`;
  let overlayImg = document.getElementById(imageId);
  if (!overlayImg) {
    overlayImg = document.createElement("img");
    overlayImg.id = imageId;
    overlayImg.className = "overlay-element";
    previewBox.appendChild(overlayImg);
  }

  if (isLogo) {
    const previewImg = document.getElementById(`${type}-logo-preview`);
    const icon = document.getElementById(`${type}-logo-icon`);
    const text = document.getElementById(`${type}-logo-text`);
    if (previewImg) {
      previewImg.src = URL.createObjectURL(file);
      previewImg.style.display = "block";
    }
    if (icon) icon.style.display = "none";
    if (text) text.style.display = "none";
  }

  overlayImg.src = URL.createObjectURL(file);
  overlayImg.classList.add("overlay-element", isLogo ? "overlay-logo" : "overlay-watermark-image");
  overlayImg.style.display = "block";
  overlayImg.style.position = "absolute";
  overlayImg.style.left = isLogo ? "auto" : "10px";
  overlayImg.style.right = isLogo ? "10px" : "auto";
  overlayImg.style.top = isLogo ? "10px" : "auto";
  overlayImg.style.bottom = isLogo ? "auto" : "10px";
  overlayImg.style.width = isLogo
    ? `${document.getElementById(`${type}-logo-size`)?.value || 50}px`
    : "80px";
  overlayImg.style.height = "auto";
  overlayImg.style.maxWidth = "100%";
  overlayImg.style.maxHeight = "100%";
  overlayImg.style.objectFit = "contain";
  overlayImg.style.opacity = isLogo
    ? document.getElementById(`${type}-logo-opacity`)?.value || "1"
    : "0.75";
  overlayImg.style.borderRadius = isLogo
    ? `${document.getElementById(`${type}-logo-round-corners`)?.value || 0}px`
    : "";
  overlayImg.style.zIndex = "6";
  overlayImg.draggable = false;

  const settingsId = isLogo ? `${type}-logo-settings` : null;
  if (settingsId) {
    const settings = document.getElementById(settingsId);
    if (settings) settings.style.display = "block";
  }

  makeDraggable(overlayImg);
  clampElementToPreview(overlayImg);
  if (type === "dash") {
    showDraftSaved();
    setWorkflowStep(2);
  }
}
function removeOverlay(type, overlayType) {
  const imageId = overlayType === "watermark-image"
    ? `overlay-watermark-image-${type}`
    : `overlay-logo-${type}`;
  const overlayImg = document.getElementById(imageId);
  if (overlayImg) {
    if (overlayImg.src && overlayImg.src.startsWith("blob:")) URL.revokeObjectURL(overlayImg.src);
    overlayImg.removeAttribute("src");
    overlayImg.style.display = "none";
  }

  if (overlayType === "logo") {
    const previewImg = document.getElementById(`${type}-logo-preview`);
    const icon = document.getElementById(`${type}-logo-icon`);
    const text = document.getElementById(`${type}-logo-text`);
    if (previewImg) {
      if (previewImg.src && previewImg.src.startsWith("blob:")) URL.revokeObjectURL(previewImg.src);
      previewImg.removeAttribute("src");
      previewImg.style.display = "none";
    }
    if (icon) icon.style.display = "block";
    if (text) text.style.display = "block";
    const input = document.getElementById(`file-${type}-logo`);
    if (input) input.value = "";
  } else {
    const input = document.getElementById(`file-${type}-watermark-image`);
    if (input) input.value = "";
  }
  if (type === "dash") showDraftSaved();
}
function updateOverlayStyle(type, overlayType, property, value) {
  const overlayId =
    overlayType === "watermark"
      ? `overlay-wm-${type}`
      : `overlay-${overlayType}-${type}`;
  const overlayEl = document.getElementById(overlayId);
  if (overlayEl) {
    overlayEl.style[property] = value;
    clampElementToPreview(overlayEl);
  }
}

function updateLogoControl(type, control, value) {
  if (control === "size") {
    document.getElementById(`${type}-logo-size-value`).textContent = `${value}px`;
    updateOverlayStyle(type, "logo", "width", `${value}px`);
  } else if (control === "opacity") {
    const percentage = `${Math.round(Number(value) * 100)}%`;
    document.getElementById(`${type}-logo-opacity-value`).textContent =
      percentage;
    updateOverlayStyle(type, "logo", "opacity", value);
  } else if (control === "roundCorners") {
    const output = document.getElementById(`${type}-logo-round-corners-value`);
    if (output) output.textContent = `${value}px`;
    updateOverlayStyle(type, "logo", "borderRadius", `${value}px`);
  }
}

// Commentary Studio Chatbot
function showChatbot() {
  document.getElementById("commentary-chat-area").style.display = "block";
}

function sendChatMessage() {
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");
  if (!input.value.trim()) return;

  // User စာသား ထည့်မယ်
  messages.innerHTML += `<div class="chat-message chat-message-user">${input.value}</div>`;

  const userMsg = input.value;
  input.value = "";

  // AI ဖြေမယ် (Mockup)
  setTimeout(() => {
    messages.innerHTML += `<div class="chat-message chat-message-assistant">AI Idea: "${userMsg}" အတွက် ဒီဗီဒီယိုမှာ ဒီလိုမျိုး ပြောဖို့ အကြံပြုပါတယ်... (Mockup)</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 1000);
}
// ... (အပေါ်က JS တွေ အတိုင်းပဲ ထားပါ) ...

// ==== Keep preview overlays inside the preview and support mouse/touch pointers ====
function clampElementToPreview(element) {
  const preview = element && element.closest(".video-preview");
  if (!preview || getComputedStyle(element).display === "none") return;

  const previewRect = preview.getBoundingClientRect();
  const elementRect = element.getBoundingClientRect();
  const previewLeft = previewRect.left + preview.clientLeft;
  const previewTop = previewRect.top + preview.clientTop;
  const maxX = Math.max(0, preview.clientWidth - elementRect.width);
  const maxY = Math.max(0, preview.clientHeight - elementRect.height);
  const x = Math.min(Math.max(elementRect.left - previewLeft, 0), maxX);
  const y = Math.min(Math.max(elementRect.top - previewTop, 0), maxY);

  element.style.position = "absolute";
  element.style.right = "auto";
  element.style.bottom = "auto";
  element.style.transform = "none";
  element.style.left = `${x}px`;
  element.style.top = `${y}px`;
}

function makeDraggable(element) {
  const preview = element && element.closest(".video-preview");
  if (!preview) return;

  element.style.touchAction = "none";
  element.style.cursor = "move";

  if (!element._previewClampObserver && typeof ResizeObserver !== "undefined") {
    element._previewClampObserver = new ResizeObserver(() =>
      clampElementToPreview(element),
    );
    element._previewClampObserver.observe(preview);
    element._previewClampObserver.observe(element);
  }

  let dragState = null;

  element.onpointerdown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();

    const previewRect = preview.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    const previewLeft = previewRect.left + preview.clientLeft;
    const previewTop = previewRect.top + preview.clientTop;
    element.style.position = "absolute";
    element.style.right = "auto";
    element.style.bottom = "auto";
    element.style.transform = "none";
    element.style.left = `${elementRect.left - previewLeft}px`;
    element.style.top = `${elementRect.top - previewTop}px`;
    clampElementToPreview(element);

    const clampedRect = element.getBoundingClientRect();
    dragState = {
      pointerId: event.pointerId,
      offsetX: event.clientX - clampedRect.left,
      offsetY: event.clientY - clampedRect.top,
    };

    if (element.setPointerCapture) {
      try {
        element.setPointerCapture(event.pointerId);
      } catch (_) {}
    }
  };

  element.onpointermove = (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    event.preventDefault();

    const previewRect = preview.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    const previewLeft = previewRect.left + preview.clientLeft;
    const previewTop = previewRect.top + preview.clientTop;
    const maxX = Math.max(0, preview.clientWidth - elementRect.width);
    const maxY = Math.max(0, preview.clientHeight - elementRect.height);
    const x = Math.min(
      Math.max(event.clientX - previewLeft - dragState.offsetX, 0),
      maxX,
    );
    const y = Math.min(
      Math.max(event.clientY - previewTop - dragState.offsetY, 0),
      maxY,
    );

    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
  };

  const finishDrag = (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    const pointerId = dragState.pointerId;
    dragState = null;
    if (element.hasPointerCapture && element.hasPointerCapture(pointerId)) {
      element.releasePointerCapture(pointerId);
    }
  };

  element.onpointerup = finishDrag;
  element.onpointercancel = finishDrag;
}

const CAPTION_POSITION_KEYS = { dash: "redcat.captionPos.dashboard", auto: "redcat.captionPos.auto", commentary: "redcat.captionPos.commentary" };
const captionPositions = {};
function captionPositionType(type) { return type === "dash" ? "dash" : type === "auto" ? "auto" : "commentary"; }
function readCaptionPosition(type) {
  const key = CAPTION_POSITION_KEYS[captionPositionType(type)];
  try { const value = JSON.parse(localStorage.getItem(key) || "null"); if (value && Number.isFinite(value.xPct) && Number.isFinite(value.yPct)) return { xPct: Math.max(0, Math.min(1, value.xPct)), yPct: Math.max(0, Math.min(1, value.yPct)) }; } catch (_) {}
  return { xPct: 0.5, yPct: 0.8 };
}
function saveCaptionPosition(type, element) {
  const preview = element?.closest(".video-preview"); if (!preview || !element) return;
  const pr = preview.getBoundingClientRect(), er = element.getBoundingClientRect();
  const maxX = Math.max(0, preview.clientWidth - er.width), maxY = Math.max(0, preview.clientHeight - er.height);
  const left = Math.max(0, Math.min(maxX, er.left - pr.left)), top = Math.max(0, Math.min(maxY, er.top - pr.top));
  const position = { xPct: maxX ? left / maxX : 0.5, yPct: maxY ? top / maxY : 0.8 };
  captionPositions[captionPositionType(type)] = position;
  try { localStorage.setItem(CAPTION_POSITION_KEYS[captionPositionType(type)], JSON.stringify(position)); } catch (_) {}
}
function restoreCaptionPosition(type, element) {
  const preview = element?.closest(".video-preview"); if (!preview || !element) return;
  const position = captionPositions[captionPositionType(type)] || readCaptionPosition(type);
  captionPositions[captionPositionType(type)] = position;
  requestAnimationFrame(() => {
    const maxX = Math.max(0, preview.clientWidth - element.offsetWidth), maxY = Math.max(0, preview.clientHeight - element.offsetHeight);
    element.style.position = "absolute"; element.style.right = "auto"; element.style.bottom = "auto"; element.style.transform = "none";
    element.style.left = `${Math.round(position.xPct * maxX)}px`; element.style.top = `${Math.round(position.yPct * maxY)}px`;
    if (element.id && element.id.startsWith("caption-wrapper-")) {
      element.style.setProperty("--rc-caption-left", `${Math.round(position.xPct * maxX)}px`);
      element.style.setProperty("--rc-caption-top", `${Math.round(position.yPct * maxY)}px`);
    }
    clampElementToPreview(element);
  });
}
function enableCaptionDragging(type, element) {
  if (!element || element.dataset.captionDragReady === "true") return;
  element.dataset.captionDragReady = "true"; element.tabIndex = 0; element.setAttribute("role", "button"); element.setAttribute("aria-label", uiText("Drag caption", "စာတန်းထိုးကို ဆွဲရွှေ့ရန်"));
  makeDraggable(element);
  restoreCaptionPosition(type, element);
  element.addEventListener("pointerup", () => saveCaptionPosition(type, element));
  element.addEventListener("pointercancel", () => saveCaptionPosition(type, element));
  element.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 0.05 : 0.01; const position = captionPositions[captionPositionType(type)] || readCaptionPosition(type);
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "ArrowLeft") position.xPct -= step; if (event.key === "ArrowRight") position.xPct += step;
    if (event.key === "ArrowUp") position.yPct -= step; if (event.key === "ArrowDown") position.yPct += step;
    position.xPct = Math.max(0, Math.min(1, position.xPct)); position.yPct = Math.max(0, Math.min(1, position.yPct)); captionPositions[captionPositionType(type)] = position;
    try { localStorage.setItem(CAPTION_POSITION_KEYS[captionPositionType(type)], JSON.stringify(position)); } catch (_) {}
    restoreCaptionPosition(type, element);
  });
}
function initializeCaptionPositionDragging() {
  enableCaptionDragging("dash", document.getElementById("caption-wrapper-dash"));
  enableCaptionDragging("auto", document.getElementById("caption-wrapper-auto"));
  const commentary = document.getElementById("caption-wrapper-commentary"); if (commentary) enableCaptionDragging("commentary", commentary);
}
window.addEventListener("resize", () => { [["dash","caption-wrapper-dash"],["auto","caption-wrapper-auto"],["commentary","caption-wrapper-commentary"]].forEach(([type,id]) => { const el=document.getElementById(id); if (el) restoreCaptionPosition(type,el); }); });


// Outline Width အလုပ်လုပ်ပုံ (အရမ်းကြီးသွားရင် စာသားနေရာလွတ် မယူအောင် ထိန်းထားတယ်)
function applyOutline(type) {
  const textEl = document.getElementById(`caption-text-${type}`);
  const color = captionStates[type].outlineColor;
  const width = parseInt(captionStates[type].outlineWidth);

  if (width > 0) {
    // text-shadow က စာသားရဲ့ အပြင်ဘက်ကို ထွက်တာမို့ စာသားနေရာလွတ် မယူပါဘူး
    textEl.style.textShadow = `-${width}px -${width}px 0 ${color}, ${width}px -${width}px 0 ${color}, -${width}px ${width}px 0 ${color}, ${width}px ${width}px 0 ${color}`;
  } else {
    textEl.style.textShadow = "none";
  }
}

// ================== Dashboard and Auto-Studio Voice Tabs ==================
const voiceData = {
  my: [
    { id: "thiha", name: "Thiha", gender: "male", language: "Myanmar", letter: "T" },
    { id: "nilar", name: "Nilar", gender: "female", language: "Myanmar", letter: "N" },
  ],
  en: [
    { id: "andrew", name: "Andrew", gender: "male", language: "US English", letter: "A" },
    { id: "aria", name: "Aria", gender: "female", language: "US English", letter: "A" },
    { id: "guy", name: "Guy", gender: "male", language: "US English", letter: "G" },
  ],
  th: [
    { id: "niran", name: "Niran", gender: "male", language: "Thai", letter: "N" },
    { id: "mali", name: "Mali", gender: "female", language: "Thai", letter: "M" },
  ],
};

const voicePanelState = {
  dash: { language: "my", selectedVoice: "thiha", filter: "all", search: "", expanded: false },
  auto: { language: "my", selectedVoice: "thiha", filter: "all", search: "", expanded: false },
  commentary: { language: "my", selectedVoice: "thiha", filter: "all", search: "", expanded: false },
};

const VOICE_SELECTION_KEY = "redcat.voiceSelection.v1";
try {
  const saved = JSON.parse(localStorage.getItem(VOICE_SELECTION_KEY) || "{}");
  Object.keys(voicePanelState).forEach((studio) => {
    const choice = saved[studio];
    if (choice && voiceData[choice.language]?.some((voice) => voice.id === choice.voiceId)) {
      voicePanelState[studio].language = choice.language;
      voicePanelState[studio].selectedVoice = choice.voiceId;
    }
  });
} catch (_) {}
function persistVoiceSelection(studio) {
  try {
    const saved = JSON.parse(localStorage.getItem(VOICE_SELECTION_KEY) || "{}");
    const state = getVoicePanelState(studio);
    saved[studio] = { language: state.language, voiceId: state.selectedVoice };
    localStorage.setItem(VOICE_SELECTION_KEY, JSON.stringify(saved));
  } catch (_) {}
}

function getVoicePanelState(studio) {
  return voicePanelState[studio === "dash" ? "dash" : studio === "commentary" ? "commentary" : "auto"];
}

function voiceDescription(voice) {
  const useBurmese = typeof getUiLanguage === "function" && getUiLanguage() === "my";
  const gender = useBurmese
    ? (voice.gender === "male" ? "အမျိုးသား" : "အမျိုးသမီး")
    : (voice.gender === "male" ? "Male" : "Female");
  const languageNames = useBurmese
    ? { Myanmar: "မြန်မာ", "US English": "အင်္ဂလိပ် (အမေရိကန်)", Thai: "ထိုင်း" }
    : { Myanmar: "Myanmar", "US English": "US English", Thai: "Thai" };
  return `${gender} • ${languageNames[voice.language] || voice.language}`;
}

function toggleVoiceList(studio) {
  const state = getVoicePanelState(studio);
  const browser = document.getElementById(`voice-browser-${studio}`);
  const toggle = document.getElementById(`voice-main-toggle-${studio}`);
  if (!browser || !toggle) return;
  state.expanded = !state.expanded;
  browser.hidden = !state.expanded;
  toggle.setAttribute("aria-expanded", String(state.expanded));
  document.getElementById(`voice-list-chevron-${studio}`)?.classList.toggle("is-open", state.expanded);
}

function toggleVoiceLanguageMenu(studio) {
  const menu = document.getElementById(`voice-language-menu-${studio}`);
  const button = document.getElementById(`voice-language-button-${studio}`);
  if (!menu || !button) return;
  const willOpen = menu.hidden;
  document.querySelectorAll(".voice-language-menu").forEach((item) => { item.hidden = true; });
  document.querySelectorAll(".voice-language-toggle").forEach((item) => item.setAttribute("aria-expanded", "false"));
  menu.hidden = !willOpen;
  button.setAttribute("aria-expanded", String(willOpen));
}

document.addEventListener("click", (event) => {
  if (event.target.closest(".voice-language-control")) return;
  document.querySelectorAll(".voice-language-menu").forEach((menu) => { menu.hidden = true; });
  document.querySelectorAll(".voice-language-toggle").forEach((button) => button.setAttribute("aria-expanded", "false"));
});

function selectVoiceLanguage(studio, language) {
  if (!voiceData[language]) return;
  const state = getVoicePanelState(studio);
  state.language = language;
  state.selectedVoice = voiceData[language][0]?.id || "";
  state.filter = "all";
  state.search = "";
  const labels = { my: "မြန်မာ", en: "English", th: "ไทย" };
  const label = document.getElementById(`voice-language-label-${studio}`);
  const search = document.getElementById(`voice-search-${studio}`);
  const menu = document.getElementById(`voice-language-menu-${studio}`);
  const toggle = document.getElementById(`voice-language-button-${studio}`);
  if (label) label.textContent = labels[language];
  const languageSelect = document.getElementById(`voice-language-select-${studio}`);
  if (languageSelect) languageSelect.value = language;
  const commentaryLanguage = document.getElementById("voice-language-commentary"); if (commentaryLanguage) commentaryLanguage.value = language;
  persistVoiceSelection(studio);
  if (search) search.value = "";
  document.querySelectorAll(`[data-voice-panel="${studio}"] [data-voice-filter]`).forEach((item) => {
    const active = item.dataset.voiceFilter === "all";
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  if (menu) {
    menu.hidden = true;
    menu.querySelectorAll("[data-language]").forEach((item) => item.classList.toggle("selected", item.dataset.language === language));
  }
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  renderVoicePanel(studio);
}

// Kept as the compatibility hook for the app-wide language selector.
function updateVoiceList(language) {
  const voiceLanguage = voiceData[language] ? language : "my";
  ["dash", "auto", "commentary"].forEach((studio) => selectVoiceLanguage(studio, voiceLanguage));
}

function refreshVoicePanels() {
  ["dash", "auto", "commentary"].forEach((studio) => renderVoicePanel(studio));
}

document.addEventListener("DOMContentLoaded", refreshVoicePanels);
document.addEventListener("DOMContentLoaded", initializeCaptionBoxPadding);
document.addEventListener("DOMContentLoaded", initializeCaptionPositionDragging);
document.addEventListener("DOMContentLoaded", initializeCaptionLanguages);
document.addEventListener("DOMContentLoaded", bindCaptionPlaybackAndMetadata);
document.addEventListener("DOMContentLoaded", bindCaptionSourceListeners);
document.addEventListener("DOMContentLoaded", refreshVoiceControlAvailability);
document.addEventListener("DOMContentLoaded", () => {
  updateCaptionPreviewSizeFromControls();
  updateAllCaptionScales();
  observeCaptionPreviewScaling();
});
window.addEventListener("resize", updateAllCaptionScales);

function changeVoice(voiceId, studio = "auto") {
  const language = Object.keys(voiceData).find((key) => voiceData[key].some((voice) => voice.id === voiceId));
  if (!language) return;
  const state = getVoicePanelState(studio);
  state.language = language;
  state.selectedVoice = voiceId;
  persistVoiceSelection(studio);
  renderVoicePanel(studio);
}

function searchVoices(studio, query) {
  getVoicePanelState(studio).search = String(query || "").trim().toLocaleLowerCase();
  renderVoiceList(studio);
}

function setVoiceFilter(studio, filter, button) {
  getVoicePanelState(studio).filter = filter;
  const group = button?.closest(".voice-filter-row") || document.querySelector(`[data-voice-panel="${studio}"] .voice-filter-row`);
  if (group) {
    group.querySelectorAll("[data-voice-filter]").forEach((item) => {
      const active = item.dataset.voiceFilter === filter;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  }
  renderVoiceList(studio);
}

function selectVoice(studio, voiceId) {
  const state = getVoicePanelState(studio);
  const language = Object.keys(voiceData).find((key) =>
    voiceData[key].some((voice) => voice.id === voiceId),
  );
  if (language) state.language = language;
  state.selectedVoice = voiceId;
  persistVoiceSelection(studio);
  renderVoicePanel(studio);
  if (studio === "dash") {
    showDraftSaved();
    setWorkflowStep(2);
  }
}

function renderVoicePanel(studio) {
  const state = getVoicePanelState(studio);
  const voice = Object.values(voiceData).flat().find((item) => item.id === state.selectedVoice) || voiceData.my[0];
  if (!voice) return;
  const avatar = document.getElementById(`voice-avatar-${studio}`);
  const name = document.getElementById(`voice-name-${studio}`);
  const description = document.getElementById(`voice-desc-${studio}`);
  const languageMenu = document.getElementById(`voice-language-menu-${studio}`);
  const languageSelect = document.getElementById(`voice-language-select-${studio}`);
  const mainPreview = document.querySelector(`[data-voice-panel="${studio}"] .voice-selected-card > .voice-preview-button`);
  if (languageSelect) languageSelect.value = state.language;
  if (avatar) avatar.textContent = voice.letter;
  if (name) name.textContent = voice.name;
  if (description) description.textContent = voiceDescription(voice);
  languageMenu?.querySelectorAll("[data-language]").forEach((item) => item.classList.toggle("selected", item.dataset.language === state.language));
  if (mainPreview) {
    mainPreview.dataset.voiceName = voice.name;
    mainPreview.dataset.studio = studio;
    mainPreview.dataset.voiceId = voice.id;
    mainPreview.setAttribute("aria-label", `${uiText("Preview", "နမူနာနားထောင်ရန်")} ${voice.name}`);
  }
  renderVoiceList(studio);
}

function renderVoiceList(studio) {
  const state = getVoicePanelState(studio);
  const list = document.getElementById(`voice-list-${studio}`);
  if (!list) return;
  list.replaceChildren();
  const voices = Object.values(voiceData).flat().filter((voice) => {
    const matchesName = voice.name.toLocaleLowerCase().includes(state.search);
    const matchesGender = state.filter === "all" || voice.gender === state.filter;
    const languageCode = { Myanmar: "my", "US English": "en", Thai: "th" }[voice.language];
    const matchesLanguage = languageCode === state.language;
    return matchesName && matchesGender && matchesLanguage;
  });
  if (!voices.length) {
    const empty = document.createElement("p");
    empty.className = "voice-empty-state";
    empty.textContent = uiText("No voices found.", "အသံ မတွေ့ပါ။");
    list.appendChild(empty);
    return;
  }
  const groupHeading = document.createElement("div");
  groupHeading.className = "voice-group-heading";
  groupHeading.textContent = ({ my: "မြန်မာ", en: "English", th: "ไทย" })[state.language] || state.language;
  list.appendChild(groupHeading);
  voices.forEach((voice) => {
    const row = document.createElement("div");
    row.className = `voice-option${voice.id === state.selectedVoice ? " selected" : ""}`;
    row.setAttribute("role", "listitem");

    const selectButton = document.createElement("button");
    selectButton.className = "voice-option-select";
    selectButton.type = "button";
    selectButton.setAttribute("aria-pressed", String(voice.id === state.selectedVoice));
    selectButton.setAttribute("aria-label", `${uiText("Select", "ရွေးချယ်ရန်")} ${voice.name}`);
    selectButton.onclick = () => selectVoice(studio, voice.id);

    const avatar = document.createElement("span");
    avatar.className = "voice-option-avatar";
    avatar.textContent = voice.letter;
    const copy = document.createElement("span");
    copy.className = "voice-option-copy";
    const title = document.createElement("span");
    title.className = "voice-option-name";
    title.textContent = voice.name;
    const meta = document.createElement("span");
    meta.className = "voice-option-description";
    meta.textContent = voiceDescription(voice);
    copy.append(title, meta);
    selectButton.append(avatar, copy);

    const preview = document.createElement("button");
    preview.className = "voice-preview-button voice-preview-button-small";
    preview.type = "button";
    preview.dataset.studio = studio;
    preview.dataset.voiceId = voice.id;
    preview.dataset.voiceName = voice.name;
    preview.setAttribute("aria-label", `${uiText("Preview", "နမူနာနားထောင်ရန်")} ${voice.name}`);
    preview.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i>';
    row.append(selectButton, preview);
    list.appendChild(row);
  });
}

function updateVoiceValue(type, value, studio = "auto") {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return;
  const output = document.getElementById(type === "speed" ? `voice-speed-val-${studio}` : `voice-pitch-val-${studio}`);
  if (type === "speed") {
    const slider = document.getElementById(`voice-speed-slider-${studio}`);
    if (slider) slider.value = String(amount);
    if (output) output.textContent = `${amount.toFixed(1)}x`;
    if (previewAudioObj) previewAudioObj.playbackRate = amount;
    const generatedPlayer = document.getElementById(`tts-audio-${studio}`);
    if (generatedPlayer) generatedPlayer.playbackRate = amount;
    try { localStorage.setItem(AUDIO_SPEED_KEY, String(amount)); } catch (_) {}
  } else if (type === "pitch") {
    const slider = document.getElementById(`voice-pitch-slider-${studio}`);
    if (slider) slider.value = String(amount);
    if (output) output.textContent = `${amount > 0 ? "+" : ""}${Math.round(amount)}Hz`;
  } else if (type === "volume") {
    const slider = document.getElementById(`voice-volume-slider-${studio}`);
    if (slider) slider.value = String(amount);
    const volumeOutput = document.getElementById(`voice-volume-val-${studio}`);
    if (volumeOutput) volumeOutput.textContent = `${Math.round(amount)}%`;
    if (previewAudioObj) previewAudioObj.volume = Math.min(1, Math.max(0, amount / 100));
    const generatedPlayer = document.getElementById(`tts-audio-${studio}`);
    if (generatedPlayer) generatedPlayer.volume = Math.min(1, Math.max(0, amount / 100));
  }
}

function adjustVoice(type, amount, studio = "auto") {
  const slider = document.getElementById(type === "speed" ? `voice-speed-slider-${studio}` : `voice-pitch-slider-${studio}`);
  if (!slider) return;
  const min = Number(slider.min);
  const max = Number(slider.max);
  const step = Number(slider.step) || 1;
  const next = Math.min(max, Math.max(min, Number(slider.value) + Number(amount)));
  const rounded = Math.round(next / step) * step;
  slider.value = String(rounded);
  updateVoiceValue(type, rounded, studio);
}

let previewAudioObj = null;
let activeVoicePreviewButton = null;
let activeVoicePreviewController = null;
let activeVoicePreviewObjectUrl = null;
let activeVoicePreviewRequestId = 0;

async function generateVoice(studio = "dash") {
  const suffix = studio === "auto" || studio === "commentary" ? studio : "dash";
  const scriptId = suffix === "auto" ? "tts-script-auto" : suffix === "commentary" ? "tts-script-commentary" : "tts-script";
  const scriptInput = document.getElementById(scriptId);
  const button = document.getElementById(`tts-generate-${suffix}`);
  const player = document.getElementById(`tts-audio-${suffix}`);
  const selectedVoiceId = getVoicePanelState(suffix).selectedVoice;
  const selectedVoice = Object.values(voiceData).flat().find((voice) => voice.id === selectedVoiceId);
  const voiceId = getEdgeTtsVoiceId(selectedVoice || voiceData.my[0]);
  if (!scriptInput || !button || !player) return;

  const text = scriptInput.value.trim();
  if (!text) {
    window.alert(uiText("Enter a script first.", "ဇာတ်ညွှန်းကို အရင်ရိုက်ထည့်ပါ။"));
    scriptInput.focus();
    return;
  }

  const originalMarkup = button.innerHTML;
  const previousUrl = player.dataset.objectUrl;
  if (previousUrl) URL.revokeObjectURL(previousUrl);
  delete player.dataset.objectUrl;
  delete player.dataset.audioFilename;
  player.pause();
  player.removeAttribute("src");
  player.hidden = true;
  button.disabled = true;
  button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span>${uiText("Generating voice…", "အသံထုတ်နေသည်…")}</span>`;

  try {
    const formData = new FormData();
    formData.append("text", text);
    formData.append("voice", voiceId);
    console.log("Sending voice generation request to:", TTS_API_URL, voiceId);
    const response = await fetch(TTS_API_URL, { method: "POST", body: formData });
    if (!response.ok) {
      const details = await response.text();
      throw new Error(`TTS request failed (${response.status}): ${details}`);
    }
    const audioBlob = await response.blob();
    if (!audioBlob.size) throw new Error("The TTS endpoint returned an empty audio file.");
    const audioUrl = URL.createObjectURL(audioBlob);
    player.dataset.objectUrl = audioUrl;
    player.dataset.audioFilename = "generated-voice.mp3";
    player.src = audioUrl;
    const speedId = suffix === "auto" ? "voice-speed-slider-auto" : suffix === "commentary" ? "voice-speed-slider-commentary" : "voice-speed-slider-dash";
    player.playbackRate = Number(document.getElementById(speedId)?.value || localStorage.getItem(AUDIO_SPEED_KEY) || 1);
    if (studio === "commentary") player.volume = Math.min(1, Math.max(0, Number(document.getElementById("voice-volume-slider-commentary")?.value ?? 100) / 100));
    else if (studio === "dash") player.volume = Math.min(1, Math.max(0, Number(document.getElementById("dash-audio-volume")?.value ?? 1)));
    else { const volumeSlider = document.getElementById("voice-volume-slider-auto"); if (volumeSlider) player.volume = Math.min(1, Math.max(0, Number(volumeSlider.value) / (Number(volumeSlider.max) > 2 ? 100 : 1))); }
    player.hidden = false;
    player.load();
    const voiceNote = suffix === "dash" ? document.getElementById("tts-audio-dash-note") : null;
    if (voiceNote) voiceNote.hidden = false;
    void refreshCaptionContent(suffix);
  } catch (error) {
    delete player.dataset.objectUrl;
    delete player.dataset.audioFilename;
    const voiceNote = suffix === "dash" ? document.getElementById("tts-audio-dash-note") : null;
    if (voiceNote) voiceNote.hidden = true;
    console.error("Voice generation failed:", error);
    window.alert(uiText("Could not generate the voice. Please try again.", "အသံဖန်တီးမရပါ။ ထပ်မံကြိုးစားပါ။"));
  } finally {
    button.disabled = false;
    button.innerHTML = originalMarkup;
    updateVoiceControlAvailability(suffix);
  }
}

function resetVoicePreviewButton(button) {
  if (!button) return;
  button.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i>';
  button.classList.remove("is-playing", "is-loading");
  const voiceName = button.dataset.voiceName || "";
  button.setAttribute("aria-label", `${uiText("Preview", "နမူနာနားထောင်ရန်")} ${voiceName}`.trim());
}

function getEdgeTtsVoiceId(voice) {
  const voiceIds = {
    thiha: "my-MM-ThihaNeural",
    nilar: "my-MM-NilarNeural",
    andrew: "en-US-AndrewNeural",
    aria: "en-US-AriaNeural",
    guy: "en-US-GuyNeural",
    niran: "th-TH-NiwatNeural",
    mali: "th-TH-PremwadeeNeural",
  };
  return voiceIds[voice.id] || "my-MM-ThihaNeural";
}

function getVoicePreviewSample(voice) {
  if (voice.language === "Myanmar") {
    const name = voice.id === "thiha" ? "သီဟ" : voice.id === "nilar" ? "နီလာ" : voice.name;
    const speaker = voice.gender === "female" ? "ကျွန်မ" : "ကျွန်တော်";
    return `မင်္ဂလာပါ၊ ${speaker}က ${name} ဖြစ်ပါတယ်။`;
  }
  if (voice.language === "US English") {
    return `Hello, I am ${voice.name}, your AI assistant.`;
  }
  return voice.gender === "female"
    ? `สวัสดีค่ะ ฉันชื่อ ${voice.name} ยินดีที่ได้รู้จักค่ะ`
    : `สวัสดีครับ ผมชื่อ ${voice.name} ยินดีที่ได้รู้จักครับ`;
}

function stopVoicePreview() {
  activeVoicePreviewRequestId += 1;
  if (activeVoicePreviewController) activeVoicePreviewController.abort();
  activeVoicePreviewController = null;

  if (previewAudioObj) {
    previewAudioObj.pause();
    previewAudioObj.onended = null;
    previewAudioObj.onerror = null;
    previewAudioObj.removeAttribute("src");
    previewAudioObj.load();
    previewAudioObj = null;
  }
  if (activeVoicePreviewObjectUrl) {
    URL.revokeObjectURL(activeVoicePreviewObjectUrl);
    activeVoicePreviewObjectUrl = null;
  }
  if (activeVoicePreviewButton) resetVoicePreviewButton(activeVoicePreviewButton);
  activeVoicePreviewButton = null;
}

async function playVoicePreview(voiceId, sampleText, button, studio = "dash", voiceName = "") {
  if (!button) return;
  if (activeVoicePreviewButton === button) {
    stopVoicePreview();
    return;
  }
  stopVoicePreview();
  if (!button) return;

  const requestId = activeVoicePreviewRequestId;
  const controller = new AbortController();
  activeVoicePreviewController = controller;
  activeVoicePreviewButton = button;
  button.dataset.voiceName = voiceName;
  button.setAttribute("aria-label", `${uiText("Loading preview for", "အသံနမူနာ ဖွင့်နေသည်")} ${voiceName}`);
  button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';
  button.classList.add("is-loading");

  try {
    const formData = new FormData();
    formData.append("text", sampleText);
    formData.append("voice", voiceId);
    console.log("Requesting voice preview from:", TTS_API_URL, voiceId);
    const response = await fetch(TTS_API_URL, {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });
    if (!response.ok) {
      const details = await response.text();
      throw new Error(`TTS preview failed (${response.status}): ${details}`);
    }
    const audioBlob = await response.blob();
    if (!audioBlob.size) throw new Error("The TTS preview endpoint returned an empty file.");
    if (requestId !== activeVoicePreviewRequestId) return;

    activeVoicePreviewObjectUrl = URL.createObjectURL(audioBlob);
    previewAudioObj = new Audio(activeVoicePreviewObjectUrl);
    previewAudioObj.preload = "auto";
    previewAudioObj.playbackRate = Number(document.getElementById(`voice-speed-slider-${studio}`)?.value || 1);
    previewAudioObj.volume = Math.min(1, Math.max(0, Number(document.getElementById(`voice-volume-slider-${studio}`)?.value ?? 100) / 100));
    previewAudioObj.onended = () => {
      if (requestId === activeVoicePreviewRequestId) stopVoicePreview();
    };
    previewAudioObj.onerror = () => {
      if (requestId !== activeVoicePreviewRequestId) return;
      console.error("Could not play the generated voice preview.");
      stopVoicePreview();
    };
    await previewAudioObj.play();
    if (requestId !== activeVoicePreviewRequestId) return;

    button.classList.remove("is-loading");
    button.classList.add("is-playing");
    button.innerHTML = '<i class="fa-solid fa-pause" aria-hidden="true"></i>';
    button.setAttribute("aria-label", `${uiText("Pause preview for", "နမူနာအသံကို ခေတ္တရပ်ရန်")} ${voiceName}`);
  } catch (error) {
    if (requestId !== activeVoicePreviewRequestId) return;
    stopVoicePreview();
    if (error.name !== "AbortError") {
      console.error("Voice preview failed:", error);
      window.alert(uiText("Could not load this voice preview. Please try again.", "အသံနမူနာ ဖွင့်မရပါ။ ထပ်မံကြိုးစားပါ။"));
    }
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".voice-preview-button");
  if (!button) return;

  const panel = button.closest("[data-voice-panel]");
  const studio = button.dataset.studio || panel?.dataset.voicePanel;
  const selectedVoiceId = button.dataset.voiceId;
  if (!studio || !selectedVoiceId) {
    console.error("Voice preview button is missing its voice/studio data attributes.", button);
    return;
  }

  const voice = Object.values(voiceData).flat().find((item) => item.id === selectedVoiceId);
  if (!voice) {
    console.error("Could not find the selected voice for preview:", selectedVoiceId);
    return;
  }

  event.preventDefault();
  void playVoicePreview(
    getEdgeTtsVoiceId(voice),
    getVoicePreviewSample(voice),
    button,
    studio,
    voice.name,
  );
});
// ================== Commentary Studio Logic ==================
const COMMENTARY_RATIO_KEY = "redcat.commentaryRatio";
const COMMENTARY_MODE_KEY = "redcat.commentaryMode";
const COMMENTARY_PHOTO_LOGO_KEY = "redcat.commentary.photoLogo";
const COMMENTARY_TEXT_WATERMARK_KEY = "redcat.commentary.textWatermark";
let commentaryMode = "auto";
let commentaryLogoPosition = "top-right";
let commentaryWatermarkPosition = "bottom-right";
let commentaryPhotoLogo = { fileName: "", dataUrl: "", position: "top-right", width: 100, opacity: 100 };
let commentaryTextWatermark = { text: "", font: "Noto Sans Myanmar", fontSize: 20, position: "bottom-right", opacity: 50, color: "#FFFFFF" };

function clearCommentaryPreview() {
  const preview = document.getElementById("preview-commentary");
  if (!preview) return;
  preview.querySelectorAll("video, .commentary-url-preview").forEach((el) => { if (el.src?.startsWith("blob:")) URL.revokeObjectURL(el.src); el.remove(); });
  const photo = document.getElementById("overlay-logo-commentary"); if (photo) photo.style.display = commentaryPhotoLogo.dataUrl ? "block" : "none";
  const watermark = document.getElementById("overlay-wm-commentary"); if (watermark) watermark.style.display = commentaryTextWatermark.text ? "block" : "none";
  document.getElementById("comm-preview-area")?.setAttribute("hidden", "");
  document.querySelector("#commentary-studio .commentary-generate-action")?.setAttribute("hidden", "");
  document.getElementById("comm-upload-area")?.removeAttribute("hidden");
  document.getElementById("comm-settings-area")?.classList.remove("has-source");
}
function loadCommentaryVideo(input) {
  const file = input?.files?.[0]; if (!file) return;
  document.getElementById("comm-video-url").value = "";
  document.getElementById("comm-url-validation").textContent = "";
  const preview = document.getElementById("preview-commentary"); clearCommentaryPreview();
  const video = document.createElement("video"); video.src = URL.createObjectURL(file); video.controls = true; video.preload = "metadata"; video.playsInline = true; video.setAttribute("aria-label", file.name);
  preview.appendChild(video); document.getElementById("comm-preview-area").removeAttribute("hidden"); document.querySelector("#commentary-studio .commentary-generate-action")?.removeAttribute("hidden"); document.getElementById("comm-upload-area").setAttribute("hidden", ""); document.getElementById("comm-settings-area").classList.add("has-source");
  void refreshCaptionContent("commentary");
  updateVoiceControlAvailability("commentary");
}
function validateCommentaryUrl() {
  const input = document.getElementById("comm-video-url"), status = document.getElementById("comm-url-validation"), value = input?.value.trim() || "";
  if (!value) { status.textContent = ""; status.className = "commentary-validation"; return false; }
  try { const parsed = new URL(value); const valid = (parsed.protocol === "http:" || parsed.protocol === "https:") && Boolean(parsed.hostname); status.textContent = valid ? uiText("URL looks valid. Load to preview.", "လင့်ခ် မှန်ကန်ပါသည်။ Preview ကြည့်ရန် ဖွင့်ပါ။") : uiText("Enter a valid http or https URL.", "မှန်ကန်သော http သို့မဟုတ် https လင့်ခ် ထည့်ပါ။"); status.className = `commentary-validation ${valid ? "is-valid" : "is-invalid"}`; return valid; } catch (_) { status.textContent = uiText("Enter a valid http or https URL.", "မှန်ကန်သော http သို့မဟုတ် https လင့်ခ် ထည့်ပါ။"); status.className = "commentary-validation is-invalid"; return false; }
}
async function pasteCommentaryUrl() { try { const text = await navigator.clipboard.readText(); const input = document.getElementById("comm-video-url"); input.value = text; validateCommentaryUrl(); input.focus(); } catch (_) { document.getElementById("comm-video-url").focus(); } }
function loadCommentaryUrl() { const input = document.getElementById("comm-video-url"); if (!validateCommentaryUrl()) { input.focus(); return; } const url = new URL(input.value.trim()); clearCommentaryPreview(); const preview = document.getElementById("preview-commentary"); const card = document.createElement("div"); card.className = "commentary-url-preview"; const icon = document.createElement("i"); icon.className = "fa-solid fa-link"; icon.setAttribute("aria-hidden", "true"); const title = document.createElement("strong"); title.textContent = uiText("Video link ready", "ဗီဒီယိုလင့်ခ် အဆင်သင့်ဖြစ်ပါပြီ"); const text = document.createElement("span"); text.textContent = url.href; card.append(icon, title, text); preview.appendChild(card); document.getElementById("comm-preview-area").removeAttribute("hidden"); document.querySelector("#commentary-studio .commentary-generate-action")?.removeAttribute("hidden"); document.getElementById("comm-upload-area").setAttribute("hidden", ""); document.getElementById("comm-settings-area").classList.add("has-source"); void refreshCaptionContent("commentary"); updateVoiceControlAvailability("commentary"); }
function setCommentarySourceTab(tab) { const upload = tab === "upload"; clearCommentaryPreview(); document.getElementById("file-comm-video").value = ""; document.getElementById("comm-video-url").value = ""; document.getElementById("comm-url-validation").textContent = ""; document.getElementById("comm-upload-area").hidden = !upload; document.getElementById("comm-link-panel").hidden = upload; document.getElementById("comm-upload-area").classList.toggle("active", upload); document.getElementById("comm-link-panel").classList.toggle("active", !upload); document.getElementById("comm-source-upload-tab").classList.toggle("active", upload); document.getElementById("comm-source-link-tab").classList.toggle("active", !upload); document.getElementById("comm-source-upload-tab").setAttribute("aria-selected", String(upload)); document.getElementById("comm-source-link-tab").setAttribute("aria-selected", String(!upload)); }
function resetCommentary() { clearCommentaryPreview(); document.getElementById("file-comm-video").value = ""; document.getElementById("comm-video-url").value = ""; document.getElementById("comm-url-validation").textContent = ""; document.getElementById("comm-settings-area").classList.remove("has-source"); void refreshCaptionContent("commentary"); updateVoiceControlAvailability("commentary"); }
function setCommentaryMode(mode) { commentaryMode = mode === "original" ? "original" : "auto"; try { localStorage.setItem(COMMENTARY_MODE_KEY, commentaryMode); } catch (_) {} document.querySelectorAll("#commentary-studio .commentary-mode-button").forEach((button) => { const active = button.dataset.mode === commentaryMode; button.classList.toggle("selected", active); button.setAttribute("aria-pressed", String(active)); }); void refreshCaptionContent("commentary"); updateVoiceControlAvailability("commentary"); }
function initCommentaryStudio() {
  try { commentaryMode = localStorage.getItem(COMMENTARY_MODE_KEY) === "original" ? "original" : "auto"; commentaryLogoPosition = localStorage.getItem(COMMENTARY_PHOTO_LOGO_KEY) ? JSON.parse(localStorage.getItem(COMMENTARY_PHOTO_LOGO_KEY)).position || "top-right" : "top-right"; commentaryPhotoLogo = { ...commentaryPhotoLogo, ...(JSON.parse(localStorage.getItem(COMMENTARY_PHOTO_LOGO_KEY) || "{}") || {}) }; commentaryTextWatermark = { ...commentaryTextWatermark, ...(JSON.parse(localStorage.getItem(COMMENTARY_TEXT_WATERMARK_KEY) || "{}") || {}) }; commentaryWatermarkPosition = commentaryTextWatermark.position || "bottom-right"; } catch (_) {}
  const setCommentaryControl = (id, value) => { const element = document.getElementById(id); if (element && value !== undefined && value !== null) element.value = String(value); };
  setCommentaryControl("commentary-logo-width", commentaryPhotoLogo.width); setCommentaryControl("commentary-logo-opacity", commentaryPhotoLogo.opacity); setCommentaryControl("commentary-watermark-text", commentaryTextWatermark.text); setCommentaryControl("commentary-watermark-font", commentaryTextWatermark.font); setCommentaryControl("commentary-watermark-size", commentaryTextWatermark.fontSize); setCommentaryControl("commentary-watermark-opacity", commentaryTextWatermark.opacity); setCommentaryControl("commentary-watermark-color", commentaryTextWatermark.color);
  const logoThumb = document.getElementById("commentary-logo-preview"); if (logoThumb && commentaryPhotoLogo.dataUrl) { logoThumb.src = commentaryPhotoLogo.dataUrl; logoThumb.style.display = "block"; document.getElementById("commentary-logo-file-name").textContent = commentaryPhotoLogo.fileName || "Logo"; document.getElementById("commentary-logo-file-summary").classList.remove("is-hidden"); }
  setCommentaryMode(commentaryMode); const ratios = document.querySelectorAll("#commentary-studio .video-ratio-group .btn-option"); let ratio="16-9"; try { const stored=localStorage.getItem(COMMENTARY_RATIO_KEY); if (["16-9","9-16","1-1"].includes(stored)) ratio=stored; else localStorage.setItem(COMMENTARY_RATIO_KEY, ratio); } catch (_) {} ratios.forEach((button) => { const active=button.dataset.ratio===ratio; button.classList.toggle("active",active); button.setAttribute("aria-pressed",String(active)); }); const preview=document.getElementById("preview-commentary"); if(preview) preview.className=`video-preview ratio-${ratio.replace("-","-")}`; commentaryApplyLogoSettings();
}
document.addEventListener("DOMContentLoaded", () => { const dropzone = document.querySelector("#commentary-studio .commentary-dropzone"); const videoInput = document.getElementById("file-comm-video"); if (dropzone && videoInput) { ["dragenter", "dragover"].forEach((name) => dropzone.addEventListener(name, (event) => { event.preventDefault(); dropzone.classList.add("is-dragging"); })); ["dragleave", "drop"].forEach((name) => dropzone.addEventListener(name, (event) => { event.preventDefault(); dropzone.classList.remove("is-dragging"); })); dropzone.addEventListener("drop", (event) => { const file = event.dataTransfer?.files?.[0]; if (file && file.type.startsWith("video/")) { const transfer = new DataTransfer(); transfer.items.add(file); videoInput.files = transfer.files; loadCommentaryVideo(videoInput); } else { window.alert(uiText("Choose a video file.", "ဗီဒီယိုဖိုင်ကို ရွေးပါ။")); } }); } document.getElementById("comm-source-upload-tab")?.addEventListener("click",()=>setCommentarySourceTab("upload")); document.getElementById("comm-source-link-tab")?.addEventListener("click",()=>setCommentarySourceTab("link")); document.querySelectorAll("#commentary-studio .video-ratio-group .btn-option").forEach((button)=>button.addEventListener("click",()=>{ try{localStorage.setItem(COMMENTARY_RATIO_KEY,button.dataset.ratio);}catch(_){} document.querySelectorAll("#commentary-studio .video-ratio-group .btn-option").forEach((item)=>item.setAttribute("aria-pressed",String(item===button))); })); initCommentaryStudio(); });

function commentaryApplyLogoSettings() { const photo=document.getElementById("overlay-logo-commentary"), wm=document.getElementById("overlay-wm-commentary"); if(photo){ photo.style.width=`${document.getElementById("commentary-logo-width")?.value||commentaryPhotoLogo.width||100}px`; photo.style.opacity=String(Number(document.getElementById("commentary-logo-opacity")?.value??commentaryPhotoLogo.opacity??100)/100); if(commentaryPhotoLogo.dataUrl&&!photo.src)photo.src=commentaryPhotoLogo.dataUrl; photo.style.display=commentaryPhotoLogo.dataUrl?"block":"none"; overlayPositionStyles(photo,commentaryLogoPosition); enableAutoOverlayDrag(photo,"photo"); } if(wm){ wm.textContent=document.getElementById("commentary-watermark-text")?.value??commentaryTextWatermark.text; wm.style.fontFamily=document.getElementById("commentary-watermark-font")?.value??commentaryTextWatermark.font; wm.style.fontSize=`${document.getElementById("commentary-watermark-size")?.value||commentaryTextWatermark.fontSize}px`; wm.style.opacity=String(Number(document.getElementById("commentary-watermark-opacity")?.value??commentaryTextWatermark.opacity)/100); wm.style.color=document.getElementById("commentary-watermark-color")?.value||commentaryTextWatermark.color; wm.style.display=wm.textContent.trim()?"block":"none"; overlayPositionStyles(wm,commentaryWatermarkPosition); enableAutoOverlayDrag(wm,"text"); } document.getElementById("commentary-logo-width-value")?.replaceChildren(`${document.getElementById("commentary-logo-width")?.value||100}px`); document.getElementById("commentary-logo-opacity-value")?.replaceChildren(`${document.getElementById("commentary-logo-opacity")?.value||100}%`); document.getElementById("commentary-watermark-size-value")?.replaceChildren(`${document.getElementById("commentary-watermark-size")?.value||20}px`); document.getElementById("commentary-watermark-opacity-value")?.replaceChildren(`${document.getElementById("commentary-watermark-opacity")?.value||50}%`); }
function loadCommentaryLogo(input) { const file=input?.files?.[0]; if(!file)return; const reader=new FileReader(); reader.onload=()=>{ commentaryPhotoLogo={...commentaryPhotoLogo,fileName:file.name,dataUrl:String(reader.result||"")}; const p=document.getElementById("commentary-logo-preview"); if(p){p.src=commentaryPhotoLogo.dataUrl;p.style.display="block";} document.getElementById("commentary-logo-file-name").textContent=file.name; document.getElementById("commentary-logo-file-summary").classList.remove("is-hidden"); const image=document.getElementById("overlay-logo-commentary"); if(image){image.src=commentaryPhotoLogo.dataUrl;image.style.display="block";} commentaryApplyLogoSettings(); }; reader.readAsDataURL(file); }
function removeCommentaryLogo(){ commentaryPhotoLogo={...commentaryPhotoLogo,fileName:"",dataUrl:""}; document.getElementById("file-commentary-logo").value=""; document.getElementById("commentary-logo-file-summary").classList.add("is-hidden"); document.getElementById("commentary-logo-preview").removeAttribute("src"); const image=document.getElementById("overlay-logo-commentary"); if(image)image.style.display="none"; commentaryApplyLogoSettings(); }
function updateCommentaryLogoSetting(control,value){ const input=document.getElementById(control==="width"?"commentary-logo-width":"commentary-logo-opacity"); if(input)input.value=value; if(control==="width")commentaryPhotoLogo.width=Number(value);else commentaryPhotoLogo.opacity=Number(value); commentaryApplyLogoSettings(); }
function adjustCommentaryLogoWidth(step){const input=document.getElementById("commentary-logo-width");if(input)updateCommentaryLogoSetting("width",Math.min(500,Math.max(20,Number(input.value)+Number(step))));}
function selectCommentaryLogoPosition(position){commentaryLogoPosition=position;commentaryPhotoLogo.position=position;commentaryApplyLogoSettings();}
function selectCommentaryWatermarkPosition(position){commentaryWatermarkPosition=position;commentaryTextWatermark.position=position;commentaryApplyLogoSettings();}
function resetCommentaryOverlayPosition(kind){if(kind==="photo")selectCommentaryLogoPosition(commentaryPhotoLogo.position||"top-right");else selectCommentaryWatermarkPosition(commentaryTextWatermark.position||"bottom-right");}
function updateCommentaryWatermarkText(value){commentaryTextWatermark.text=value;commentaryApplyLogoSettings();}
function updateCommentaryWatermarkStyle(control,value){if(control==="font")commentaryTextWatermark.font=value;if(control==="size")commentaryTextWatermark.fontSize=Number(value);if(control==="opacity")commentaryTextWatermark.opacity=Number(value);if(control==="color")commentaryTextWatermark.color=value;commentaryApplyLogoSettings();}
function saveCommentaryPhotoLogo(){commentaryPhotoLogo={...commentaryPhotoLogo,fileName:document.getElementById("commentary-logo-file-name")?.textContent||commentaryPhotoLogo.fileName,position:commentaryLogoPosition,width:Number(document.getElementById("commentary-logo-width")?.value||100),opacity:Number(document.getElementById("commentary-logo-opacity")?.value||100)};localStorage.setItem(COMMENTARY_PHOTO_LOGO_KEY,JSON.stringify(commentaryPhotoLogo));document.getElementById("commentary-logo-save-toast").textContent=uiText("Saved","သိမ်းဆည်းပြီးပါပြီ");}
function saveCommentaryTextWatermark(){commentaryTextWatermark={...commentaryTextWatermark,text:document.getElementById("commentary-watermark-text")?.value||"",font:document.getElementById("commentary-watermark-font")?.value||"Noto Sans Myanmar",fontSize:Number(document.getElementById("commentary-watermark-size")?.value||20),position:commentaryWatermarkPosition,opacity:Number(document.getElementById("commentary-watermark-opacity")?.value||50),color:document.getElementById("commentary-watermark-color")?.value||"#FFFFFF"};localStorage.setItem(COMMENTARY_TEXT_WATERMARK_KEY,JSON.stringify(commentaryTextWatermark));document.getElementById("commentary-logo-save-toast").textContent=uiText("Saved","သိမ်းဆည်းပြီးပါပြီ");}

// Voice List ကို စတင် သတ်မှတ်မယ်
// Voice List ကို စတင် သတ်မှတ်မယ်
// GitHub main API endpoint ကို ထိန်းသိမ်းထားပြီး export success သာ usage တိုးစေမည်။
const API_KEYS_STORAGE_KEY = "redcat.apiKeys";
const API_PROVIDERS = [
  {
    id: "gemini", name: "Google Gemini", nameMm: "Google Gemini", optional: true,
    placeholder: "Gemini API key ကို ဒီမှာ paste လုပ်ပါ", placeholderEn: "Paste your Gemini API key here",
    getKeyUrl: "https://aistudio.google.com/app/apikey", getKeyLabel: "Google AI Studio API keys ရယူရန်", getKeyLabelEn: "Get Google AI Studio API keys",
    helpSteps: ["Google AI Studio ကိုဖွင့်ပြီး sign in ဝင်ပါ။", "Create API key ကိုနှိပ်ပြီး project တစ်ခုရွေးပါ။", "Key ကိုကူးပြီး အပေါ်တွင် paste လုပ်ပါ."],
    helpStepsEn: ["Open Google AI Studio and sign in.", "Choose Create API key, then select a project.", "Copy the key and paste it above."],
    helpNote: "စမ်းသပ်ရန်အတွက် Free tier ဖြင့် လုံလောက်ပါသည်။", helpNoteEn: "The free tier is enough for testing.",
    purpose: "ခေါင်းစဉ်/ဇာတ်ညွှန်း/ပုံ ဖန်တီးခြင်း", purposeEn: "Titles, scripts, and images"
  },
  {
    id: "assemblyai", name: "AssemblyAI", nameMm: "AssemblyAI", optional: true,
    placeholder: "AssemblyAI API key ကို ဒီမှာ paste လုပ်ပါ", placeholderEn: "Paste your AssemblyAI API key here",
    getKeyUrl: "https://www.assemblyai.com/app/account", getKeyLabel: "AssemblyAI API keys ရယူရန်", getKeyLabelEn: "Get AssemblyAI API keys",
    helpSteps: ["assemblyai.com သို့ဝင်ပြီး sign up / sign in လုပ်ပါ။", "Account → API keys သို့သွားပါ။", "Key ကိုကူးပြီး အပေါ်တွင် paste လုပ်ပါ."],
    helpStepsEn: ["Open assemblyai.com and sign up or sign in.", "Go to Account → API keys.", "Copy the key and paste it above."],
    helpNote: "အသံမှ စာသားသို့ (Transcription) အတွက် အသုံးပြုသည်။", helpNoteEn: "Used for audio transcription.",
    purpose: "အသံမှ စာသားထုတ်ယူခြင်း (Transcription)", purposeEn: "Audio transcription"
  }
];
const GEMINI_API_URL = "https://redcatpro-backend.onrender.com/verify-api-key";
function readApiKeys() { try { const value = JSON.parse(localStorage.getItem(API_KEYS_STORAGE_KEY) || "{}"); return value && typeof value === "object" ? value : {}; } catch (_) { return {}; } }
window.getApiKey = function getApiKey(providerId) { return String(readApiKeys()[providerId] || "").trim(); };
window.getGeminiKey = function getGeminiKey() { return window.getApiKey("gemini"); };
function isApiKeyDebugEnabled() {
  try {
    return window.RED_CAT_DEBUG === true ||
      localStorage.getItem("redcat.debug") === "true" ||
      localStorage.getItem("redcat.debug") === "1";
  } catch (_) { return window.RED_CAT_DEBUG === true; }
}
function logApiKeyAttachment(providerId, key, endpoint) {
  if (!isApiKeyDebugEnabled()) return;
  const attached = Boolean(key);
  console.log(`[Red Cat API] ${endpoint}: ${providerId} key ${attached ? "attached" : "omitted"}${attached ? ` (last 4: ${key.slice(-4)})` : ""}`);
}
function appendProviderKeys(formData, providers = ["gemini"], endpoint = "AI request") {
  providers.forEach((id) => {
    const key = window.getApiKey(id);
    if (key) formData.append(`${id}_api_key`, key);
    logApiKeyAttachment(id, key, endpoint);
  });
  return formData;
}
function appendGeminiKey(formData, endpoint = "AI request") { return appendProviderKeys(formData, ["gemini"], endpoint); }
function geminiKeyPayload(payload = {}, endpoint = "AI request") {
  const key = window.getApiKey("gemini");
  logApiKeyAttachment("gemini", key, endpoint);
  return key ? { ...payload, gemini_api_key: key } : payload;
}
function maskedApiKey(key) { return key ? `••••••••${key.slice(-4)}` : ""; }
function localizedApiVerificationReason(reason, networkFailure = false) {
  if (networkFailure) return uiText("Could not reach the verification service. Check your connection and try again.", "စစ်ဆေးရေးဝန်ဆောင်မှုသို့ မချိတ်ဆက်နိုင်ပါ။ အင်တာနက်ကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။");
  const text = String(reason || "").toLowerCase();
  if (/quota|rate.?limit|429|resource.?exhausted/.test(text)) return uiText("The key quota or rate limit was reached. Try again later.", "Key quota သို့မဟုတ် တောင်းဆိုမှုကန့်သတ်ချက် ပြည့်နေပါသည်။ ခဏနေပြီး ထပ်ကြိုးစားပါ။");
  if (/timeout|timed out|network|connection|unavailable|could not reach/.test(text)) return uiText("The verification service is temporarily unavailable. Try again shortly.", "စစ်ဆေးရေးဝန်ဆောင်မှုကို ယာယီအသုံးမပြုနိုင်ပါ။ ခဏနေပြီး ထပ်ကြိုးစားပါ။");
  if (/invalid|unauthorized|unauthenticated|401|403|rejected|permission/.test(text)) return uiText("The key was rejected. Check that it was copied correctly.", "Key ကို လက်မခံပါ။ မှန်ကန်စွာ ကူးယူထားကြောင်း စစ်ဆေးပါ။");
  return uiText("The key could not be verified. Check it and try again.", "Key ကို အတည်မပြုနိုင်ပါ။ စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။");
}
function showApiKeyToast(message) { const toast = document.getElementById("api-key-toast"); if (!toast) return; toast.textContent = message; toast.classList.add("visible"); clearTimeout(showApiKeyToast.timer); showApiKeyToast.timer = setTimeout(() => toast.classList.remove("visible"), 1500); }
function apiI18n(en, mm) { return `<span data-en="${en}" data-mm="${mm}">${mm}</span>`; }
function renderApiProviderCards() {
  const list = document.getElementById("api-provider-list"); if (!list) return;
  list.innerHTML = API_PROVIDERS.map((provider) => {
    const steps = provider.helpSteps.map((step, i) => `<li><span data-en="${provider.helpStepsEn[i]}" data-mm="${step}">${step}</span></li>`).join("");
    return `<article class="api-provider-card" data-provider="${provider.id}">
      <div class="api-provider-header"><div><h4>${apiI18n(provider.name, provider.nameMm)} <span class="api-optional-badge">${apiI18n("Optional", "ရွေးချယ်နိုင်သည်")}</span></h4><span id="${provider.id}-key-status" class="api-status-pill not-set">${apiI18n("Not set", "မသတ်မှတ်ရသေး")}</span></div><a href="${provider.getKeyUrl}" target="_blank" rel="noopener" class="api-link">${apiI18n(provider.getKeyLabelEn, provider.getKeyLabel)} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a></div>
      <span class="api-purpose-badge">${apiI18n(provider.purposeEn, provider.purpose)}</span>
      <div class="api-key-input-row"><div class="api-key-input-wrap"><input id="${provider.id}-key-input" type="text" class="input-field api-key-input" autocomplete="off" spellcheck="false" placeholder="${provider.placeholderEn}" data-en-placeholder="${provider.placeholderEn}" data-mm-placeholder="${provider.placeholder}" aria-describedby="${provider.id}-key-helper" autocapitalize="off" readonly><button class="btn-icon api-key-toggle" data-provider="${provider.id}" type="button" aria-label="Show or hide key" data-en-aria-label="Show or hide key" data-mm-aria-label="Key ပြ/ဖျောက်ရန်"><i class="fa-solid fa-eye" aria-hidden="true"></i></button></div></div>
      <div class="api-provider-actions"><button id="${provider.id}-key-save" class="btn-generate api-key-save" data-provider="${provider.id}" type="button">${apiI18n("Save", "သိမ်းရန်")}</button><button id="${provider.id}-key-change" class="btn-outline api-key-change" data-provider="${provider.id}" type="button" hidden>${apiI18n("Change key", "ပြောင်းမည်")}</button><button id="${provider.id}-key-cancel" class="btn-outline api-key-cancel" data-provider="${provider.id}" type="button" hidden>${apiI18n("Cancel", "မလုပ်တော့ပါ")}</button><button id="${provider.id}-key-test" class="btn-outline api-key-test" data-provider="${provider.id}" type="button">${apiI18n("Test", "စမ်းသပ်ရန်")}</button><button id="${provider.id}-key-clear" class="api-icon-button api-key-clear" data-provider="${provider.id}" type="button" aria-label="Clear saved API key" data-en-aria-label="Clear saved API key" data-mm-aria-label="သိမ်းထားသော API key ဖျက်ရန်"><i class="fa-solid fa-trash" aria-hidden="true"></i></button></div>
      <p id="${provider.id}-key-helper" class="api-helper">${apiI18n("Stored in this browser and sent with matching requests. Optional.", "ဒီ browser ထဲမှာသာ သိမ်းပြီး သက်ဆိုင်ရာ request များနှင့်အတူ ပို့ပါမည်။ ရွေးချယ်နိုင်ပါသည်။")}</p><p id="${provider.id}-key-result" class="api-key-result" role="status" aria-live="polite"></p>
      <details class="api-how-to"><summary>${apiI18n(`How to get a ${provider.name} key`, `${provider.nameMm} key ရယူနည်း`)}</summary><ol>${steps}</ol><a href="${provider.getKeyUrl}" target="_blank" rel="noopener">${apiI18n(provider.getKeyLabelEn, provider.getKeyLabel)}</a><p>${apiI18n(provider.helpNoteEn, provider.helpNote)}</p></details>
    </article>`;
  }).join("");
}
function setupGeminiApiKeySettings() {
  renderApiProviderCards();
  API_PROVIDERS.forEach((provider) => {
    const id = provider.id;
    const input = document.getElementById(`${id}-key-input`);
    const status = document.getElementById(`${id}-key-status`);
    const result = document.getElementById(`${id}-key-result`);
    const save = document.getElementById(`${id}-key-save`);
    const change = document.getElementById(`${id}-key-change`);
    const cancel = document.getElementById(`${id}-key-cancel`);
    const test = document.getElementById(`${id}-key-test`);
    const clear = document.getElementById(`${id}-key-clear`);
    const toggle = document.querySelector(`.api-key-toggle[data-provider="${id}"]`);

    const render = () => {
      const key = window.getApiKey(id);
      const editing = input.dataset.editing === "true";
      const revealed = input.dataset.revealed === "true";
      status.innerHTML = apiI18n(key ? "Saved ✓" : "Not set", key ? "သိမ်းပြီး ✓" : "မသတ်မှတ်ရသေး");
      status.className = `api-status-pill ${key ? "saved" : "not-set"}`;
      input.readOnly = !!key && !editing;
      input.type = "text";
      input.value = editing ? input.value : (key ? (revealed ? key : maskedApiKey(key)) : "");
      input.dataset.masked = key && !revealed && !editing ? "true" : "false";
      input.placeholder = key && !editing ? "" : (getUiLanguage() === "en" ? provider.placeholderEn : provider.placeholder);
      change.hidden = !key || editing;
      cancel.hidden = !editing;
      save.textContent = getUiLanguage() === "en" ? "Save" : "သိမ်းရန်";
      toggle.innerHTML = `<i class="fa-solid fa-eye${revealed ? "-slash" : ""}" aria-hidden="true"></i>`;
      toggle.setAttribute("aria-pressed", revealed ? "true" : "false");
    };

    input.addEventListener("focus", () => {
      if (!input.readOnly) return;
      // Keep the masked value in place; focusing must never clear a saved key.
      input.select();
    });
    input.addEventListener("input", () => {
      if (input.dataset.editing === "true") input.dataset.revealed = "false";
    });

    change.addEventListener("click", () => {
      input.dataset.editing = "true";
      input.dataset.revealed = "false";
      input.value = "";
      input.readOnly = false;
      input.focus();
      result.textContent = "";
      render();
      input.focus();
    });
    cancel.addEventListener("click", () => {
      input.dataset.editing = "false";
      input.dataset.revealed = "false";
      result.textContent = "";
      render();
    });
    toggle.addEventListener("click", () => {
      const key = window.getApiKey(id);
      if (key && input.dataset.editing !== "true") {
        input.dataset.revealed = input.dataset.revealed === "true" ? "false" : "true";
        render();
      } else if (input.dataset.editing === "true") {
        input.type = input.type === "password" ? "text" : "password";
      }
    });

    save.addEventListener("click", () => {
      const editing = input.dataset.editing === "true";
      const existing = window.getApiKey(id);
      const value = editing ? input.value.trim() : existing;
      if (!value) {
        result.textContent = uiText("Enter an API key before saving.", "သိမ်းဆည်းရန် API key ကို ထည့်ပါ။");
        return;
      }
      const keys = readApiKeys();
      keys[id] = value;
      keys.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(API_KEYS_STORAGE_KEY, JSON.stringify(keys));
      } catch (_) {
        result.textContent = uiText("Could not save the key in this browser.", "ဤ browser ထဲတွင် key ကို သိမ်း၍မရပါ။");
        return;
      }
      input.dataset.editing = "false";
      input.dataset.revealed = "false";
      render();
      result.textContent = "";
      window.dispatchEvent(new Event("redcat:gemini-key-changed"));
      showApiKeyToast(uiText("Saved ✓", "သိမ်းဆည်းပြီးပါပြီ ✓"));
    });

    clear.addEventListener("click", () => {
      const keys = readApiKeys();
      delete keys[id];
      keys.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(API_KEYS_STORAGE_KEY, JSON.stringify(keys));
      } catch (_) {
        result.textContent = uiText("Could not clear the saved key in this browser.", "ဤ browser ထဲမှ သိမ်းထားသော key ကို ရှင်း၍မရပါ။");
        return;
      }
      input.dataset.editing = "false";
      input.dataset.revealed = "false";
      render();
      result.textContent = "";
      window.dispatchEvent(new Event("redcat:gemini-key-changed"));
      showApiKeyToast(uiText("Cleared", "ဖျက်ပြီးပါပြီ"));
    });

    test.addEventListener("click", async () => {
      const key = window.getApiKey(id) || (input.dataset.editing === "true" ? input.value.trim() : "");
      if (!key) {
        result.textContent = uiText("Enter or save a key first.", "Key ကို အရင်ထည့်ပါ သို့မဟုတ် သိမ်းပါ။");
        return;
      }
      test.disabled = true;
      result.textContent = uiText("Testing…", "စမ်းသပ်နေသည်…");
      try {
        const form = new FormData();
        form.append("provider", id);
        form.append(`${id}_api_key`, key);
        logApiKeyAttachment(id, key, "/verify-api-key");
        const response = await fetch(GEMINI_API_URL, { method: "POST", body: form });
        let data = {};
        try { data = await response.json(); } catch (_) {}
        if (response.ok && data.ok === true) {
          if (window.getApiKey(id)) {
            status.innerHTML = apiI18n("Saved ✓", "သိမ်းပြီး ✓");
            status.className = "api-status-pill saved";
          } else {
            status.innerHTML = apiI18n("Not set", "မသတ်မှတ်ရသေး");
            status.className = "api-status-pill not-set";
          }
          result.textContent = uiText("Valid — the key was accepted.", "မှန်ကန်ပါသည် — key ကို လက်ခံပြီးပါပြီ။");
        } else {
          status.innerHTML = apiI18n("Invalid", "မမှန်ကန်ပါ");
          status.className = "api-status-pill invalid";
          result.textContent = `${uiText("Invalid", "မမှန်ကန်ပါ")}: ${localizedApiVerificationReason(data.reason)}`;
        }
      } catch (_) {
        status.innerHTML = apiI18n("Invalid", "မမှန်ကန်ပါ");
        status.className = "api-status-pill invalid";
        result.textContent = localizedApiVerificationReason("", true);
      } finally {
        test.disabled = false;
      }
    });

    input.dataset.editing = "false";
    input.dataset.revealed = "false";
    render();
  });
}
document.addEventListener("DOMContentLoaded", setupGeminiApiKeySettings);
const API_URL = "https://redcatpro-backend.onrender.com/generate";
const TTS_API_URL = "https://redcatpro-backend.onrender.com/tts";
const AUTO_API_URL = "https://redcatpro-backend.onrender.com/generate-auto";

document.addEventListener("DOMContentLoaded", () => {
  changeLanguage(getUiLanguage());
});

function refreshPlanUsageUI() {
  const planUsage = window.RedCatPlanUsage;
  if (!planUsage) return;

  const summary = planUsage.getUsageSummary();
  const planBadge = document.getElementById("current-plan-badge");
  const totalCount = document.getElementById("usage-total-count");
  const dailyCount = document.getElementById("usage-daily-count");
  const weeklyCount = document.getElementById("usage-weekly-count");
  const dashboardExportStatus = document.getElementById("dashboard-export-status");

  const planName = String(summary.plan.name || "Free");
  const planKey = String(summary.planKey || summary.plan.key || planName).toLowerCase();
  const localizedPlanName = planKey === "free"
    ? profileText("freePlanShort")
    : planKey === "paid"
      ? profileText("paidPlanShort")
      : planName;
  const localizedPlanLabel = planKey === "free"
    ? profileText("freePlan")
    : planKey === "paid"
      ? profileText("paidPlan")
      : `${localizedPlanName} ${profileText("planSuffix")}`;
  if (planBadge) {
    const badgeLabel = planBadge.querySelector("#profile-plan-name");
    if (badgeLabel) badgeLabel.textContent = localizedPlanLabel;
    else planBadge.textContent = localizedPlanLabel;
  }
  if (totalCount) totalCount.textContent = profileNumberText(profileNumber(summary.usage.totalCount));
  if (dailyCount) {
    const limit = summary.plan.limits.dailyExports;
    dailyCount.textContent = `${profileNumberText(profileNumber(summary.usage.dailyCount))} / ${limit == null ? profileText("unlimited") : profileNumberText(profileNumber(limit))}`;
  }
  if (weeklyCount) {
    const limit = summary.plan.limits.weeklyExports;
    weeklyCount.textContent = `${profileNumberText(profileNumber(summary.usage.weeklyCount))} / ${limit == null ? profileText("unlimited") : profileNumberText(profileNumber(limit))}`;
  }
  if (dashboardExportStatus) {
    const planLabel = `${localizedPlanName} ${uiText("Plan", "အစီအစဉ်")}`;
    const dailyLimit = summary.plan.limits.dailyExports;
    dashboardExportStatus.textContent = dailyLimit == null
      ? `${planLabel}: ${uiText("Unlimited exports today", "ယနေ့ ထုတ်ယူမှု အကန့်အသတ်မရှိ")}`
      : `${planLabel}: ${Math.max(0, dailyLimit - summary.usage.dailyCount)}/${dailyLimit} ${uiText("Exports remaining today", "ယနေ့ ထုတ်ယူရန် ကျန်ရှိသည်")}`;
  }
  renderProfileDashboard(summary);
}

const generatedVideoUrls = Object.create(null);

function showRenderStatus(previewBox) {
  const status = document.createElement("div");
  status.className = "render-status";
  status.setAttribute("role", "status");
  status.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><p>${uiText("Rendering video… Please wait.", "ဗီဒီယိုကို ဖန်တီးနေပါသည်… ခဏစောင့်ပါ။")}</p>`;
  status.style.cssText = "position:absolute; inset:0; z-index:15; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:10px; color:white; background:rgba(0,0,0,.58); text-align:center; pointer-events:none;";
  previewBox.appendChild(status);
  return status;
}

function showGeneratedVideo(studio, blob) {
  const sectionId = studio === "auto" ? "auto-studio" : studio === "commentary" ? "commentary-studio" : "dashboard";
  const previewId = studio === "auto" ? "preview-autostudio" : studio === "commentary" ? "preview-commentary" : "preview-dashboard";
  // Commentary Studio has no separate visual delete button; never hide the
  // dashboard's button when a commentary video is rendered.
  const deleteButtonId = studio === "auto" ? "delete-auto-visual" : studio === "dashboard" ? "delete-dash-visual" : null;
  const previewBox = document.getElementById(previewId);
  if (!previewBox) return;

  previewBox.querySelectorAll(".generated-output-video, .btn-download-icon").forEach((element) => element.remove());
  const oldUrl = generatedVideoUrls[studio];
  if (oldUrl) URL.revokeObjectURL(oldUrl);

  const videoUrl = URL.createObjectURL(blob);
  generatedVideoUrls[studio] = videoUrl;
  const video = document.createElement("video");
  video.id = `generated-video-${studio}`;
  video.className = "generated-output-video";
  video.src = videoUrl;
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  const playbackRateElement = studio === "auto"
    ? document.getElementById("voice-speed-slider-auto")
    : studio === "commentary"
      ? document.getElementById("voice-speed-slider-commentary")
      : isUploadedAudioMode("dash")
        ? document.getElementById("dash-audio-speed")
        : document.getElementById("voice-speed-slider-dash");
  // Original commentary keeps the uploaded video's own audio untouched.
  video.playbackRate = studio === "commentary" && commentaryMode === "original"
    ? 1
    : Number(playbackRateElement?.value || localStorage.getItem(AUDIO_SPEED_KEY) || 1);
  video.controlsList = "nofullscreen";
  video.setAttribute("controlsList", "nofullscreen");
  video.style.cssText = "position:absolute; inset:0; z-index:1; width:100%; height:100%; object-fit:contain; background:#000;";
  previewBox.prepend(video);

  const placeholder = previewBox.querySelector(".preview-text");
  if (placeholder) placeholder.style.display = "none";

  const download = document.createElement("a");
  download.className = "btn-download-icon";
  download.href = videoUrl;
  download.download = studio === "auto" ? "redcat-auto-video.mp4" : studio === "commentary" ? "redcat-commentary-video.mp4" : "motivation_video.mp4";
  download.title = uiText("Download Video", "ဗီဒီယိုကို ဒေါင်းလုဒ်လုပ်ရန်");
  download.setAttribute("aria-label", download.title);
  download.innerHTML = '<i class="fa-solid fa-download" aria-hidden="true"></i>';
  previewBox.appendChild(download);
  syncPlatformPreviewMedia();
  if (studio === "dashboard") updateDashboardPreviewEffects();

  const deleteButton = deleteButtonId ? document.getElementById(deleteButtonId) : null;
  if (deleteButton) deleteButton.style.display = "none";
}

const AUTO_STUDIO_DURATION_KEY = "redcat.duration";
const DURATION_OPTIONS = Object.freeze([
  { value: "60s", labelKey: "autoStudio.duration60s", mockLines: 3 },
  { value: "3m", labelKey: "autoStudio.duration3m", mockLines: 5 },
  { value: "5m", labelKey: "autoStudio.duration5m", mockLines: 6 },
  { value: "8m", labelKey: "autoStudio.duration8m", mockLines: 7 },
  { value: "10m", labelKey: "autoStudio.duration10m", mockLines: 8 },
  { value: "15m", labelKey: "autoStudio.duration15m", mockLines: 9 },
]);
const AUTO_STUDIO_PROMPTS = Object.freeze({
  logo: "Design a minimalist channel logo for {{brand_name}}, style {{style}}, primary color {{primary_color}}, background {{background}}, flat vector, centered, no text artifacts, 1024x1024, transparent PNG.",
  watermark: "Create a subtle {{font_style}} text watermark reading '{{text}}', opacity {{opacity}}%, positioned {{position}}, transparent background, PNG, 1024x256.",
});
const AUTO_STUDIO_LOGO_SETTINGS_KEY = "redcat.logoSettings";
const AUTO_STUDIO_LOGO_POSITION_KEY = "redcat.logoPosition";
const AUTO_STUDIO_LOGO_POSITIONS = Object.freeze([
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
  "center",
]);

const AUTO_STUDIO_I18N = {
  en: {
    "autoStudio.modeLegend": "Starting point",
    "autoStudio.modeScript": "My Script",
    "autoStudio.modeCategory": "AI Script",
    "autoStudio.scriptLabel": "My Script",
    "autoStudio.scriptPlaceholder": "Enter your script here...",
    "autoStudio.titleLabel": "Title",
    "autoStudio.myTitlePlaceholder": "e.g. — A guide to success",
    "autoStudio.ideaTitlePlaceholder": "Choose one of the generated ideas.",
    "autoStudio.categoryLabel": "Choose a category",
    "autoStudio.categoryMotivation": "Motivation",
    "autoStudio.categoryBusiness": "Business",
    "autoStudio.categoryHealth": "Health",
    "autoStudio.categoryStory": "Story",
    "autoStudio.customCategoryLabel": "Custom category",
    "autoStudio.customCategoryPlaceholder": "Type a category (e.g. history)",
    "autoStudio.customCategoryAria": "Custom category",
    "autoStudio.categoryHint": "Choose or type a category first",
    "autoStudio.durationLabel": "Video duration",
    "autoStudio.duration60s": "60 seconds",
    "autoStudio.duration3m": "3 minutes",
    "autoStudio.duration5m": "5 minutes",
    "autoStudio.duration8m": "8 minutes",
    "autoStudio.duration10m": "10 minutes",
    "autoStudio.duration15m": "15 minutes",
    "autoStudio.logoCardTitle": "Logo and Watermark",
    "autoStudio.photoLogoTitle": "Photo Logo",
    "autoStudio.textWatermarkTitle": "Text Watermark",
    "autoStudio.watermarkFontLabel": "Font style",
    "autoStudio.watermarkColorLabel": "Text color",
    "autoStudio.savePhotoLogo": "Save Photo Logo",
    "autoStudio.saveTextWatermark": "Save Text Watermark",
    "autoStudio.logoUploadText": "Upload logo image",
    "autoStudio.logoUploadFormats": "(PNG / JPG / SVG)",
    "autoStudio.logoThumbnailAlt": "Logo thumbnail",
    "autoStudio.removeLogo": "Remove logo",
    "autoStudio.useTextWatermark": "Use text watermark",
    "autoStudio.watermarkTextLabel": "Watermark text",
    "autoStudio.watermarkTextPlaceholder": "e.g. @RedCatPro",
    "autoStudio.watermarkSizeLabel": "Watermark text size",
    "autoStudio.watermarkOpacityLabel": "Watermark text opacity",
    "autoStudio.logoPositionLabel": "Logo position",
    "autoStudio.positionTopLeft": "Top left",
    "autoStudio.positionTopRight": "Top right",
    "autoStudio.positionBottomLeft": "Bottom left",
    "autoStudio.positionBottomRight": "Bottom right",
    "autoStudio.positionCenter": "Center",
    "autoStudio.logoWidthLabel": "Logo width",
    "autoStudio.logoOpacityLabel": "Logo opacity",
    "autoStudio.decreaseLogoWidth": "Decrease logo width",
    "autoStudio.increaseLogoWidth": "Increase logo width",
    "autoStudio.copyButton": "Copy",
    "autoStudio.promptCopied": "Copied ✓",
    "autoStudio.promptCopyFailed": "Could not copy. Please try again.",
    "autoStudio.generateIdeas": "Generate Titles",
    "autoStudio.ideaListHeading": "10 title ideas — choose one",
    "autoStudio.generateScript": "Generate Script",
    "autoStudio.scriptPreviewLabel": "Script preview",
    "autoStudio.scriptPreviewPlaceholder": "Generate a script after selecting an idea.",
    "autoStudio.generateVideo": "Generate AI Video",
    "autoStudio.ideaTemplate1": "မင်းသိထားသင့်တဲ့ {{category}} အကြောင်း ၅ ချက်",
    "autoStudio.ideaTemplate2": "{{category}} မှာ လူအများ သတိမထားမိတဲ့ အမှန်တရား",
    "autoStudio.ideaTemplate3": "ဒီ {{category}} အချက်က မင်းရဲ့အမြင်ကို ပြောင်းလဲစေမယ်",
    "autoStudio.ideaTemplate4": "{{category}} ကို စတင်သူတိုင်း သိထားရမယ့် အခြေခံ ၅ ချက်",
    "autoStudio.ideaTemplate5": "အချိန်တိုအတွင်း {{category}} ကို နားလည်ဖို့ လမ်းညွှန်",
    "autoStudio.ideaTemplate6": "{{category}} အောင်မြင်ဖို့ ရှောင်သင့်တဲ့ အမှား ၃ ခု",
    "autoStudio.ideaTemplate7": "{{category}} နဲ့ ပတ်သက်ပြီး ဒီနေ့ လုပ်နိုင်မယ့် လက်တွေ့နည်းလမ်း",
    "autoStudio.ideaTemplate8": "ကျွမ်းကျင်သူတွေ မပြောပြတဲ့ {{category}} ရဲ့ အရေးကြီးဆုံးအချက်",
    "autoStudio.ideaTemplate9": "ဒီ {{category}} နည်းလမ်းက ရလဒ်ကောင်းတစ်ခု ဖန်တီးပေးနိုင်တယ်",
    "autoStudio.ideaTemplate10": "{{category}} အကြောင်း စိတ်ဝင်စားစရာ အချက် ၁၀ ချက်",
    "autoStudio.mockScript1": "ဒီနေ့ အဓိက အကြောင်းအရာကို အတူတကွ လေ့လာကြပါမယ်။",
    "autoStudio.mockScript2": "အရေးကြီးဆုံးက အချက်အလက်ကို နားလည်ပြီး လက်တွေ့အသုံးချနိုင်ဖို့ ဖြစ်ပါတယ်။",
    "autoStudio.mockScript3": "သေးငယ်တဲ့ ခြေလှမ်းတစ်ခုကနေ စတင်ပြီး တစ်ဆင့်ချင်း တိုးတက်အောင် လုပ်ဆောင်ပါ။",
    "autoStudio.mockScript4": "အခက်အခဲတွေကို သင်ခန်းစာအဖြစ်ယူပြီး ကြိုးစားမှုကို ဆက်လက်ထိန်းသိမ်းပါ။",
    "autoStudio.mockScript5": "သင့်ရဲ့ ရည်မှန်းချက်နဲ့ ကိုက်ညီတဲ့ နည်းလမ်းကို ရွေးချယ်ပါ။",
    "autoStudio.mockScript6": "တိုးတက်မှုကို ပုံမှန်စစ်ဆေးပြီး လိုအပ်သလို ပြင်ဆင်ပါ။",
    "autoStudio.mockScript7": "နေ့စဉ်လုပ်ဆောင်ချက်လေးတွေက ရေရှည်ရလဒ်ကို ဖန်တီးပေးနိုင်ပါတယ်။",
    "autoStudio.mockScript8": "အရေးကြီးတာက စတင်ခြင်း၊ သင်ယူခြင်းနဲ့ ရှေ့ဆက်ခြင်းပါပဲ။",
    "autoStudio.mockScript9": "ဒီနေ့ရရှိတဲ့ အသိပညာကို ကိုယ့်ရဲ့နောက်တစ်ဆင့်အတွက် အသုံးချလိုက်ပါ။",
    "autoStudio.enterScript": "Enter your script first.",
    "autoStudio.chooseCategory": "Choose or type a category first.",
    "autoStudio.chooseIdea": "Select a title idea and generate a script first.",
    "autoStudio.planControlsError": "The export controls failed to load. Refresh the page and try again.",
    "autoStudio.planLimitReached": "The {{plan}} plan's {{period}} export limit has been reached.",
    "autoStudio.daily": "daily",
    "autoStudio.weekly": "weekly",
    "autoStudio.generationFailed": "AI video generation failed. Please try again.",
    "autoStudio.writingScript": "Writing Script...",
    "autoStudio.generatingVoice": "Generating Voice...",
    "autoStudio.fetchingImages": "Creating AI images...",
    "autoStudio.renderingVideo": "Rendering Video...",
    "autoStudio.generationNote": "Creating your video, voice and visuals. This may take a few minutes.",
    "autoStudio.generating": "Generating AI video…",
    "autoStudio.downloadVideo": "Download Video",
    "autoStudio.copyPrompt": "Copy AI prompt",
    "autoStudio.promptsCopied": "AI prompt templates copied.",
    "autoStudio.promptsCopyFailed": "Copy failed. Select and copy the templates below.",
    "autoStudio.promptDetailsTitle": "Copy AI prompt",
    "autoStudio.logoPromptLabel": "Logo prompt",
    "autoStudio.watermarkPromptLabel": "Watermark prompt",
    "autoStudio.logoPrompt": AUTO_STUDIO_PROMPTS.logo,
    "autoStudio.watermarkPrompt": AUTO_STUDIO_PROMPTS.watermark,
  },
  my: {
    "autoStudio.modeLegend": "စတင်မည့် နည်းလမ်း",
    "autoStudio.modeScript": "ကိုယ်ပိုင် ဇာတ်ညွှန်း",
    "autoStudio.modeCategory": "AI ဇာတ်ညွှန်း",
    "autoStudio.scriptLabel": "ကိုယ်ပိုင် ဇာတ်ညွှန်း",
    "autoStudio.scriptPlaceholder": "သင့်ဇာတ်ညွှန်းကို ဒီမှာ ထည့်ပါ...",
    "autoStudio.titleLabel": "ခေါင်းစဉ်",
    "autoStudio.myTitlePlaceholder": "ဥပမာ — အောင်မြင်မှုဆီသို့ လမ်းညွှန်",
    "autoStudio.ideaTitlePlaceholder": "ထုတ်ပေးထားသော ခေါင်းစဉ်တစ်ခုကို ရွေးပါ။",
    "autoStudio.categoryLabel": "အမျိုးအစား ရွေးပါ",
    "autoStudio.categoryMotivation": "စိတ်ဓာတ်မြှင့်တင်ရေး",
    "autoStudio.categoryBusiness": "စီးပွားရေး",
    "autoStudio.categoryHealth": "ကျန်းမာရေး",
    "autoStudio.categoryStory": "ဇာတ်လမ်း",
    "autoStudio.customCategoryLabel": "စိတ်ကြိုက် အမျိုးအစား",
    "autoStudio.customCategoryPlaceholder": "သင့်အမျိုးအစား ရိုက်ထည့်ပါ (ဥပမာ သမိုင်းကြောင်း)",
    "autoStudio.customCategoryAria": "စိတ်ကြိုက် အမျိုးအစား",
    "autoStudio.categoryHint": "အရင်ဆုံး အမျိုးအစား ရွေးပါ သို့မဟုတ် ရိုက်ထည့်ပါ",
    "autoStudio.durationLabel": "ဗီဒီယို ကြာချိန်",
    "autoStudio.duration60s": "၆၀ စက္ကန့်",
    "autoStudio.duration3m": "၃ မိနစ်",
    "autoStudio.duration5m": "၅ မိနစ်",
    "autoStudio.duration8m": "၈ မိနစ်",
    "autoStudio.duration10m": "၁၀ မိနစ်",
    "autoStudio.duration15m": "၁၅ မိနစ်",
    "autoStudio.logoCardTitle": "လိုဂို နှင့် Watermark",
    "autoStudio.photoLogoTitle": "ပုံ လိုဂို",
    "autoStudio.textWatermarkTitle": "စာသား Watermark",
    "autoStudio.watermarkFontLabel": "ဖောင့်စတိုင်",
    "autoStudio.watermarkColorLabel": "စာသားအရောင်",
    "autoStudio.savePhotoLogo": "ပုံလိုဂို သိမ်းမည်",
    "autoStudio.saveTextWatermark": "စာသား Watermark သိမ်းမည်",
    "autoStudio.logoUploadText": "လိုဂို ပုံ တင်ရန်",
    "autoStudio.logoUploadFormats": "(PNG / JPG / SVG)",
    "autoStudio.logoThumbnailAlt": "လိုဂို ပုံအသေး",
    "autoStudio.removeLogo": "လိုဂို ဖယ်ရှားရန်",
    "autoStudio.useTextWatermark": "စာသား Watermark ကို သုံးမည်",
    "autoStudio.watermarkTextLabel": "Watermark စာသား",
    "autoStudio.watermarkTextPlaceholder": "ဥပမာ — @RedCatPro",
    "autoStudio.watermarkSizeLabel": "Watermark စာသား အရွယ်အစား",
    "autoStudio.watermarkOpacityLabel": "Watermark စာသား အလင်းပိတ်နှုန်း",
    "autoStudio.logoPositionLabel": "လိုဂို နေရာချထားမှု",
    "autoStudio.positionTopLeft": "ဘယ်အပေါ်",
    "autoStudio.positionTopRight": "ညာအပေါ်",
    "autoStudio.positionBottomLeft": "ဘယ်အောက်",
    "autoStudio.positionBottomRight": "ညာအောက်",
    "autoStudio.positionCenter": "အလယ်",
    "autoStudio.logoWidthLabel": "လိုဂို အကျယ်",
    "autoStudio.logoOpacityLabel": "လိုဂို အလင်းပိတ်နှုန်း",
    "autoStudio.decreaseLogoWidth": "လိုဂိုအကျယ် လျှော့ရန်",
    "autoStudio.increaseLogoWidth": "လိုဂိုအကျယ် တိုးရန်",
    "autoStudio.copyButton": "ကူးယူရန်",
    "autoStudio.promptCopied": "ကူးယူပြီးပါပြီ ✓",
    "autoStudio.promptCopyFailed": "ကူးယူ၍ မရပါ။ ထပ်မံကြိုးစားပါ။",
    "autoStudio.generateIdeas": "✨ ခေါင်းစဉ် အကြံပြုချက်များ ထုတ်ပေးမည်",
    "autoStudio.ideaListHeading": "ခေါင်းစဉ် ၁၀ ခု — တစ်ခုရွေးပါ",
    "autoStudio.generateScript": "ဇာတ်ညွှန်း ထုတ်မည်",
    "autoStudio.scriptPreviewLabel": "ဇာတ်ညွှန်း အစမ်းကြည့်ရှုမှု",
    "autoStudio.scriptPreviewPlaceholder": "ခေါင်းစဉ်ရွေးပြီးနောက် ဇာတ်ညွှန်းထုတ်ပါ။",
    "autoStudio.generateVideo": "AI ဗီဒီယို ထုတ်မည်",
    "autoStudio.ideaTemplate1": "မင်းသိထားသင့်တဲ့ {{category}} အကြောင်း ၅ ချက်",
    "autoStudio.ideaTemplate2": "{{category}} မှာ လူအများ သတိမထားမိတဲ့ အမှန်တရား",
    "autoStudio.ideaTemplate3": "ဒီ {{category}} အချက်က မင်းရဲ့အမြင်ကို ပြောင်းလဲစေမယ်",
    "autoStudio.ideaTemplate4": "{{category}} ကို စတင်သူတိုင်း သိထားရမယ့် အခြေခံ ၅ ချက်",
    "autoStudio.ideaTemplate5": "အချိန်တိုအတွင်း {{category}} ကို နားလည်ဖို့ လမ်းညွှန်",
    "autoStudio.ideaTemplate6": "{{category}} အောင်မြင်ဖို့ ရှောင်သင့်တဲ့ အမှား ၃ ခု",
    "autoStudio.ideaTemplate7": "{{category}} နဲ့ ပတ်သက်ပြီး ဒီနေ့ လုပ်နိုင်မယ့် လက်တွေ့နည်းလမ်း",
    "autoStudio.ideaTemplate8": "ကျွမ်းကျင်သူတွေ မပြောပြတဲ့ {{category}} ရဲ့ အရေးကြီးဆုံးအချက်",
    "autoStudio.ideaTemplate9": "ဒီ {{category}} နည်းလမ်းက ရလဒ်ကောင်းတစ်ခု ဖန်တီးပေးနိုင်တယ်",
    "autoStudio.ideaTemplate10": "{{category}} အကြောင်း စိတ်ဝင်စားစရာ အချက် ၁၀ ချက်",
    "autoStudio.mockScript1": "ဒီနေ့ အဓိက အကြောင်းအရာကို အတူတကွ လေ့လာကြပါမယ်။",
    "autoStudio.mockScript2": "အရေးကြီးဆုံးက အချက်အလက်ကို နားလည်ပြီး လက်တွေ့အသုံးချနိုင်ဖို့ ဖြစ်ပါတယ်။",
    "autoStudio.mockScript3": "သေးငယ်တဲ့ ခြေလှမ်းတစ်ခုကနေ စတင်ပြီး တစ်ဆင့်ချင်း တိုးတက်အောင် လုပ်ဆောင်ပါ။",
    "autoStudio.mockScript4": "အခက်အခဲတွေကို သင်ခန်းစာအဖြစ်ယူပြီး ကြိုးစားမှုကို ဆက်လက်ထိန်းသိမ်းပါ။",
    "autoStudio.mockScript5": "သင့်ရဲ့ ရည်မှန်းချက်နဲ့ ကိုက်ညီတဲ့ နည်းလမ်းကို ရွေးချယ်ပါ။",
    "autoStudio.mockScript6": "တိုးတက်မှုကို ပုံမှန်စစ်ဆေးပြီး လိုအပ်သလို ပြင်ဆင်ပါ။",
    "autoStudio.mockScript7": "နေ့စဉ်လုပ်ဆောင်ချက်လေးတွေက ရေရှည်ရလဒ်ကို ဖန်တီးပေးနိုင်ပါတယ်။",
    "autoStudio.mockScript8": "အရေးကြီးတာက စတင်ခြင်း၊ သင်ယူခြင်းနဲ့ ရှေ့ဆက်ခြင်းပါပဲ။",
    "autoStudio.mockScript9": "ဒီနေ့ရရှိတဲ့ အသိပညာကို ကိုယ့်ရဲ့နောက်တစ်ဆင့်အတွက် အသုံးချလိုက်ပါ။",
    "autoStudio.enterScript": "ဇာတ်ညွှန်းကို အရင်ထည့်ပါ။",
    "autoStudio.chooseCategory": "အရင်ဆုံး အမျိုးအစား ရွေးပါ သို့မဟုတ် ရိုက်ထည့်ပါ။",
    "autoStudio.chooseIdea": "ခေါင်းစဉ်တစ်ခုရွေးပြီး ဇာတ်ညွှန်းကို အရင်ထုတ်ပါ။",
    "autoStudio.planControlsError": "ထုတ်ယူမှုစနစ် မဖွင့်နိုင်ပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပြီး ထပ်စမ်းပါ။",
    "autoStudio.planLimitReached": "{{plan}} အစီအစဉ်၏ {{period}} ထုတ်ယူမှုကန့်သတ်ချက် ပြည့်သွားပါပြီ။",
    "autoStudio.daily": "နေ့စဉ်",
    "autoStudio.weekly": "အပတ်စဉ်",
    "autoStudio.generationFailed": "AI ဗီဒီယို ဖန်တီးမှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။",
    "autoStudio.writingScript": "ဇာတ်ညွှန်း ရေးနေသည်...",
    "autoStudio.generatingVoice": "အသံ ဖန်တီးနေသည်...",
    "autoStudio.fetchingImages": "AI ပုံများ ဖန်တီးနေသည်...",
    "autoStudio.renderingVideo": "ဗီဒီယို ဖန်တီးနေသည်...",
    "autoStudio.generationNote": "ဗီဒီယို၊ အသံနှင့် ရုပ်ပုံများကို ဖန်တီးနေပါသည်။ မိနစ်အနည်းငယ် ကြာနိုင်ပါသည်။",
    "autoStudio.generating": "AI ဗီဒီယို ဖန်တီးနေသည်…",
    "autoStudio.downloadVideo": "ဗီဒီယိုကို ဒေါင်းလုဒ်လုပ်ရန်",
    "autoStudio.copyPrompt": "AI Prompt ကူးယူရန်",
    "autoStudio.promptsCopied": "AI Prompt များကို ကူးယူပြီးပါပြီ။",
    "autoStudio.promptsCopyFailed": "ကူးယူ၍ မရပါ။ အောက်ပါ Prompt များကို ရွေးပြီး ကူးယူပါ။",
    "autoStudio.promptDetailsTitle": "AI Prompt ကူးယူရန်",
    "autoStudio.logoPromptLabel": "လိုဂို Prompt",
    "autoStudio.watermarkPromptLabel": "ရေစာ Prompt",
    "autoStudio.logoPrompt": AUTO_STUDIO_PROMPTS.logo,
    "autoStudio.watermarkPrompt": AUTO_STUDIO_PROMPTS.watermark,
  },
};

function autoStudioText(key) {
  const language = getUiLanguage() === "en" ? "en" : "my";
  return AUTO_STUDIO_I18N[language][key] ?? AUTO_STUDIO_I18N.en[key] ?? key;
}

function applyAutoStudioTranslations() {
  const roots = [document.getElementById("auto-studio"), document.getElementById("commentary-studio")].filter(Boolean);
  if (!roots.length) return;
  roots.forEach((root) => root.querySelectorAll("[data-i18n]").forEach((element) => {
    let value = autoStudioText(element.dataset.i18n);
    if (element.dataset.i18nCategory !== undefined) {
      value = value.replace(/\{\{category\}\}/g, element.dataset.i18nCategory);
    }
    const attributes = element.dataset.i18nAttr;
    if (attributes) {
      attributes.split(",").map((attribute) => attribute.trim()).filter(Boolean)
        .forEach((attribute) => element.setAttribute(attribute, value));
    } else {
      element.textContent = value;
    }
  }));
}

function renderAutoStudioDurationOptions() {
  const container = document.getElementById("auto-studio-duration-options");
  if (!container) return;
  const buttons = DURATION_OPTIONS.map((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `auto-studio-duration-button${index === 0 ? " selected" : ""}`;
    button.dataset.duration = option.value;
    button.dataset.i18n = option.labelKey;
    button.setAttribute("aria-pressed", String(index === 0));
    button.textContent = autoStudioText(option.labelKey);
    return button;
  });
  container.replaceChildren(...buttons);
}

const AUTO_STUDIO_CATEGORIES = new Set(["motivation", "business", "health", "story"]);
const AUTO_STUDIO_CATEGORY_LABEL_KEYS = {
  motivation: "autoStudio.categoryMotivation",
  business: "autoStudio.categoryBusiness",
  health: "autoStudio.categoryHealth",
  story: "autoStudio.categoryStory",
};
let autoStudioPromptToastTimer = null;
let autoStudioGenerationController = null;
let autoStudioGenerationEpoch = 0;
let autoStudioMode = null;
let autoStudioSelectedIdea = "";
let autoStudioGeneratedIdeas = [];
function getAutoStudioMode() {
  const selected = document.querySelector("#auto-studio .auto-studio-mode-option.selected");
  return selected?.dataset.mode === "category" ? "category" : "script";
}

function getAutoStudioDuration() {
  const selected = document.querySelector("#auto-studio .auto-studio-duration-button.selected");
  const value = selected?.dataset.duration || "60s";
  return DURATION_OPTIONS.some((option) => option.value === value) ? value : "60s";
}

const AUTO_PHOTO_LOGO_KEY = "redcat.auto.photoLogo";
const AUTO_TEXT_WATERMARK_KEY = "redcat.auto.textWatermark";
let autoStudioLogoPosition = "top-right";
let autoStudioWatermarkPosition = "bottom-right";
let autoPhotoLogo = { fileName: "", dataUrl: "", position: "top-right", width: 100, opacity: 100 };
let autoTextWatermark = { text: "", font: "Noto Sans Myanmar", fontSize: 20, position: "bottom-right", opacity: 50, color: "#FFFFFF" };
let autoLogoSaveToastTimer = null;

function readAutoOverlaySettings() {
  try {
    autoPhotoLogo = { ...autoPhotoLogo, ...(JSON.parse(localStorage.getItem(AUTO_PHOTO_LOGO_KEY) || "{}") || {}) };
    autoTextWatermark = { ...autoTextWatermark, ...(JSON.parse(localStorage.getItem(AUTO_TEXT_WATERMARK_KEY) || "{}") || {}) };
  } catch (error) { console.warn("Could not restore Auto Studio overlay settings:", error); }
  autoStudioLogoPosition = AUTO_STUDIO_LOGO_POSITIONS.includes(autoPhotoLogo.position) ? autoPhotoLogo.position : "top-right";
  autoStudioWatermarkPosition = AUTO_STUDIO_LOGO_POSITIONS.includes(autoTextWatermark.position) ? autoTextWatermark.position : "bottom-right";
}

function showAutoLogoSavedToast() {
  const toast = document.getElementById("auto-logo-save-toast");
  if (!toast) return;
  toast.textContent = uiText("Saved ✓", "သိမ်းဆည်းပြီးပါပြီ ✓");
  toast.classList.remove("is-hidden");
  clearTimeout(autoLogoSaveToastTimer);
  autoLogoSaveToastTimer = setTimeout(() => toast.classList.add("is-hidden"), 1500);
}

function overlayPositionStyles(element, position, manual = false) {
  if (!element || manual) return;
  element.classList.toggle("overlay-center", position === "center");
  element.style.transform = position === "center" ? "translate(-50%, -50%)" : "none";
  element.style.left = position === "top-left" || position === "bottom-left" ? "12px" : position === "center" ? "50%" : "auto";
  element.style.right = position === "top-right" || position === "bottom-right" ? "12px" : "auto";
  element.style.top = position === "top-left" || position === "top-right" ? "12px" : position === "center" ? "50%" : "auto";
  element.style.bottom = position === "bottom-left" || position === "bottom-right" ? "12px" : "auto";
}

function enableAutoOverlayDrag(element, kind) {
  if (!element || element.dataset.dragReady === "true") return;
  element.dataset.dragReady = "true";
  makeDraggable(element);
  const markDragged = () => { element.dataset.manualPosition = "true"; element.classList.remove("overlay-center"); element.style.transform = "none"; };
  element.addEventListener("pointermove", (event) => { if (event.buttons) markDragged(); });
}

function applyAutoStudioLogoSettings() {
  const logo = document.getElementById("overlay-logo-auto");
  const input = document.getElementById("file-auto-logo");
  if (logo) {
    logo.style.width = `${Math.min(500, Math.max(20, Number(document.getElementById("logo-width")?.value || autoPhotoLogo.width || 100)))}px`;
    logo.style.opacity = String(Math.min(100, Math.max(0, Number(document.getElementById("logo-opacity")?.value ?? autoPhotoLogo.opacity ?? 100))) / 100);
    logo.style.display = input?.files?.[0] || autoPhotoLogo.dataUrl ? "block" : "none";
    logo.style.zIndex = "6";
    if (logo.dataset.manualPosition !== "true") overlayPositionStyles(logo, autoStudioLogoPosition);
    enableAutoOverlayDrag(logo, "photo");
  }
  const watermark = document.getElementById("overlay-wm-auto");
  if (watermark) {
    watermark.textContent = document.getElementById("auto-watermark-text")?.value ?? autoTextWatermark.text;
    watermark.style.fontFamily = document.getElementById("auto-watermark-font")?.value ?? autoTextWatermark.font;
    watermark.style.fontSize = `${Number(document.getElementById("auto-watermark-size")?.value || autoTextWatermark.fontSize || 20)}px`;
    watermark.style.opacity = String(Number(document.getElementById("auto-watermark-opacity")?.value ?? autoTextWatermark.opacity ?? 50) / 100);
    watermark.style.color = document.getElementById("auto-watermark-color")?.value || autoTextWatermark.color || "#FFFFFF";
    watermark.style.display = watermark.textContent.trim() ? "block" : "none";
    watermark.style.zIndex = "7";
    if (watermark.dataset.manualPosition !== "true") overlayPositionStyles(watermark, autoStudioWatermarkPosition);
    enableAutoOverlayDrag(watermark, "text");
  }
  document.getElementById("logo-width-value").textContent = `${Number(document.getElementById("logo-width")?.value || 100)}px`;
  document.getElementById("logo-opacity-value").textContent = `${Number(document.getElementById("logo-opacity")?.value || 100)}%`;
  document.getElementById("auto-watermark-size-value").textContent = `${Number(document.getElementById("auto-watermark-size")?.value || 20)}px`;
  document.getElementById("auto-watermark-opacity-value").textContent = `${Number(document.getElementById("auto-watermark-opacity")?.value || 50)}%`;
  document.querySelectorAll('#auto-studio [data-overlay-position="photo"] .logo-position-button').forEach((button) => { const active = button.dataset.position === autoStudioLogoPosition; button.classList.toggle("selected", active); button.setAttribute("aria-pressed", String(active)); });
  document.querySelectorAll('#auto-studio [data-overlay-position="text"] .logo-position-button').forEach((button) => { const active = button.dataset.position === autoStudioWatermarkPosition; button.classList.toggle("selected", active); button.setAttribute("aria-pressed", String(active)); });
}

function updateAutoStudioLogoControlsVisibility() { /* Both logo subsections intentionally remain visible. */ }
function saveAutoStudioLogoSettings() { saveAutoPhotoLogo(); saveAutoTextWatermark(); }

function updateAutoStudioLogoSetting(control, value) {
  const input = document.getElementById(control === "width" ? "logo-width" : "logo-opacity");
  if (input) input.value = value;
  if (control === "width") autoPhotoLogo.width = Number(value); else autoPhotoLogo.opacity = Number(value);
  applyAutoStudioLogoSettings();
}
function adjustAutoStudioLogoWidth(step) {
  const input = document.getElementById("logo-width"); if (!input) return;
  input.value = String(Math.min(500, Math.max(20, Number(input.value) + Number(step)))); updateAutoStudioLogoSetting("width", input.value);
}
function selectAutoStudioLogoPosition(position) { if (!AUTO_STUDIO_LOGO_POSITIONS.includes(position)) return; autoStudioLogoPosition = position; autoPhotoLogo.position = position; const logo = document.getElementById("overlay-logo-auto"); if (logo) { logo.dataset.manualPosition = "false"; overlayPositionStyles(logo, position); } applyAutoStudioLogoSettings(); }
function resetAutoOverlayPosition(kind) {
  if (kind === "photo") {
    autoStudioLogoPosition = autoPhotoLogo.position || "top-right";
    const logo = document.getElementById("overlay-logo-auto");
    if (logo) { logo.dataset.manualPosition = "false"; overlayPositionStyles(logo, autoStudioLogoPosition); }
  } else {
    autoStudioWatermarkPosition = autoTextWatermark.position || "bottom-right";
    const watermark = document.getElementById("overlay-wm-auto");
    if (watermark) { watermark.dataset.manualPosition = "false"; overlayPositionStyles(watermark, autoStudioWatermarkPosition); }
  }
  applyAutoStudioLogoSettings();
}

function selectAutoStudioWatermarkPosition(position) { if (!AUTO_STUDIO_LOGO_POSITIONS.includes(position)) return; autoStudioWatermarkPosition = position; autoTextWatermark.position = position; const watermark = document.getElementById("overlay-wm-auto"); if (watermark) { watermark.dataset.manualPosition = "false"; overlayPositionStyles(watermark, position); } applyAutoStudioLogoSettings(); }

function loadAutoStudioLogo(input) {
  const file = input?.files?.[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { autoPhotoLogo = { ...autoPhotoLogo, fileName: file.name, dataUrl: String(reader.result || "") }; const preview = document.getElementById("auto-logo-preview"); if (preview) { preview.src = autoPhotoLogo.dataUrl; preview.style.display = "block"; } document.getElementById("auto-logo-file-name").textContent = file.name; document.getElementById("auto-logo-file-summary").classList.remove("is-hidden"); loadOverlay(input, "auto", "logo"); applyAutoStudioLogoSettings(); };
  reader.readAsDataURL(file);
}
function removeAutoStudioLogo() { removeOverlay("auto", "logo"); autoPhotoLogo = { ...autoPhotoLogo, fileName: "", dataUrl: "" }; document.getElementById("auto-logo-file-summary")?.classList.add("is-hidden"); document.getElementById("auto-logo-preview")?.removeAttribute("src"); applyAutoStudioLogoSettings(); }
function updateAutoStudioWatermarkText(value) { autoTextWatermark.text = value; applyAutoStudioLogoSettings(); }
function updateAutoStudioWatermarkStyle(control, value) { if (control === "font") autoTextWatermark.font = value; if (control === "size") autoTextWatermark.fontSize = Number(value); if (control === "opacity") autoTextWatermark.opacity = Number(value); if (control === "color") autoTextWatermark.color = value; applyAutoStudioLogoSettings(); }
function toggleAutoStudioWatermarkMode() { applyAutoStudioLogoSettings(); }
function initializeAutoStudioLogoSettings() {
  readAutoOverlaySettings();
  const set = (id, value) => { const element = document.getElementById(id); if (element && value !== undefined) element.value = String(value); };
  set("logo-width", autoPhotoLogo.width); set("logo-opacity", autoPhotoLogo.opacity); set("auto-watermark-text", autoTextWatermark.text); set("auto-watermark-font", autoTextWatermark.font); set("auto-watermark-size", autoTextWatermark.fontSize); set("auto-watermark-opacity", autoTextWatermark.opacity); set("auto-watermark-color", autoTextWatermark.color);
  const preview = document.getElementById("auto-logo-preview");
  const overlay = document.getElementById("overlay-logo-auto");
  if (preview && autoPhotoLogo.dataUrl) {
    preview.src = autoPhotoLogo.dataUrl;
    preview.style.display = "block";
    document.getElementById("auto-logo-file-name").textContent = autoPhotoLogo.fileName;
    document.getElementById("auto-logo-file-summary").classList.remove("is-hidden");
    if (overlay) { overlay.src = autoPhotoLogo.dataUrl; overlay.style.display = "block"; }
  }
  applyAutoStudioLogoSettings();
}
function saveAutoPhotoLogo() { autoPhotoLogo = { ...autoPhotoLogo, fileName: document.getElementById("auto-logo-file-name")?.textContent || autoPhotoLogo.fileName, position: autoStudioLogoPosition, width: Number(document.getElementById("logo-width")?.value || 100), opacity: Number(document.getElementById("logo-opacity")?.value || 100), savedAt: new Date().toISOString() }; localStorage.setItem(AUTO_PHOTO_LOGO_KEY, JSON.stringify(autoPhotoLogo)); showAutoLogoSavedToast(); }
function saveAutoTextWatermark() { autoTextWatermark = { text: document.getElementById("auto-watermark-text")?.value || "", font: document.getElementById("auto-watermark-font")?.value || "Noto Sans Myanmar", fontSize: Number(document.getElementById("auto-watermark-size")?.value || 20), position: autoStudioWatermarkPosition, opacity: Number(document.getElementById("auto-watermark-opacity")?.value || 50), color: document.getElementById("auto-watermark-color")?.value || "#FFFFFF", savedAt: new Date().toISOString() }; localStorage.setItem(AUTO_TEXT_WATERMARK_KEY, JSON.stringify(autoTextWatermark)); showAutoLogoSavedToast(); }
function rerenderAutoStudioOverlaysFromControls() { applyAutoStudioLogoSettings(); }

function getAutoStudioEffectiveCategory() {
  const custom = document.getElementById("custom-category")?.value.trim() || "";
  return custom || document.getElementById("auto-category-select")?.value || "";
}

function getAutoStudioCategoryLabelForIdeas() {
  const custom = document.getElementById("custom-category")?.value.trim();
  if (custom) return custom;
  const key = AUTO_STUDIO_CATEGORY_LABEL_KEYS[document.getElementById("auto-category-select")?.value || ""];
  return key ? AUTO_STUDIO_I18N.my[key] : "";
}

function updateAutoStudioTitlePreview() {
  const title = getAutoStudioMode() === "category"
    ? document.getElementById("auto-category-title")?.value.trim()
    : document.getElementById("my-script-title")?.value.trim();
  const wrapper = document.getElementById("auto-title-preview");
  const text = document.getElementById("auto-title-preview-text");
  if (text) text.textContent = title || "";
  if (wrapper) {
    wrapper.classList.toggle("is-hidden", !title);
    wrapper.setAttribute("aria-hidden", String(!title));
  }
}

function updateAutoStudioGenerateState() {
  const mode = getAutoStudioMode();
  const category = getAutoStudioEffectiveCategory();
  const duration = getAutoStudioDuration();
  const hasDuration = DURATION_OPTIONS.some((option) => option.value === duration);
  const ideasButton = document.getElementById("btn-generate-ideas");
  const scriptButton = document.getElementById("btn-generate-script");
  const generateButton = document.getElementById("auto-generate-ai-video");
  const script = document.getElementById("auto-script-input")?.value.trim() || "";
  const generatedTitle = document.getElementById("auto-category-title")?.value.trim() || "";
  const generatedScript = document.getElementById("auto-category-script-preview-text")?.value.trim() || "";
  const categoryHint = document.getElementById("auto-category-hint");
  const ideasHint = document.getElementById("auto-studio-ideas-hint");
  const generateHint = document.getElementById("auto-studio-generate-hint");
  if (ideasButton) ideasButton.disabled = mode !== "category" || !category || !hasDuration || ideasButton.dataset.loading === "true";
  if (ideasHint) {
    const missingIdeas = !category ? uiText("Choose a category to generate title ideas.", "ခေါင်းစဉ်အကြံပြုချက်များအတွက် အမျိုးအစားရွေးပါ။") : !hasDuration ? uiText("Choose a video duration to continue.", "ဆက်လက်ရန် ဗီဒီယိုကြာချိန်ရွေးပါ။") : "";
    ideasHint.textContent = missingIdeas;
    ideasHint.classList.toggle("is-hidden", !missingIdeas);
  }
  if (scriptButton) scriptButton.disabled = mode !== "category" || !generatedTitle || scriptButton.dataset.loading === "true";
  const canGenerate = mode === "script" ? Boolean(script) : Boolean(category && hasDuration && generatedTitle && generatedScript);
  if (generateButton) generateButton.disabled = !canGenerate;
  if (categoryHint) {
    categoryHint.classList.toggle("is-hidden", Boolean(category));
    if (!category) categoryHint.textContent = uiText("Choose a category first", "အမျိုးအစားကို အရင်ရွေးချယ်ပါ။");
  }
  if (generateHint) {
    const missing = mode === "script"
      ? (!script ? uiText("Enter a script to enable video generation.", "ဗီဒီယိုဖန်တီးရန် ဇာတ်ညွှန်းထည့်ပါ။") : "")
      : (!category ? uiText("Choose a niche/category first.", "အကြောင်းအရာအမျိုးအစားကို အရင်ရွေးပါ။")
        : !hasDuration ? uiText("Choose a video duration.", "ဗီဒီယိုကြာချိန်ကို ရွေးပါ။")
        : !generatedTitle ? uiText("Generate titles and select one.", "ခေါင်းစဉ်များဖန်တီးပြီး တစ်ခုရွေးပါ။")
        : !generatedScript ? uiText("Generate the script before creating your video.", "ဗီဒီယိုမဖန်တီးမီ ဇာတ်ညွှန်းကို ဖန်တီးပါ။") : "");
    generateHint.textContent = missing;
    generateHint.classList.toggle("is-hidden", !missing);
  }
}
function clearAutoStudioIdeaWorkflow() {
  autoStudioSelectedIdea = "";
  autoStudioGeneratedIdeas = [];
  document.getElementById("auto-studio-context-warning")?.remove();
  try { localStorage.removeItem(AUTO_STUDIO_SELECTED_TITLE_KEY); } catch (_) {}
  autoIdeaRequestController?.abort();
  autoScriptRequestController?.abort();
  document.getElementById("auto-idea-items")?.replaceChildren();
  document.getElementById("auto-idea-list")?.classList.add("is-hidden");
  const title = document.getElementById("auto-category-title");
  if (title) title.value = "";
  const script = document.getElementById("auto-category-script-preview-text");
  if (script) script.value = "";
  document.getElementById("auto-category-script-preview")?.classList.add("is-hidden");
  document.getElementById("btn-generate-script")?.setAttribute("disabled", "");
  updateAutoStudioTitlePreview();
  updateAutoStudioGenerateState();
}

function updateAutoStudioCategorySelection(category) {
  const selectedCategory = AUTO_STUDIO_CATEGORIES.has(category) ? category : "";
  const hidden = document.getElementById("auto-category-select");
  if (hidden) hidden.value = selectedCategory;
  document.querySelectorAll("#auto-studio .auto-studio-category-button").forEach((button) => {
    const selected = button.dataset.category === selectedCategory;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  clearAutoStudioIdeaWorkflow();
}

function selectAutoStudioCategory(category) {
  const custom = document.getElementById("custom-category");
  if (custom) custom.value = "";
  updateAutoStudioCategorySelection(category);
}

function updateAutoStudioCustomCategory() {
  const hidden = document.getElementById("auto-category-select");
  if (hidden) hidden.value = "";
  document.querySelectorAll("#auto-studio .auto-studio-category-button").forEach((button) => {
    button.classList.remove("selected");
    button.setAttribute("aria-pressed", "false");
  });
  clearAutoStudioIdeaWorkflow();
}

function selectAutoStudioDuration(duration, persist = true) {
  const selected = DURATION_OPTIONS.some((option) => option.value === duration) ? duration : "60s";
  document.querySelectorAll("#auto-studio .auto-studio-duration-button").forEach((button) => {
    const active = button.dataset.duration === selected;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (persist) {
    try {
      localStorage.setItem(AUTO_STUDIO_DURATION_KEY, selected);
    } catch (error) {
      console.warn("Could not save Auto Studio duration:", error);
    }
  }
  // A duration change invalidates the generated script, but not the chosen title.
  clearAutoStudioGeneratedScript();
  if (autoStudioSelectedIdea) showAutoStudioContextChangeWarning();
  updateAutoStudioGenerateState();
  void refreshCaptionContent("auto");
}

const AUTO_STUDIO_SELECTED_TITLE_KEY = "redcat.auto.selectedTitle";
function clearAutoStudioGeneratedScript() {
  autoScriptRequestController?.abort();
  const output = document.getElementById("auto-category-script-preview-text");
  if (output) output.value = "";
  document.getElementById("auto-script-length-status")?.remove();
  document.getElementById("auto-category-script-preview")?.classList.add("is-hidden");
  const videoButton = document.getElementById("auto-generate-ai-video");
  if (videoButton) videoButton.disabled = true;
}
function showAutoStudioContextChangeWarning() {
  const parent = document.getElementById("auto-generate-ideas-group") || document.getElementById("auto-idea-list")?.parentElement;
  if (!parent) return;
  let warning = document.getElementById("auto-studio-context-warning");
  if (!warning) {
    warning = document.createElement("div");
    warning.id = "auto-studio-context-warning";
    warning.className = "auto-studio-context-warning";
    warning.setAttribute("role", "status");
    warning.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px;margin-top:10px;border:1px solid var(--border-color, #777);border-radius:10px;";
    const message = document.createElement("span");
    message.className = "auto-studio-context-warning-message";
    message.style.flex = "1 1 100%";
    const keep = document.createElement("button");
    keep.type = "button";
    keep.className = "btn btn-secondary";
    keep.dataset.warningAction = "keep";
    const regenerate = document.createElement("button");
    regenerate.type = "button";
    regenerate.className = "btn btn-primary";
    regenerate.dataset.warningAction = "regenerate";
    warning.append(message, keep, regenerate);
    parent.appendChild(warning);
    warning.addEventListener("click", (event) => {
      const action = event.target.closest("[data-warning-action]")?.dataset.warningAction;
      if (!action) return;
      warning.remove();
      if (action === "regenerate") {
        clearAutoStudioIdeaWorkflow();
        void generateAutoStudioIdeas();
      }
    });
  }
  const english = getUiLanguage() === "en";
  warning.querySelector(".auto-studio-context-warning-message").textContent = english
    ? "Duration/style changed — would you like to choose the title again?"
    : "ကြာချိန် ပြောင်းထားသည် — ခေါင်းစဉ်ကို ပြန်ရွေးချင်ပါသလား?";
  warning.querySelector('[data-warning-action="keep"]').textContent = english ? "Keep current title" : "ဆက်သုံးမည်";
  warning.querySelector('[data-warning-action="regenerate"]').textContent = english ? "Choose a new title" : "ခေါင်းစဉ်အသစ် ရွေးမည်";
  warning.hidden = false;
}
function selectAutoStudioIdea(title, selectedButton) {
  autoStudioSelectedIdea = title;
  try { localStorage.setItem(AUTO_STUDIO_SELECTED_TITLE_KEY, title); } catch (_) {}
  document.querySelectorAll("#auto-idea-items .idea-item").forEach((button) => {
    const selected = button === selectedButton;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const titleInput = document.getElementById("auto-category-title");
  if (titleInput) titleInput.value = title;
  clearAutoStudioGeneratedScript();
  document.getElementById("btn-generate-script")?.removeAttribute("disabled");
  document.getElementById("auto-studio-context-warning")?.remove();
  updateAutoStudioTitlePreview();
  updateAutoStudioGenerateState();
}

function generateAutoStudioIdeas() {
  const category = getAutoStudioEffectiveCategory();
  if (!category || !DURATION_OPTIONS.some((option) => option.value === getAutoStudioDuration())) return;
  clearAutoStudioIdeaWorkflow();
  const list = document.getElementById("auto-idea-items");
  const wrapper = document.getElementById("auto-idea-list");
  if (!list || !wrapper) return;
  const categoryLabel = getAutoStudioCategoryLabelForIdeas();
  const items = [];

  // TODO: Replace this client-side mock with POST /generate-ideas when that endpoint is available.
  for (let index = 1; index <= 10; index += 1) {
    const ideaKey = `autoStudio.ideaTemplate${index}`;
    const template = AUTO_STUDIO_I18N.my[ideaKey];
    const title = template.replace(/\{\{category\}\}/g, categoryLabel);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "auto-studio-title-option idea-item";
    button.dataset.i18n = ideaKey;
    button.dataset.i18nCategory = categoryLabel;
    button.setAttribute("role", "listitem");
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("title", title);
    button.textContent = title;
    button.addEventListener("click", () => selectAutoStudioIdea(title, button));
    items.push(button);
  }

  list.replaceChildren(...items);
  wrapper.classList.remove("is-hidden");
  updateAutoStudioGenerateState();
}

function generateAutoStudioScriptMock() {
  if (getAutoStudioMode() !== "category" || !autoStudioSelectedIdea) return;
  const duration = getAutoStudioDuration();
  const count = DURATION_OPTIONS.find((option) => option.value === duration)?.mockLines || DURATION_OPTIONS[0].mockLines;
  const lines = [];
  for (let index = 1; index <= count; index += 1) {
    lines.push(autoStudioText(`autoStudio.mockScript${index}`));
  }
  const output = document.getElementById("auto-category-script-preview-text");
  // Idea title is UI-only. It must never appear in the exported MP4.
  if (output) output.value = lines.join("\n\n");
  document.getElementById("auto-category-script-preview")?.classList.remove("is-hidden");
  updateAutoStudioGenerateState();
  // TODO: Replace this client-side mock with the future script-generation endpoint.
}

function resetAutoStudioPreview() {
  const preview = document.getElementById("preview-autostudio");
  if (!preview) return;
  const oldUrl = generatedVideoUrls.auto;
  if (oldUrl) {
    URL.revokeObjectURL(oldUrl);
    delete generatedVideoUrls.auto;
  }
  preview.querySelectorAll(".generated-output-video, .btn-download-icon, .auto-generation-status, .render-status, .upload-progress, .upload-progress-bar, .auto-upload-progress, .auto-progress, .platform-preview-mock, .platform-mock").forEach((element) => element.remove());
  preview.querySelectorAll("img").forEach((image) => {
    if (image.src?.startsWith("blob:")) URL.revokeObjectURL(image.src);
    image.removeAttribute("src");
    image.style.display = "none";
  });
  preview.querySelector(".preview-empty-state")?.classList.remove("is-hidden");
  const caption = document.getElementById("caption-wrapper-auto");
  if (caption) caption.style.display = "none";
  const watermark = document.getElementById("overlay-wm-auto");
  if (watermark) {
    watermark.style.display = "none";
    watermark.textContent = "";
  }
  const autoStudioRoot = document.getElementById("auto-studio");
  autoStudioRoot?.querySelectorAll(".platform-preview-mock, .platform-mock, .platform-preview").forEach((element) => element.remove());
  autoStudioRoot?.querySelectorAll(".upload-progress, .upload-progress-bar, .auto-upload-progress, .auto-progress").forEach((element) => element.remove());
  autoStudioRoot?.querySelectorAll(".workflow-step.active, .workflow-step.complete").forEach((step) => step.classList.remove("active", "complete"));
}

function rerenderAutoStudioOverlaysFromControls() {
  const logoInput = document.querySelector('#auto-studio input[type="file"][id="file-auto-logo"]');
  if (logoInput?.files?.[0]) loadAutoStudioLogo(logoInput);
  else applyAutoStudioLogoSettings();
  const watermarkImageInput = document.querySelector('#auto-studio input[type="file"][id="file-auto-watermark-image"]');
  if (watermarkImageInput?.files?.[0]) loadOverlay(watermarkImageInput, "auto", "watermark-image");
}

function toggleAutoStudioMode(mode, options = {}) {
  const selectedMode = mode === "category" ? "category" : "script";
  const changed = autoStudioMode !== selectedMode;
  if (changed && !options.initial) {
    if (autoStudioGenerationController) autoStudioGenerationController.abort();
    autoStudioGenerationEpoch += 1;
    resetAutoStudioPreview();
  }

  autoStudioMode = selectedMode;
  document.querySelectorAll("#auto-studio .auto-studio-mode-option[data-mode]").forEach((button) => {
    const selected = button.dataset.mode === selectedMode;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll("#auto-studio .auto-studio-field-wrapper[data-mode]").forEach((wrapper) => {
    if (wrapper.dataset.contentGated === "true") {
      if (wrapper.dataset.mode !== selectedMode) wrapper.classList.add("is-hidden");
      else if (wrapper.id === "auto-idea-list" && autoStudioGeneratedIdeas.length) wrapper.classList.remove("is-hidden");
      else if (wrapper.id === "auto-category-script-preview" && document.getElementById("auto-category-script-preview-text")?.value.trim()) wrapper.classList.remove("is-hidden");
      return;
    }
    wrapper.classList.toggle("is-hidden", wrapper.dataset.mode !== selectedMode);
  });
  updateAutoStudioTitlePreview();
  updateAutoStudioGenerateState();

  if (changed && !options.initial) rerenderAutoStudioOverlaysFromControls();
  void refreshCaptionContent("auto");
}

function initializeAutoStudio() {
  const root = document.getElementById("auto-studio");
  if (!root) return;
  renderAutoStudioDurationOptions();
  initializeAutoStudioLogoSettings();
  try {
    const savedSpeed = Number(localStorage.getItem(AUDIO_SPEED_KEY) || 1);
    ["dash-audio-speed", "voice-speed-slider-dash", "voice-speed-slider-auto"].forEach((id) => { const input = document.getElementById(id); if (input) input.value = String(Math.min(2, Math.max(0.5, savedSpeed))); });
  } catch (_) {}
  let savedDuration = "60s";
  try {
    savedDuration = localStorage.getItem(AUTO_STUDIO_DURATION_KEY) || "60s";
  } catch (error) {
    console.warn("Could not restore Auto Studio duration:", error);
  }
  selectAutoStudioDuration(savedDuration, true);
  try { const savedTitle = localStorage.getItem(AUTO_STUDIO_SELECTED_TITLE_KEY) || ""; if (savedTitle) { autoStudioSelectedIdea = savedTitle; const input = document.getElementById("auto-category-title"); if (input) input.value = savedTitle; } } catch (_) {}
  autoStudioMode = null;
  toggleAutoStudioMode("script", { initial: true });
  applyAutoStudioTranslations();
  updateAutoStudioGenerateState();

  root.addEventListener("input", (event) => {
    if (event.target.id === "custom-category") updateAutoStudioCustomCategory();
    if (event.target.id === "auto-script-input") updateAutoStudioGenerateState();
    if (event.target.id === "my-script-title") updateAutoStudioTitlePreview();
    if (event.target.id === "auto-category-title") { autoStudioSelectedIdea = event.target.value.trim(); try { if (autoStudioSelectedIdea) localStorage.setItem("redcat.auto.selectedTitle", autoStudioSelectedIdea); else localStorage.removeItem("redcat.auto.selectedTitle"); } catch (_) {} updateAutoStudioGenerateState(); updateAutoStudioTitlePreview(); }
  });
  root.addEventListener("click", (event) => {
    const categoryButton = event.target.closest(".auto-studio-category-button");
    if (categoryButton) selectAutoStudioCategory(categoryButton.dataset.category);
    const durationButton = event.target.closest(".auto-studio-duration-button");
    if (durationButton) selectAutoStudioDuration(durationButton.dataset.duration);
  });
}

document.addEventListener("DOMContentLoaded", initializeAutoStudio);

function showAutoStudioGenerationStatus(preview, mode) {
  preview.querySelector(".auto-generation-status")?.remove();
  const labels = mode === "category"
    ? [
        "autoStudio.writingScript",
        "autoStudio.generatingVoice",
        "autoStudio.fetchingImages",
        "autoStudio.renderingVideo",
      ]
    : [
        "autoStudio.generatingVoice",
        "autoStudio.fetchingImages",
        "autoStudio.renderingVideo",
      ];
  const overlay = document.createElement("div");
  overlay.className = "auto-generation-status";
  overlay.setAttribute("role", "status");
  overlay.setAttribute("aria-live", "polite");
  overlay.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><strong class="auto-generation-stage"></strong><div class="auto-generation-progress" aria-hidden="true"><span></span></div><p></p>';
  const note = overlay.querySelector("p");
  note.dataset.i18n = "autoStudio.generationNote";
  note.textContent = autoStudioText(note.dataset.i18n);
  player.appendChild(overlay);
  const stageText = overlay.querySelector(".auto-generation-stage");
  let stageIndex = 0;
  const updateStage = () => {
    stageText.dataset.i18n = labels[stageIndex];
    stageText.textContent = autoStudioText(stageText.dataset.i18n);
  };
  updateStage();
  const interval = window.setInterval(() => {
    stageIndex = Math.min(stageIndex + 1, labels.length - 1);
    updateStage();
  }, 6500);
  return {
    remove() {
      window.clearInterval(interval);
      overlay.remove();
    },
  };
}

function showAutoStudioGeneratedVideo(blob) {
  const preview = document.getElementById("preview-autostudio");
  if (!preview) return;
  resetAutoStudioPreview();
  const url = URL.createObjectURL(blob);
  generatedVideoUrls.auto = url;
  const video = document.createElement("video");
  video.id = "generated-video-auto";
  video.className = "generated-output-video";
  video.src = url;
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  video.playbackRate = Number(document.getElementById("voice-speed-slider-auto")?.value || localStorage.getItem(AUDIO_SPEED_KEY) || 1);
  video.controlsList = "nofullscreen";
  video.setAttribute("controlsList", "nofullscreen");
  video.style.cssText = "position:absolute; inset:0; z-index:1; width:100%; height:100%; object-fit:contain; background:#000;";
  preview.prepend(video);
  preview.querySelector(".preview-empty-state")?.classList.add("is-hidden");

  const download = document.createElement("a");
  download.className = "btn-download-icon";
  download.href = url;
  download.download = "redcat-auto-video.mp4";
  download.title = autoStudioText("autoStudio.downloadVideo");
  download.setAttribute("aria-label", download.title);
  download.innerHTML = '<i class="fa-solid fa-download" aria-hidden="true"></i>';
  preview.appendChild(download);
  rerenderAutoStudioOverlaysFromControls();
}

async function copyAutoStudioPrompt(kind) {
  const text = AUTO_STUDIO_PROMPTS[kind];
  if (!text) return;
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch (error) {
    console.warn("Clipboard API could not copy the Auto Studio prompt:", error);
  }
  if (!copied) {
    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      copied = document.execCommand("copy");
      field.remove();
    } catch (error) {
      console.warn("Could not copy Auto Studio prompt:", error);
    }
  }
  const status = document.getElementById("auto-logo-prompt-copy-toast");
  if (status) {
    window.clearTimeout(autoStudioPromptToastTimer);
    status.dataset.i18n = copied ? "autoStudio.promptCopied" : "autoStudio.promptCopyFailed";
    status.textContent = autoStudioText(status.dataset.i18n);
    status.classList.remove("is-hidden");
    autoStudioPromptToastTimer = window.setTimeout(() => status.classList.add("is-hidden"), 1500);
  }
}

async function prepareLogoForExport(file, fallbackName = "logo.png") {
  if (!file) return null;
  const name = String(file.name || fallbackName);
  if (!/\.svg(?:$|[?#])/i.test(name) && !/svg/i.test(file.type || "")) return file;
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read the SVG logo."));
    reader.readAsDataURL(file);
  });
  const image = new Image();
  image.src = dataUrl;
  if (typeof image.decode === "function") await image.decode();
  else await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
  const sourceWidth = image.naturalWidth || image.width || 300;
  const sourceHeight = image.naturalHeight || image.height || 150;
  const scale = Math.min(1, 2048 / Math.max(sourceWidth, sourceHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(sourceWidth * scale));
  canvas.height = Math.max(1, Math.round(sourceHeight * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not prepare the SVG logo for export.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const png = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!png) throw new Error("Could not convert the SVG logo to PNG.");
  return new File([png], name.replace(/\.svg$/i, ".png"), { type: "image/png" });
}

async function generateAutoStudioVideo() {
  const button = document.getElementById("auto-generate-ai-video");
  const preview = document.getElementById("preview-autostudio");
  const workflowMode = getAutoStudioMode();
  const scriptInput = document.getElementById("auto-script-input");
  const script = String(scriptInput?.value || "").trim();
  const category = getAutoStudioEffectiveCategory();
  const categoryScript = document.getElementById("auto-category-script-preview-text")?.value.trim() || "";
  const duration = getAutoStudioDuration();
  // The selected idea title is UI-only; never include it in /generate-auto content, captions, or watermark fields.
  const content = workflowMode === "category" ? category : script;
  if (!button || !preview) return;
  if (workflowMode === "category" && !category) {
    document.getElementById("auto-category-hint")?.classList.remove("is-hidden");
    document.getElementById("custom-category")?.focus();
    return;
  }
  if (workflowMode === "category" && !categoryScript) {
    window.alert(autoStudioText("autoStudio.chooseIdea"));
    document.getElementById("btn-generate-ideas")?.focus();
    return;
  }
  if (workflowMode === "script" && !script) {
    window.alert(autoStudioText("autoStudio.enterScript"));
    scriptInput?.focus();
    return;
  }

  const planUsage = window.RedCatPlanUsage;
  if (!planUsage || typeof planUsage.runIfAllowed !== "function") {
    window.alert(autoStudioText("autoStudio.planControlsError"));
    return;
  }

  const originalMarkup = button.innerHTML;
  const requestEpoch = ++autoStudioGenerationEpoch;
  const controller = new AbortController();
  autoStudioGenerationController = controller;
  const status = showAutoStudioGenerationStatus(preview, workflowMode);
  button.disabled = true;
  button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span data-i18n="autoStudio.generating"></span>';
  applyAutoStudioTranslations();

  try {
    const result = await planUsage.runIfAllowed(async () => {
      const voiceState = getVoicePanelState("auto");
      const selectedVoice = Object.values(voiceData).flat().find((voice) => voice.id === voiceState.selectedVoice) || voiceData.my[0];
      const ratio = document.querySelector("#auto-studio .ratio-group .btn-option.active")?.dataset.ratio || "16-9";
      const formData = appendGeminiKey(new FormData(), "/generate-auto");
      formData.append("mode", workflowMode);
      formData.append("content", content);
      const autoVolumeSlider = document.getElementById("voice-volume-slider-auto");
      const autoVolume = autoVolumeSlider ? Number(autoVolumeSlider.value) / (Number(autoVolumeSlider.max) > 2 ? 100 : 1) : 1;
      formData.append("volume", String(Math.min(2, Math.max(0, autoVolume))));
      // The selected idea title is UI-only; send the reviewed script separately when in category mode.
      if (workflowMode === "category" && categoryScript) formData.append("script", categoryScript);
      formData.append("voice", getEdgeTtsVoiceId(selectedVoice));
      formData.append("ratio", ratio);
      // Script mode derives its audio duration from the submitted script.
      if (workflowMode === "category") formData.append("duration", duration);
      formData.append("script_style", getAutoStudioScriptStyle());
      const autoSpeed = Number(document.getElementById("voice-speed-slider-auto")?.value || localStorage.getItem(AUDIO_SPEED_KEY) || 1);
      formData.append("speed", String(Math.min(2, Math.max(0.5, autoSpeed))));
      formData.append("captions_data", JSON.stringify(getCaptionExportItems("auto")));
      let logoFile = document.getElementById("file-auto-logo")?.files?.[0] || null;
      if (!logoFile && autoPhotoLogo.dataUrl) { const response = await fetch(autoPhotoLogo.dataUrl); const blob = await response.blob(); logoFile = new File([blob], autoPhotoLogo.fileName || "logo.png", { type: blob.type || "image/png" }); }
      if (logoFile) logoFile = await prepareLogoForExport(logoFile, autoPhotoLogo.fileName || "logo.png");
      const logoWidth = Number(document.getElementById("logo-width")?.value || 100);
      const logoOpacity = Number(document.getElementById("logo-opacity")?.value || 100);
      const watermarkText = document.getElementById("auto-watermark-text")?.value.trim() || "";
      formData.append("watermark_text", watermarkText);
      formData.append("watermark_font", ({"Noto Sans Myanmar":"NotoSansMyanmar-Bold", "Noto Sans Myanmar Bold":"NotoSansMyanmar-Bold"}[document.getElementById("auto-watermark-font")?.value] || document.getElementById("auto-watermark-font")?.value || "NotoSansMyanmar-Bold"));
      formData.append("watermark_size", String(Math.round(Number(document.getElementById("auto-watermark-size")?.value || 20) * rcExportScale("auto"))));
      formData.append("watermark_position", autoStudioWatermarkPosition);
      formData.append("watermark_opacity", (Number(document.getElementById("auto-watermark-opacity")?.value || 50) / 100).toFixed(2));
      formData.append("watermark_color", document.getElementById("auto-watermark-color")?.value || "#FFFFFF");
      formData.append("logo_width", String(Math.round(logoWidth)));
      formData.append("logo_opacity", (Math.min(100, Math.max(0, Number(document.getElementById("logo-opacity")?.value || 100))) / 100).toFixed(2));
      formData.append("logo_position", autoStudioLogoPosition);
      const logoRadius = Number(document.getElementById("auto-logo-round-corners")?.value ?? autoPhotoLogo.roundCorners ?? 0);
      formData.append("logo_corner_radius", String(logoRadius));
      formData.append("logo_radius", String(Math.max(0, Math.min(200, logoRadius))));
      if (logoFile) formData.append("logo", logoFile, logoFile.name || "logo.png");
      console.log("Sending Auto-Studio request to:", AUTO_API_URL, { mode: workflowMode, category: workflowMode === "category" ? category : undefined, ratio, duration, voice: selectedVoice.id });
      const response = await fetch(AUTO_API_URL, { method: "POST", body: formData, signal: controller.signal });
      if (!response.ok) throw new Error(`Auto-Studio generation failed (${response.status}).`);
      const blob = await response.blob();
      if (!blob.size) throw new Error("The Auto-Studio endpoint returned an empty video.");
      return { success: true, blob };
    });

    if (requestEpoch !== autoStudioGenerationEpoch) return;
    if (result.success) {
      showAutoStudioGeneratedVideo(result.result.blob);
      refreshPlanUsageUI();
    } else if (result.code === "plan-limit-reached") {
      const period = result.allowance.reason === "weekly-limit" ? "autoStudio.weekly" : "autoStudio.daily";
      const message = autoStudioText("autoStudio.planLimitReached")
        .replace("{{plan}}", result.allowance.planKey)
        .replace("{{period}}", autoStudioText(period));
      window.alert(message);
    } else {
      if (result.error) console.error("Auto-Studio generation failed:", result.error);
      window.alert(autoStudioText("autoStudio.generationFailed"));
    }
  } catch (error) {
    if (error?.name !== "AbortError" && requestEpoch === autoStudioGenerationEpoch) {
      console.error("Auto-Studio generation failed:", error);
      window.alert(autoStudioText("autoStudio.generationFailed"));
    }
  } finally {
    status.remove();
    button.disabled = false;
    button.innerHTML = originalMarkup;
    applyAutoStudioTranslations();
    if (autoStudioGenerationController === controller) autoStudioGenerationController = null;
    updateAutoStudioGenerateState();
  }
}

async function generateVideoProcess(studio) {
  console.log("Generate clicked!", studio);
  if (studio !== "dashboard" && studio !== "auto" && studio !== "commentary") return;
  if (studio === "dashboard") setWorkflowStep(3);
  const planUsage = window.RedCatPlanUsage;
  if (!planUsage || typeof planUsage.runIfAllowed !== "function") {
    console.error("RedCatPlanUsage is unavailable; check that plan-usage.js loads before script.js.");
    window.alert(uiText("The export controls failed to load. Refresh the page and try again.", "ထုတ်ယူမှုစနစ် မဖွင့်နိုင်ပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပြီး ထပ်စမ်းပါ။"));
    return;
  }

  const sectionId = studio === "auto" ? "auto-studio" : studio === "commentary" ? "commentary-studio" : "dashboard";
  const button = document.querySelector(
    `#${sectionId} button[onclick="generateVideoProcess('${studio}')"]`,
  );
  if (!button) return;

  const originalMarkup = button.innerHTML;
  if (studio === "dashboard") showDashboardProgress();
  button.disabled = true;
  button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Rendering…", "ဖန်တီးနေပါသည်…")}`;

  try {
    const result = await planUsage.runIfAllowed(async () => {
      const prefix = studio === "dashboard" ? "dash" : studio === "commentary" ? "commentary" : "auto";
      const audioInput = document.getElementById(`file-${prefix}-audio`);
      const visualInput = document.getElementById(prefix === "commentary" ? "file-comm-video" : `file-${prefix}-visual`);
      const uploadedAudioFile = audioInput?.files?.[0];
      const generatedVoicePlayer = document.getElementById(`tts-audio-${prefix}`);
      const generatedVoiceUrl = generatedVoicePlayer?.dataset.objectUrl;
      const visualFile = visualInput?.files?.[0];

      if (prefix === "commentary" && !visualFile) {
        window.alert(uiText("Upload a local video file to generate. Link previews are not sent to the server.", "ဖန်တီးရန် ဗီဒီယိုဖိုင်ကို စက်မှတင်ပါ။ လင့်ခ်အစမ်းကြည့်မှုကို ဆာဗာသို့ မပို့ပါ။"));
        return { success: false, code: "missing-inputs" };
      }
      if (prefix !== "commentary" && ((!generatedVoiceUrl && !uploadedAudioFile) || !visualFile)) {
        console.warn("Generate aborted before fetch: provide audio (or generate a voice) and a visual.");
        return { success: false, code: "missing-inputs" };
      }

      let audioFile = uploadedAudioFile;
      let audioFilename = uploadedAudioFile?.name || "generated-voice.wav";
      const usesUploadedCommentaryAudio = prefix === "commentary" && (!generatedVoiceUrl || commentaryMode === "original");
      if (usesUploadedCommentaryAudio && visualFile) {
        // Original commentary keeps the uploaded video's own audio untouched.
        audioFile = visualFile;
        audioFilename = visualFile.name;
      } else if (generatedVoiceUrl) {
        const voiceResponse = await fetch(generatedVoiceUrl);
        if (!voiceResponse.ok) {
          throw new Error(`Could not read generated voice audio (${voiceResponse.status}).`);
        }
        audioFile = await voiceResponse.blob();
        audioFilename = generatedVoicePlayer.dataset.audioFilename || audioFilename;
      }

      const previewId = studio === "dashboard" ? "preview-dashboard" : studio === "commentary" ? "preview-commentary" : "preview-autostudio";
      const previewBox = document.getElementById(previewId);
      const status = previewBox ? showRenderStatus(previewBox) : null;

      try {
        const formData = new FormData();
        if (audioFile) formData.append("audio", audioFile, audioFilename);
        formData.append("visual", visualFile, visualFile.name);

        // Preserve the existing backend ratio contract: 16-9, 9-16, or 1-1.
        const ratioGroup = document.querySelector(`#${sectionId} .ratio-group`);
        const activeRatio = ratioGroup?.querySelector(".btn-option.active");
        formData.append("ratio", activeRatio?.getAttribute("data-ratio") || "16-9");
        if (prefix === "commentary") formData.append("commentary_mode", commentaryMode);

        const bgmInput = document.getElementById(`file-${prefix}-bgm`);
        const bgmFile = bgmInput?.files?.[0];
        if (bgmFile) formData.append("bgm", bgmFile, bgmFile.name);

        // The current UI's caption text is the preview text; the toggle and
        // style controls are separate elements in index.html.
        formData.append("captions_data", JSON.stringify(getCaptionExportItems(prefix)));

        const logoInput = document.getElementById(`file-${prefix}-logo`);
        let logoFile = logoInput?.files?.[0];
        if (logoFile) logoFile = await prepareLogoForExport(logoFile, logoFile.name);
        if (logoFile) formData.append("logo", logoFile, logoFile.name || "logo.png");

        const watermarkInput = document.getElementById(prefix === "commentary" ? "commentary-watermark-text" : `${prefix}-wm-text`);
        const watermarkText = watermarkInput?.value?.trim() || "";
        formData.append("watermark_text", watermarkText);

        // Preserve the UI's logo size and opacity controls as optional settings.
        const logoSize = document.getElementById(prefix === "commentary" ? "commentary-logo-width" : `${prefix}-logo-size`);
        const logoOpacity = document.getElementById(prefix === "commentary" ? "commentary-logo-opacity" : `${prefix}-logo-opacity`);
        formData.append("logo_width", logoSize?.value || "100");
        const rawLogoOpacity = Number(logoOpacity?.value ?? 1);
        formData.append("logo_opacity", String(Math.max(0, Math.min(1, rawLogoOpacity > 1 ? rawLogoOpacity / 100 : rawLogoOpacity))));
        formData.append("logo_position", prefix === "auto" ? autoStudioLogoPosition : prefix === "commentary" ? commentaryLogoPosition : "top-right");
        const logoRadius = Number(document.getElementById(prefix === "auto" ? "auto-logo-round-corners" : prefix === "commentary" ? "commentary-logo-round-corners" : "")?.value || 0);
        formData.append("logo_corner_radius", String(logoRadius));
        formData.append("logo_radius", String(Math.max(0, Math.min(200, logoRadius))));
        const wmPrefix = prefix === "commentary" ? "commentary-watermark" : prefix === "auto" ? "auto-watermark" : null;
        const wmFont = wmPrefix ? document.getElementById(`${wmPrefix}-font`)?.value : "NotoSansMyanmar-Bold";
        const wmSize = wmPrefix ? document.getElementById(`${wmPrefix}-size`)?.value : "20";
        const wmOpacity = wmPrefix ? Number(document.getElementById(`${wmPrefix}-opacity`)?.value ?? 50) / 100 : 0.5;
        const wmColor = wmPrefix ? document.getElementById(`${wmPrefix}-color`)?.value : "#FFFFFF";
        formData.append("watermark_font", ({"Noto Sans Myanmar":"NotoSansMyanmar-Bold","Noto Sans Myanmar Bold":"NotoSansMyanmar-Bold"}[wmFont] || wmFont || "NotoSansMyanmar-Bold"));
        formData.append("watermark_size", String(Math.round((Number(wmSize) || 0) * rcExportScale(prefix === "commentary" ? "commentary" : prefix === "auto" ? "auto" : "dash"))));
        formData.append("watermark_position", prefix === "commentary" ? commentaryWatermarkPosition : prefix === "auto" ? autoStudioWatermarkPosition : "bottom-right");
        formData.append("watermark_opacity", String(Math.max(0, Math.min(1, wmOpacity))));
        formData.append("watermark_color", wmColor || "#FFFFFF");
        const usesUploadedAudio = prefix === "commentary" && (!generatedVoiceUrl || commentaryMode === "original");
        const speedInput = document.getElementById(prefix === "auto" ? "voice-speed-slider-auto" : prefix === "commentary" ? "voice-speed-slider-commentary" : "dash-audio-speed");
        const exportSpeed = usesUploadedAudio ? 1 : Number(speedInput?.value || localStorage.getItem(AUDIO_SPEED_KEY) || 1);
        formData.append("speed", String(Math.min(2, Math.max(0.5, exportSpeed))));
        const volumeInput = document.getElementById(prefix === "commentary" ? "voice-volume-slider-commentary" : prefix === "auto" ? "voice-volume-slider-auto" : "dash-audio-volume");
        const rawVolume = usesUploadedAudio ? 1 : (volumeInput ? Number(volumeInput.value) / (Number(volumeInput.max) > 2 ? 100 : 1) : 1);
        formData.append("volume", String(Math.min(2, Math.max(0, rawVolume))));

        console.log("Sending request to:", API_URL);
        const response = await fetch(API_URL, {
          method: "POST",
          body: formData,
        }).catch((error) => {
          console.error("Network error while requesting video generation:", error);
          throw error;
        });
        if (!response.ok) {
          const errorText = await response.text();
          console.error("Video backend error:", response.status, errorText);
          return { success: false, code: "backend-error" };
        }

        const blob = await response.blob();
        if (!blob || blob.size === 0) {
          return { success: false, code: "empty-export" };
        }
        return { success: true, blob };
      } catch (error) {
        console.error("Video generation request failed:", error);
        return { success: false, code: "generation-failed", error };
      } finally {
        if (status) status.remove();
      }
    });

    if (result.success) {
      showGeneratedVideo(studio, result.result.blob);
      refreshPlanUsageUI();
    } else if (result.code === "plan-limit-reached") {
      const period = result.allowance.reason === "weekly-limit" ? "weekly" : "daily";
      const localizedPlan = result.allowance.planKey === "free" ? uiText("Free", "အခမဲ့") : uiText("Paid", "အခပေး");
      const localizedPeriod = period === "weekly" ? uiText("weekly", "အပတ်စဉ်") : uiText("daily", "နေ့စဉ်");
      window.alert(uiText(
        `The ${result.allowance.planKey} plan's ${period} export limit has been reached.`,
        `${localizedPlan} အစီအစဉ်၏ ${localizedPeriod} ထုတ်ယူမှုကန့်သတ်ချက် ပြည့်သွားပါပြီ။`,
      ));
    } else if (result.code === "missing-inputs") {
      const missingMessage = studio === "auto"
        ? uiText("Generate a voice and upload an image/video before exporting.", "ထုတ်ယူမီ အသံဖန်တီးပြီး ပုံ/ဗီဒီယို တင်ပေးပါ။")
        : uiText("Generate a voice or upload an audio file and an image/video before exporting.", "ထုတ်ယူမီ အသံဖန်တီးပါ သို့မဟုတ် အသံဖိုင်နှင့် ပုံ/ဗီဒီယို တင်ပေးပါ။");
      window.alert(missingMessage);
    } else {
      window.alert(uiText("Video export failed. Please check the backend service and try again. No usage was recorded.", "ဗီဒီယိုထုတ်ယူမှု မအောင်မြင်ပါ။ Backend ဝန်ဆောင်မှုကို စစ်ဆေးပြီး ထပ်မံကြိုးစားပါ။ အသုံးပြုမှုစာရင်းတွင် မထည့်သွင်းထားပါ။"));
    }
  } finally {
    button.disabled = false;
    button.innerHTML = originalMarkup;
    if (studio === "dashboard") hideDashboardProgress(0);
  }
}
document.addEventListener("DOMContentLoaded", refreshPlanUsageUI);
window.addEventListener("redcat:session-updated", refreshPlanUsageUI);

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    let savedTheme = null;
    try { savedTheme = localStorage.getItem("redcat.theme") || localStorage.getItem("redcat-theme"); } catch (_) {}
    if (savedTheme === "dark") themeToggle.checked = false;
    else if (savedTheme === "light") themeToggle.checked = true;
    document.body.classList.toggle("dark-mode", !themeToggle.checked);
    themeToggle.addEventListener("change", () => {
      document.body.classList.toggle("dark-mode", !themeToggle.checked);
      try { localStorage.setItem("redcat.theme", themeToggle.checked ? "light" : "dark"); } catch (_) {}
    });
  }

  const menuToggle = document.getElementById("mobile-menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const icon = document.getElementById("mobile-menu-icon");
  if (!menuToggle || !sidebar || !backdrop) return;
  const phoneQuery = window.matchMedia("(max-width: 767px)");
  let lastFocusedElement = menuToggle;

  const focusable = () => Array.from(sidebar.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter((element) => element.offsetParent !== null);

  const setOpen = (open, restoreFocus = true) => {
    if (!phoneQuery.matches) open = false;
    if (open) lastFocusedElement = document.activeElement || menuToggle;
    sidebar.classList.toggle("active", open);
    backdrop.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (icon) { icon.classList.toggle("fa-bars", !open); icon.classList.toggle("fa-xmark", open); }
    backdrop.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("mobile-menu-open", open);
    if (open) {
      const items = focusable();
      (items[0] || sidebar).focus?.();
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener("click", () => setOpen(!sidebar.classList.contains("active")));
  backdrop.addEventListener("click", () => setOpen(false));
  document.querySelectorAll(".nav-menu li").forEach((navItem) => navItem.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (!sidebar.classList.contains("active")) return;
    if (event.key === "Escape") { event.preventDefault(); setOpen(false); return; }
    if (event.key !== "Tab") return;
    const items = focusable();
    if (!items.length) { event.preventDefault(); return; }
    const first = items[0]; const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  const handleViewportChange = () => { if (!phoneQuery.matches) setOpen(false, false); };
  phoneQuery.addEventListener?.("change", handleViewportChange);
  window.addEventListener("resize", handleViewportChange);
  setOpen(false, false);
});

document.addEventListener("DOMContentLoaded", () => {
  // Display-only currency selection; prices are intentionally not converted.
  const currencyButtons = document.querySelectorAll(".currency-option");
  currencyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currencyButtons.forEach((option) => {
        const isActive = option === button;
        option.classList.toggle("active", isActive);
        option.setAttribute("aria-pressed", String(isActive));
      });
    });
  });

  const historyGrid = document.getElementById("history-grid");
  if (!historyGrid) return;

  const searchInput = document.getElementById("history-search-input");
  const sortSelect = document.getElementById("history-sort");
  const emptyMessage = document.getElementById("history-empty");
  const filterButtons = Array.from(
    document.querySelectorAll("[data-history-filter]"),
  );
  const historyCards = Array.from(
    historyGrid.querySelectorAll(".history-video-card"),
  );
  let activeFilter = "all";

  function renderHistory() {
    const query = (searchInput?.value || "").trim().toLocaleLowerCase();
    const direction = sortSelect?.value === "oldest" ? 1 : -1;
    const sortedCards = [...historyCards].sort((a, b) => {
      const aDate = Date.parse(a.dataset.created || "") || 0;
      const bDate = Date.parse(b.dataset.created || "") || 0;
      return (aDate - bDate) * direction;
    });

    sortedCards.forEach((card) => {
      historyGrid.appendChild(card);
      const title = card.querySelector("h3")?.textContent || "";
      const searchableName = `${card.dataset.name || ""} ${title}`.toLocaleLowerCase();
      const matchesSearch = !query || searchableName.includes(query);
      const matchesFilter =
        activeFilter === "all" ||
        card.dataset.category === activeFilter ||
        card.dataset.language === activeFilter;
      card.hidden = !(matchesSearch && matchesFilter);
    });

    if (emptyMessage) {
      emptyMessage.hidden = historyCards.some((card) => !card.hidden);
    }
  }

  searchInput?.addEventListener("input", renderHistory);
  sortSelect?.addEventListener("change", renderHistory);
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.historyFilter || "all";
      filterButtons.forEach((option) => {
        const isActive = option === button;
        option.classList.toggle("active", isActive);
        option.setAttribute("aria-pressed", String(isActive));
      });
      renderHistory();
    });
  });

  renderHistory();
});


function updateMediaControl(audioId, property, rawValue) {
  const audio = document.getElementById(audioId);
  const slider = document.getElementById(`${audioId}-${property}`);
  const output = document.getElementById(`${audioId}-${property}-value`);
  if (!audio || !slider) return;

  const min = Number(slider.min);
  const max = Number(slider.max);
  const step = Number(slider.step) || 0.01;
  let value = Number(rawValue);
  if (!Number.isFinite(value)) return;
  value = Math.min(max, Math.max(min, value));
  value = Math.round(value / step) * step;
  slider.value = String(value);

  if (property === "volume") {
    audio.volume = value;
    if (output) output.textContent = `${Math.round(value * 100)}%`;
  } else if (property === "speed") {
    audio.playbackRate = value;
    document.querySelectorAll(".uploaded-visual, .generated-output-video").forEach((media) => { media.playbackRate = value; });
    if (output) output.textContent = `${value.toFixed(1)}x`;
    try { localStorage.setItem(AUDIO_SPEED_KEY, String(value)); } catch (_) {}
  }
}

function adjustMediaControl(audioId, property, delta) {
  const slider = document.getElementById(`${audioId}-${property}`);
  if (!slider) return;
  const nextValue = Number(slider.value) + Number(delta);
  updateMediaControl(audioId, property, nextValue);
}


// Dashboard workflow, draft feedback and platform mock preview helpers.
let dashboardProgressTimeout = null;
let draftStatusTimeout = null;
let dashboardWorkflowStage = 1;

function showDashboardProgress() {
  const progress = document.getElementById("dashboard-progress");
  if (!progress) return;
  if (dashboardProgressTimeout) clearTimeout(dashboardProgressTimeout);
  progress.hidden = false;
  progress.setAttribute("aria-valuetext", "Processing");
}

function hideDashboardProgress(delay = 450) {
  const progress = document.getElementById("dashboard-progress");
  if (!progress) return;
  if (dashboardProgressTimeout) clearTimeout(dashboardProgressTimeout);
  dashboardProgressTimeout = setTimeout(() => {
    progress.hidden = true;
    dashboardProgressTimeout = null;
  }, Math.max(0, delay));
}

function showDraftSaved() {
  const status = document.getElementById("dashboard-draft-status");
  if (!status) return;
  status.hidden = false;
  if (draftStatusTimeout) clearTimeout(draftStatusTimeout);
  draftStatusTimeout = setTimeout(() => {
    status.hidden = true;
    draftStatusTimeout = null;
  }, 1800);
}

function setWorkflowStep(step) {
  const numericStep = typeof step === "number" ? step : ({ upload: 1, settings: 2, generate: 3 }[step] || 1);
  dashboardWorkflowStage = Math.min(3, Math.max(1, numericStep));
  document.querySelectorAll("#dashboard-workflow .workflow-step").forEach((item) => {
    const itemStep = Number(item.dataset.workflowStep);
    item.classList.toggle("complete", itemStep < dashboardWorkflowStage);
    item.classList.toggle("active", itemStep === dashboardWorkflowStage);
    if (itemStep === dashboardWorkflowStage) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
}

function updateWorkflowFromUploads() {
  const hasAudio = Boolean(dashboardAudios.length || document.getElementById("file-dash-audio")?.files?.length || document.getElementById("tts-audio-dash")?.dataset.objectUrl);
  const hasVisual = Boolean(document.getElementById("file-dash-visual")?.files?.length);
  setWorkflowStep(hasAudio && hasVisual ? 2 : 1);
}

function clampPreviewPercent(value, min = 0, max = 100) {
  return Math.min(max, Math.max(min, Number(value) || 0));
}

function getDashboardMainMedia(preview) {
  return preview?.querySelector(".generated-output-video") || preview?.querySelector(".uploaded-visual");
}

function updateDashboardCropPosition(preview, media) {
  const horizontal = clampPreviewPercent(preview.dataset.cropPositionX || 50);
  const position = clampPreviewPercent(preview.dataset.cropPositionY || 50);
  if (media) media.style.objectPosition = `${horizontal}% ${position}%`;
}

function removeDashboardBlurLayer(layer) {
  if (!layer) return;
  layer.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  layer.remove();
}

function ensureDashboardBlurLayer(preview, source) {
  let layer = preview.querySelector(".preview-blur-layer");
  const sourceUrl = source?.currentSrc || source?.src;
  if (!source || !sourceUrl) {
    removeDashboardBlurLayer(layer);
    return null;
  }
  if (!layer) {
    layer = document.createElement("div");
    layer.className = "preview-blur-layer";
    layer.setAttribute("aria-hidden", "true");
    preview.prepend(layer);
  }
  if (layer.dataset.sourceUrl !== sourceUrl || layer.dataset.sourceTag !== source.tagName) {
    layer.querySelectorAll("video").forEach((video) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
    const mirror = source.cloneNode(false);
    mirror.removeAttribute("id");
    mirror.removeAttribute("class");
    mirror.removeAttribute("style");
    mirror.className = "preview-blur-media";
    mirror.removeAttribute("controls");
    if (mirror.tagName === "VIDEO") {
      mirror.controls = false;
      mirror.muted = true;
      mirror.loop = true;
      mirror.autoplay = true;
      mirror.playsInline = true;
      mirror.preload = "auto";
      mirror.src = sourceUrl;
    } else {
      mirror.src = sourceUrl;
    }
    layer.replaceChildren(mirror);
    layer.dataset.sourceUrl = sourceUrl;
    layer.dataset.sourceTag = source.tagName;
    if (mirror.tagName === "VIDEO") {
      mirror.load();
      const playback = mirror.play();
      if (playback && typeof playback.catch === "function") playback.catch(() => {});
    }
  }
  return layer;
}

function positionDashboardBlurBox(preview, box) {
  if (!preview || !box) return;
  const x = clampPreviewPercent(box.dataset.x || 35, 0, 95);
  const y = clampPreviewPercent(box.dataset.y || 35, 0, 95);
  const width = clampPreviewPercent(box.dataset.width || 30, 8, 100 - x);
  const height = clampPreviewPercent(box.dataset.height || 30, 8, 100 - y);
  box.style.left = `${x}%`;
  box.style.top = `${y}%`;
  box.style.width = `${width}%`;
  box.style.height = `${height}%`;
  const media = box.querySelector(".preview-blur-box-media");
  if (media) {
    media.style.width = `${preview.clientWidth}px`;
    media.style.height = `${preview.clientHeight}px`;
    media.style.left = `${-preview.clientWidth * x / 100}px`;
    media.style.top = `${-preview.clientHeight * y / 100}px`;
  }
}

function ensureDashboardBlurBox(preview, source, opacity, blurSize) {
  let box = preview.querySelector(".preview-blur-box");
  const sourceUrl = source?.currentSrc || source?.src;
  if (!source || !sourceUrl) {
    box?.querySelectorAll("video").forEach((video) => { video.pause(); video.removeAttribute("src"); video.load(); });
    box?.remove();
    return null;
  }
  if (!box) {
    box = document.createElement("div");
    box.className = "preview-blur-box";
    box.dataset.x = "35";
    box.dataset.y = "35";
    box.dataset.width = "30";
    box.dataset.height = "30";
    box.setAttribute("aria-label", "Draggable blur box");
    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "blur-box-resize-handle";
    handle.setAttribute("aria-label", "Resize blur box");
    box.appendChild(handle);
    preview.appendChild(box);
  }
  if (box.dataset.sourceUrl !== sourceUrl || box.dataset.sourceTag !== source.tagName) {
    box.querySelectorAll("video").forEach((video) => { video.pause(); video.removeAttribute("src"); video.load(); });
    const mirror = source.cloneNode(false);
    mirror.removeAttribute("id");
    mirror.removeAttribute("class");
    mirror.removeAttribute("style");
    mirror.removeAttribute("controls");
    mirror.className = "preview-blur-box-media";
    if (mirror.tagName === "VIDEO") {
      mirror.src = sourceUrl;
      mirror.controls = false;
      mirror.muted = true;
      mirror.loop = true;
      mirror.autoplay = true;
      mirror.playsInline = true;
      mirror.preload = "auto";
    }
    box.replaceChildren(mirror, box.querySelector(".blur-box-resize-handle") || document.createElement("button"));
    const resizeHandle = box.querySelector(".blur-box-resize-handle");
    resizeHandle.type = "button";
    resizeHandle.className = "blur-box-resize-handle";
    resizeHandle.setAttribute("aria-label", "Resize blur box");
    box.dataset.sourceUrl = sourceUrl;
    box.dataset.sourceTag = source.tagName;
    if (mirror.tagName === "VIDEO") {
      mirror.load();
      const playResult = mirror.play();
      if (playResult?.catch) playResult.catch(() => {});
    }
  }
  box.style.setProperty("--blur-box-opacity", String(clampPreviewPercent(opacity, 0, 100) / 100));
  box.style.setProperty("--blur-box-size", `${clampPreviewPercent(blurSize, 0, 32)}px`);
  if (!box.dataset.dragBound) {
    box.dataset.dragBound = "true";
    box.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const resizing = Boolean(event.target.closest(".blur-box-resize-handle"));
      const previewRect = preview.getBoundingClientRect();
      const boxRect = box.getBoundingClientRect();
      const startX = event.clientX;
      const startY = event.clientY;
      const initial = {
        x: Number(box.dataset.x), y: Number(box.dataset.y),
        width: Number(box.dataset.width), height: Number(box.dataset.height),
      };
      const pointerId = event.pointerId;
      const move = (moveEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        const dx = (moveEvent.clientX - startX) / Math.max(1, previewRect.width) * 100;
        const dy = (moveEvent.clientY - startY) / Math.max(1, previewRect.height) * 100;
        if (resizing) {
          box.dataset.width = String(clampPreviewPercent(initial.width + dx, 8, 100 - initial.x));
          box.dataset.height = String(clampPreviewPercent(initial.height + dy, 8, 100 - initial.y));
        } else {
          box.dataset.x = String(clampPreviewPercent(initial.x + dx, 0, 100 - initial.width));
          box.dataset.y = String(clampPreviewPercent(initial.y + dy, 0, 100 - initial.height));
        }
        positionDashboardBlurBox(preview, box);
      };
      const finish = (finishEvent) => {
        if (finishEvent.pointerId !== pointerId) return;
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", finish);
        document.removeEventListener("pointercancel", finish);
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", finish);
      document.addEventListener("pointercancel", finish);
    });
  }
  positionDashboardBlurBox(preview, box);
  return box;
}

function positionDashboardForeground(preview, media) {
  if (!preview || !media) return;
  const size = clampPreviewPercent(document.getElementById("dashboard-foreground-size")?.value || 80, 60, 100);
  const x = clampPreviewPercent(preview.dataset.foregroundX || 50, size / 2, 100 - size / 2);
  const y = clampPreviewPercent(preview.dataset.foregroundY || 50, size / 2, 100 - size / 2);
  media.style.position = "absolute";
  media.style.inset = "auto";
  media.style.right = "auto";
  media.style.bottom = "auto";
  media.style.left = `${x}%`;
  media.style.top = `${y}%`;
  media.style.width = `${size}%`;
  media.style.height = `${size}%`;
  let selection = {};
  try { selection = JSON.parse(preview.dataset.cropSelection || "{}"); } catch (_) {}
  const ratio = document.querySelector("#dashboard .ratio-group .btn-option.active")?.dataset.ratio;
  const cropApplied = preview.classList.contains("crop-selection-applied") && (ratio === "9-16" || ratio === "1-1");
  const cropFill = document.getElementById("dashboard-crop-fill")?.checked && ratio === "9-16";
  media.style.objectFit = cropApplied || cropFill ? "cover" : "contain";
  const zoom = cropApplied ? Math.max(1, 1 / (Number(selection.width) || 1), 1 / (Number(selection.height) || 1)) : 1;
  media.style.transform = `translate(-50%, -50%) scale(${zoom})`;
  if (cropApplied) media.style.transformOrigin = `${clampPreviewPercent(preview.dataset.cropPositionX || 50)}% ${clampPreviewPercent(preview.dataset.cropPositionY || 50)}%`;
  else media.style.transformOrigin = "50% 50%";
  updateDashboardCropPosition(preview, media);
  media.style.zIndex = "2";
}

function bindDashboardCropPan(preview, media) {
  if (media.tagName !== "IMG" || media.dataset.cropPanBound) return;
  media.dataset.cropPanBound = "true";
  media.addEventListener("pointerdown", (event) => {
    if (!preview.classList.contains("crop-fill-active") || (event.pointerType === "mouse" && event.button !== 0)) return;
    event.preventDefault();
    const startY = event.clientY;
    const initial = clampPreviewPercent(preview.dataset.cropPositionY || 50);
    const pointerId = event.pointerId;
    const move = (moveEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      const travel = (moveEvent.clientY - startY) / Math.max(1, preview.clientHeight) * 100;
      preview.dataset.cropPositionY = String(clampPreviewPercent(initial - travel));
      updateDashboardCropPosition(preview, media);
    };
    const finish = (finishEvent) => {
      if (finishEvent.pointerId !== pointerId) return;
      media.removeEventListener("pointermove", move);
      media.removeEventListener("pointerup", finish);
      media.removeEventListener("pointercancel", finish);
    };
    try { media.setPointerCapture(pointerId); } catch (_) {}
    media.addEventListener("pointermove", move);
    media.addEventListener("pointerup", finish);
    media.addEventListener("pointercancel", finish);
  });
}

function dashboardCropRatio() {
  const value = document.querySelector("#dashboard .ratio-group .btn-option.active")?.dataset.ratio || "16-9";
  return value === "9-16" ? 9 / 16 : value === "1-1" ? 1 : 16 / 9;
}

function setCropSelectionBox(left, top, width, height) {
  const stage = document.getElementById("dashboard-crop-stage");
  const box = document.getElementById("dashboard-crop-selection");
  if (!stage || !box) return;
  const bounds = stage.getBoundingClientRect();
  box.style.left = `${clampPreviewPercent(left / bounds.width * 100)}%`;
  box.style.top = `${clampPreviewPercent(top / bounds.height * 100)}%`;
  box.style.width = `${clampPreviewPercent(width / bounds.width * 100)}%`;
  box.style.height = `${clampPreviewPercent(height / bounds.height * 100)}%`;
}

function initializeCropSelection() {
  const stage = document.getElementById("dashboard-crop-stage");
  const preview = document.getElementById("preview-dashboard");
  if (!stage || !preview) return;
  const bounds = stage.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const ratio = dashboardCropRatio();
  const previewRatio = bounds.width / bounds.height;
  let width = Math.min(bounds.width * 0.82, bounds.height * ratio * 0.82);
  let height = width / ratio;
  if (height > bounds.height * 0.82) {
    height = bounds.height * 0.82;
    width = height * ratio;
  }
  const saved = preview.dataset.cropSelection;
  if (saved) {
    try {
      const crop = JSON.parse(saved);
      width = Math.min(bounds.width, bounds.width * crop.width);
      height = Math.min(bounds.height, bounds.height * crop.height);
      setCropSelectionBox(bounds.width * crop.left, bounds.height * crop.top, width, height);
      return;
    } catch (_) {}
  }
  // Keep the selection ratio locked to the chosen output aspect ratio.
  if (Math.abs(previewRatio - ratio) > 0.02) stage.style.aspectRatio = `${ratio}`;
  setCropSelectionBox((bounds.width - width) / 2, (bounds.height - height) / 2, width, height);
}

function bindCropSelectionDragging() {
  const stage = document.getElementById("dashboard-crop-stage");
  const box = document.getElementById("dashboard-crop-selection");
  if (!stage || !box || box.dataset.dragBound) return;
  box.dataset.dragBound = "true";
  box.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const resizing = Boolean(event.target.closest(".crop-resize-handle"));
    event.preventDefault();
    const stageRect = stage.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    const ratio = dashboardCropRatio();
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = boxRect.left - stageRect.left;
    const startTop = boxRect.top - stageRect.top;
    const startWidth = boxRect.width;
    const startHeight = boxRect.height;
    const pointerId = event.pointerId;
    const move = (moveEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (!resizing) {
        const left = Math.max(0, Math.min(stageRect.width - startWidth, startLeft + dx));
        const top = Math.max(0, Math.min(stageRect.height - startHeight, startTop + dy));
        setCropSelectionBox(left, top, startWidth, startHeight);
        return;
      }
      const maxWidth = Math.min(stageRect.width - startLeft, (stageRect.height - startTop) * ratio);
      const width = Math.max(36, Math.min(maxWidth, Math.max(startWidth + dx, (startHeight + dy) * ratio)));
      setCropSelectionBox(startLeft, startTop, width, width / ratio);
    };
    const finish = (finishEvent) => {
      if (finishEvent.pointerId !== pointerId) return;
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", finish);
      document.removeEventListener("pointercancel", finish);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", finish);
    document.addEventListener("pointercancel", finish);
  });
}

function openDashboardCropModal() {
  const preview = document.getElementById("preview-dashboard");
  const modal = document.getElementById("dashboard-crop-modal");
  const stage = document.getElementById("dashboard-crop-stage");
  const sourceSlot = document.getElementById("dashboard-crop-source");
  const source = getDashboardMainMedia(preview);
  if (!preview || !modal || !stage || !source || !sourceSlot) return;
  const ratio = dashboardCropRatio();
  stage.style.aspectRatio = `${ratio}`;
  const mirror = source.cloneNode(false);
  mirror.removeAttribute("id");
  mirror.removeAttribute("controls");
  mirror.removeAttribute("class");
  mirror.removeAttribute("style");
  mirror.className = "crop-editor-media";
  if (mirror.tagName === "VIDEO") {
    mirror.src = source.currentSrc || source.src;
    mirror.muted = true;
    mirror.loop = true;
    mirror.autoplay = true;
    mirror.playsInline = true;
    mirror.preload = "auto";
  }
  sourceSlot.replaceChildren(mirror);
  if (mirror.tagName === "VIDEO") {
    mirror.load();
    const playResult = mirror.play();
    if (playResult?.catch) playResult.catch(() => {});
  }
  bindCropSelectionDragging();
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
  requestAnimationFrame(initializeCropSelection);
}

function closeDashboardCropModal() {
  const modal = document.getElementById("dashboard-crop-modal");
  const sourceSlot = document.getElementById("dashboard-crop-source");
  sourceSlot?.querySelectorAll("video").forEach((video) => { video.pause(); video.removeAttribute("src"); video.load(); });
  sourceSlot?.replaceChildren();
  if (modal?.open && typeof modal.close === "function") modal.close();
  else modal?.removeAttribute("open");
}

function applyDashboardCropSelection() {
  const stage = document.getElementById("dashboard-crop-stage");
  const box = document.getElementById("dashboard-crop-selection");
  const preview = document.getElementById("preview-dashboard");
  if (!stage || !box || !preview) return;
  const stageRect = stage.getBoundingClientRect();
  const boxRect = box.getBoundingClientRect();
  preview.dataset.cropSelection = JSON.stringify({
    left: (boxRect.left - stageRect.left) / stageRect.width,
    top: (boxRect.top - stageRect.top) / stageRect.height,
    width: boxRect.width / stageRect.width,
    height: boxRect.height / stageRect.height,
  });
  preview.dataset.cropPositionX = String(((boxRect.left + boxRect.width / 2 - stageRect.left) / stageRect.width) * 100);
  preview.dataset.cropPositionY = String(((boxRect.top + boxRect.height / 2 - stageRect.top) / stageRect.height) * 100);
  preview.classList.add("crop-selection-applied");
  closeDashboardCropModal();
  updateDashboardPreviewEffects();
}

function bindDashboardPreviewHandles() {
  const preview = document.getElementById("preview-dashboard");
  const foregroundHandle = document.getElementById("dashboard-foreground-drag-handle");
  const cropModal = document.getElementById("dashboard-crop-modal");
  if (cropModal && !cropModal.dataset.cleanupBound) {
    cropModal.dataset.cleanupBound = "true";
    cropModal.addEventListener("close", () => {
      const sourceSlot = document.getElementById("dashboard-crop-source");
      sourceSlot?.querySelectorAll("video").forEach((video) => { video.pause(); video.removeAttribute("src"); video.load(); });
      sourceSlot?.replaceChildren();
    });
    cropModal.addEventListener("click", (event) => {
      if (event.target === cropModal) closeDashboardCropModal();
    });
  }
  if (foregroundHandle && !foregroundHandle.dataset.dragBound) {
    foregroundHandle.dataset.dragBound = "true";
    foregroundHandle.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const startX = event.clientX;
      const startY = event.clientY;
      const initialX = clampPreviewPercent(preview.dataset.foregroundX || 50);
      const initialY = clampPreviewPercent(preview.dataset.foregroundY || 50);
      const pointerId = event.pointerId;
      const move = (moveEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        preview.dataset.foregroundX = String(initialX + (moveEvent.clientX - startX) / Math.max(1, preview.clientWidth) * 100);
        preview.dataset.foregroundY = String(initialY + (moveEvent.clientY - startY) / Math.max(1, preview.clientHeight) * 100);
        updateDashboardPreviewEffects();
      };
      const finish = (finishEvent) => {
        if (finishEvent.pointerId !== pointerId) return;
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", finish);
        document.removeEventListener("pointercancel", finish);
      };
      try { foregroundHandle.setPointerCapture(pointerId); } catch (_) {}
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", finish);
      document.addEventListener("pointercancel", finish);
    });
  }
}

function updateDashboardPreviewEffects() {
  const preview = document.getElementById("preview-dashboard");
  if (!preview) return;
  const blurToggle = document.getElementById("dashboard-blur-toggle");
  const ratio = document.querySelector("#dashboard .ratio-group .btn-option.active")?.dataset.ratio || "16-9";
  const cropEnabled = Boolean(document.getElementById("dashboard-crop-fill")?.checked);
  const cropActive = cropEnabled && ratio === "9-16";
  const uploaded = preview.querySelector(".uploaded-visual");
  const generated = preview.querySelector(".generated-output-video");
  const source = uploaded || generated;
  const mainMedia = generated || uploaded;
  const blurOpacity = document.getElementById("dashboard-blur-opacity");
  const blurSize = document.getElementById("dashboard-blur-size");
  const foregroundSize = document.getElementById("dashboard-foreground-size");
  const blurRequested = Boolean(blurToggle?.checked);
  const blurActive = blurRequested && (ratio === "9-16" || ratio === "1-1") && Boolean(source);

  const opacityControl = document.getElementById("dashboard-blur-opacity-control");
  const sizeControl = document.getElementById("dashboard-blur-size-control");
  if (opacityControl) opacityControl.hidden = !blurRequested;
  if (sizeControl) sizeControl.hidden = !blurRequested;
  [[blurOpacity, "dashboard-blur-opacity-value", "%"], [blurSize, "dashboard-blur-size-value", "px"], [foregroundSize, "dashboard-foreground-size-value", "%"]].forEach(([input, outputId, unit]) => {
    if (!input) return;
    input.disabled = !blurRequested;
    const output = document.getElementById(outputId);
    if (output) output.textContent = `${input.value}${unit}`;
  });

  preview.classList.toggle("crop-fill-active", cropActive);
  preview.classList.toggle("background-blur-active", blurActive);
  const cropButton = document.getElementById("dashboard-crop-open");
  const foregroundHandle = document.getElementById("dashboard-foreground-drag-handle");
  if (cropButton) cropButton.hidden = !(ratio === "9-16" || ratio === "1-1") || !mainMedia;
  if (foregroundHandle) foregroundHandle.hidden = !blurActive;

  const layer = blurActive ? ensureDashboardBlurLayer(preview, source) : preview.querySelector(".preview-blur-layer");
  if (!blurActive) removeDashboardBlurLayer(layer);
  if (layer && blurActive) {
    const opacity = clampPreviewPercent(blurOpacity?.value || 70) / 100;
    layer.style.setProperty("--preview-blur-opacity", String(opacity));
    layer.style.setProperty("--preview-blur-size", `${clampPreviewPercent(blurSize?.value || 18, 0, 32)}px`);
  }

  const blurBox = blurActive
    ? ensureDashboardBlurBox(preview, mainMedia, blurOpacity?.value || 70, blurSize?.value || 18)
    : preview.querySelector(".preview-blur-box");
  if (!blurActive && blurBox) {
    blurBox.querySelectorAll("video").forEach((video) => { video.pause(); video.removeAttribute("src"); video.load(); });
    blurBox.remove();
  }

  if (uploaded) uploaded.style.display = blurActive && generated ? "none" : "";
  [uploaded, generated].filter(Boolean).forEach((media) => {
    const isForeground = blurActive && media === mainMedia;
    if (isForeground) {
      positionDashboardForeground(preview, media);
    } else {
      media.style.position = "absolute";
      media.style.inset = "0";
      media.style.left = "0";
      media.style.top = "0";
      media.style.right = "0";
      media.style.bottom = "0";
      media.style.width = "100%";
      media.style.height = "100%";
      media.style.transform = "none";
      let selection = {};
      try { selection = JSON.parse(preview.dataset.cropSelection || "{}"); } catch (_) {}
      const cropApplied = preview.classList.contains("crop-selection-applied") && (ratio === "9-16" || ratio === "1-1");
      media.style.objectFit = cropActive || cropApplied ? "cover" : "contain";
      updateDashboardCropPosition(preview, media);
      if (cropApplied) {
        const zoom = Math.max(1, 1 / (Number(selection.width) || 1), 1 / (Number(selection.height) || 1));
        media.style.transform = `scale(${zoom})`;
        media.style.transformOrigin = `${clampPreviewPercent(preview.dataset.cropPositionX || 50)}% ${clampPreviewPercent(preview.dataset.cropPositionY || 50)}%`;
      }
      media.style.zIndex = media === generated ? "1" : "0";
    }
    bindDashboardCropPan(preview, media);
  });
}

async function toggleDashboardPreviewFullscreen() {
  const preview = document.getElementById("preview-dashboard");
  if (!preview) return;
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement;
  try {
    if (fullscreenElement === preview) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } else if (preview.requestFullscreen) {
      await preview.requestFullscreen();
    } else if (preview.webkitRequestFullscreen) {
      preview.webkitRequestFullscreen();
    }
  } catch (error) {
    console.error("Could not toggle preview fullscreen:", error);
  }
}

// Auto Studio / Commentary Studio share the same fullscreen behaviour.
async function togglePreviewFullscreen(type) {
  const preview = document.getElementById(type === "commentary" ? "preview-commentary" : "preview-autostudio");
  if (!preview) return;
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement;
  try {
    if (fullscreenElement === preview) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } else if (preview.requestFullscreen) {
      await preview.requestFullscreen();
    } else if (preview.webkitRequestFullscreen) {
      preview.webkitRequestFullscreen();
    }
  } catch (error) {
    console.error("Could not toggle preview fullscreen:", error);
  }
}

function updateDashboardFullscreenButton() {
  const button = document.getElementById("dashboard-preview-fullscreen");
  if (!button) return;
  const isFullscreen = (document.fullscreenElement || document.webkitFullscreenElement) === document.getElementById("preview-dashboard");
  button.innerHTML = `<i class="fa-solid ${isFullscreen ? "fa-compress" : "fa-expand"}" aria-hidden="true"></i>`;
  button.title = isFullscreen ? uiText("Exit fullscreen", "မျက်နှာပြင်အပြည့်မှ ထွက်ရန်") : uiText("Fullscreen", "မျက်နှာပြင်အပြည့်");
  button.setAttribute("aria-label", button.title);
}

function syncPlatformPreviewMedia() {
  const slots = document.querySelectorAll("#platform-preview [data-platform-media]");
  if (!slots.length) return;
  const preview = document.getElementById("preview-dashboard");
  const source = preview?.querySelector(".generated-output-video, .uploaded-visual");
  slots.forEach((slot) => {
    slot.replaceChildren();
    if (!source) {
      const empty = document.createElement("i");
      empty.className = "fa-solid fa-film platform-media-empty";
      empty.setAttribute("aria-hidden", "true");
      slot.appendChild(empty);
      return;
    }
    const mirror = source.cloneNode(false);
    mirror.removeAttribute("id");
    mirror.removeAttribute("controls");
    mirror.classList.remove("uploaded-visual", "generated-output-video");
    mirror.style.cssText = "width:100%;height:100%;object-fit:cover;position:static;";
    if (mirror.tagName === "VIDEO") {
      mirror.muted = true;
      mirror.loop = true;
      mirror.autoplay = false;
      mirror.preload = "metadata";
      mirror.setAttribute("playsinline", "");
    }
    slot.appendChild(mirror);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindDashboardPreviewHandles();
  updateDashboardPreviewEffects();
  document.addEventListener("fullscreenchange", updateDashboardFullscreenButton);
  document.addEventListener("webkitfullscreenchange", updateDashboardFullscreenButton);
  const platformPreview = document.getElementById("platform-preview");
  if (platformPreview) {
    document.querySelectorAll(".platform-option").forEach((button) => {
      button.addEventListener("click", () => {
        const platform = button.dataset.platform || "youtube";
        platformPreview.dataset.platform = platform;
        document.querySelectorAll(".platform-option").forEach((option) => {
          const active = option === button;
          option.classList.toggle("active", active);
          option.setAttribute("aria-pressed", String(active));
        });
        showDraftSaved();
        setWorkflowStep(2);
      });
    });
    syncPlatformPreviewMedia();
  }

  const dashboardSettings = document.querySelector("#dashboard .right-column");
  if (dashboardSettings) {
    const markSettingsChanged = (event) => {
      if (event.target.closest(".platform-selector")) return;
      showDraftSaved();
      setWorkflowStep(2);
    };
    dashboardSettings.addEventListener("input", markSettingsChanged);
    dashboardSettings.addEventListener("change", markSettingsChanged);
    dashboardSettings.addEventListener("click", (event) => {
      if (event.target.closest(".btn-option, .color-dot")) markSettingsChanged(event);
    });
  }
});

// ===== Frontend completion: audio-first Dashboard image queue and Auto Studio API wiring =====
const DASHBOARD_VISUALS_KEY = "redcat.dashboardVisuals";
const IDEAS_API_URL = "https://redcatpro-backend.onrender.com/generate-ideas";
const SCRIPT_API_URL = "https://redcatpro-backend.onrender.com/generate-script";
let dashboardVisuals = [];
let dashboardVisualOrderUndo = null;
let dashboardVisualsRestored = false;
let autoIdeaRequestController = null;
let autoScriptRequestController = null;
let restoredBadgeTimeout = null;

function getDashboardAudioDuration() {
  if (dashboardAudios.length) { const total = getDashboardAudioTotalDuration(); return total > 0 ? total : null; }
  const player = document.getElementById("dash-audio");
  return Number.isFinite(player?.duration) && player.duration > 0 ? player.duration : null;
}
function formatDashboardDuration(seconds) {
  if (!seconds) return "—";
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  return `${minutes}:${String(total % 60).padStart(2, "0")}`;
}
function showDashboardVisualError(message) {
  const node = document.getElementById("dashboard-visual-error");
  if (!node) return;
  node.textContent = message || "";
  node.hidden = !message;
}
function updateDashboardAudioTimeline() {
  const duration = getDashboardAudioDuration();
  const output = document.getElementById("dashboard-audio-duration");
  const hint = document.getElementById("dashboard-audio-first-hint");
  if (output) output.textContent = duration
    ? `${uiText("Audio duration", "အသံကြာချိန်")}: ${formatDashboardDuration(duration)}`
    : `${uiText("Audio duration", "အသံကြာချိန်")}: —`;
  if (hint) hint.hidden = !(dashboardVisuals.length && !duration);
  const orderButton = document.getElementById("dashboard-ai-order");
  if (orderButton) {
    const canOrder = Boolean(duration && dashboardVisuals.some((item) => item.use));
    orderButton.hidden = !canOrder;
    orderButton.disabled = !canOrder;
  }
}
function makeDashboardVisualFile(dataUrl, name) {
  const [header, data] = String(dataUrl).split(",", 2);
  const mime = header.match(/data:([^;]+)/)?.[1] || "image/jpeg";
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new File([bytes], name || "restored-image.jpg", { type: mime });
}
async function getDashboardPersistableDataUrl(file) {
  try {
    const sourceUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    if (file.size <= 300000) return sourceUrl;
    const image = new Image();
    image.src = sourceUrl;
    await image.decode();
    const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.72);
  } catch (_) { return ""; }
}
async function persistDashboardVisuals() {
  const snapshot = await Promise.all(dashboardVisuals.map(async (item) => ({
    name: item.file.name, use: item.use, dataUrl: await getDashboardPersistableDataUrl(item.file),
  })));
  try { localStorage.setItem(DASHBOARD_VISUALS_KEY, JSON.stringify(snapshot)); }
  catch (error) { console.warn("Could not save Dashboard image draft:", error); }
}
function renderDashboardVisuals() {
  const grid = document.getElementById("dashboard-visual-grid");
  if (!grid) return;
  grid.replaceChildren();
  dashboardVisuals.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `dashboard-visual-card${item.use ? "" : " is-skipped"}`;
    card.draggable = true;
    card.dataset.index = String(index);
    const isVideo = item.kind === "video";
    const media = document.createElement(isVideo ? "video" : "img");
    media.className = "dashboard-visual-thumb";
    media.alt = item.file.name;
    media.src = item.previewUrl || URL.createObjectURL(item.file);
    if (!item.previewUrl) item.previewUrl = media.src;
    if (isVideo) {
      media.muted = true; media.playsInline = true; media.preload = "metadata";
      media.addEventListener("loadedmetadata", () => { duration.textContent = formatDashboardDuration(media.duration); item.duration = media.duration; if (item.loop == null) item.loop = media.duration < (getDashboardAudioDuration() || media.duration); const loopButton = card.querySelector(".dashboard-visual-loop"); if (loopButton) { loopButton.textContent = item.loop ? uiText("Loop on", "Loop ဖွင့်") : uiText("Loop off", "Loop ပိတ်"); loopButton.setAttribute("aria-pressed", String(item.loop)); } const gifButton = card.querySelector(".dashboard-visual-gif"); if (gifButton) { gifButton.disabled = media.duration > 10; gifButton.title = gifButton.disabled ? uiText("Only videos up to 10 seconds can be converted.", "၁၀ စက္ကန့်အထိ ဗီဒီယိုများကိုသာ GIF ပြောင်းနိုင်ပါသည်။") : ""; } });
    }
    const number = document.createElement("span");
    number.className = "dashboard-visual-number";
    number.textContent = String(index + 1);
    const duration = document.createElement("span");
    duration.className = "dashboard-visual-duration";
    duration.textContent = item.duration ? formatDashboardDuration(item.duration) : "";
    if (isVideo) { const play = document.createElement("span"); play.className = "dashboard-visual-play-badge"; play.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i>'; card.appendChild(play); const hint = document.createElement("p"); hint.className = "dashboard-visual-media-hint"; hint.textContent = uiText("Faster option — try Loop first. GIFs can be larger and lower quality.", "ပိုမြန်သောနည်း — Loop ကို ပထမဆုံးစမ်းပါ။ GIF သည် ဖိုင်ပိုကြီးပြီး အရည်အသွေးနိမ့်နိုင်သည်။"); card.appendChild(hint); }
    const filename = document.createElement("span");
    filename.className = "dashboard-visual-name";
    filename.textContent = item.file.name;
    filename.title = item.file.name;
    const actions = document.createElement("div");
    actions.className = "dashboard-visual-card-actions";
    const up = document.createElement("button");
    up.type = "button"; up.className = "btn-sm"; up.textContent = "↑";
    up.setAttribute("aria-label", uiText("Move image up", "ပုံကို အပေါ်ရွှေ့ရန်"));
    up.disabled = index === 0; up.onclick = () => moveDashboardVisual(index, index - 1);
    const down = document.createElement("button");
    down.type = "button"; down.className = "btn-sm"; down.textContent = "↓";
    down.setAttribute("aria-label", uiText("Move image down", "ပုံကို အောက်ရွှေ့ရန်"));
    down.disabled = index === dashboardVisuals.length - 1; down.onclick = () => moveDashboardVisual(index, index + 1);
    const skip = document.createElement("button");
    skip.type = "button"; skip.className = "btn-sm dashboard-visual-skip";
    skip.textContent = item.use ? uiText("Use", "အသုံးပြု") : uiText("Skipped", "ကျော်ထား");
    skip.setAttribute("aria-pressed", String(item.use));
    skip.onclick = () => { item.use = !item.use; dashboardVisualOrderUndo = null; document.getElementById("dashboard-order-undo").hidden = true; renderDashboardVisuals(); persistDashboardVisuals(); };
    if (isVideo || item.isGif) {
      const loop = document.createElement("button"); loop.type = "button";
      if (item.isGif) loop.hidden = true; loop.className = "btn-sm dashboard-visual-loop"; loop.textContent = item.loop === false ? uiText("Loop off", "Loop ပိတ်") : uiText("Loop on", "Loop ဖွင့်"); loop.setAttribute("aria-pressed", String(item.loop !== false));
      loop.onclick = () => { item.loop = item.loop === false; loop.textContent = item.loop ? uiText("Loop on", "Loop ဖွင့်") : uiText("Loop off", "Loop ပိတ်"); loop.setAttribute("aria-pressed", String(item.loop)); persistDashboardVisuals(); };
      actions.append(loop);
      const gif = document.createElement("button"); gif.type = "button"; gif.className = "btn-sm dashboard-visual-gif"; gif.textContent = item.isGif ? uiText("Undo GIF", "GIF ပြန်ဖျက်") : uiText("Convert to GIF", "GIF ပြောင်း"); gif.disabled = !item.isGif && Number(item.duration || 0) > 10; gif.title = gif.disabled ? uiText("Only videos up to 10 seconds can be converted.", "၁၀ စက္ကန့်အထိ ဗီဒီယိုများကိုသာ GIF ပြောင်းနိုင်ပါသည်။") : ""; gif.onclick = () => item.isGif ? undoDashboardGif(index) : convertDashboardVisualToGif(index); actions.append(gif);
    }
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "dashboard-visual-remove"; remove.textContent = "×";
    remove.setAttribute("aria-label", `${uiText("Remove", "ဖယ်ရှားရန်")}: ${item.file.name}`);
    remove.onclick = () => removeDashboardVisual(index);
    actions.append(up, down, skip, remove);
    if (item.isGif) { const gifBadge = document.createElement("span"); gifBadge.className = "dashboard-visual-gif-badge"; gifBadge.textContent = "GIF"; card.appendChild(gifBadge); }
    card.append(media, number, duration, filename, actions);
    card.addEventListener("dragstart", (event) => { event.dataTransfer.setData("text/plain", String(index)); event.dataTransfer.effectAllowed = "move"; });
    card.addEventListener("dragover", (event) => { event.preventDefault(); card.classList.add("drag-over"); });
    card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
    card.addEventListener("drop", (event) => {
      event.preventDefault(); card.classList.remove("drag-over");
      const from = Number(event.dataTransfer.getData("text/plain"));
      if (Number.isInteger(from)) moveDashboardVisual(from, index);
    });
    grid.appendChild(card);
  });
  updateDashboardAudioTimeline();
  updateWorkflowFromUploads();
}
function moveDashboardVisual(from, to) {
  if (from < 0 || to < 0 || from >= dashboardVisuals.length || to >= dashboardVisuals.length || from === to) return;
  dashboardVisualOrderUndo = null; document.getElementById("dashboard-order-undo").hidden = true;
  const [item] = dashboardVisuals.splice(from, 1); dashboardVisuals.splice(to, 0, item);
  renderDashboardVisuals(); void persistDashboardVisuals();
}
function removeDashboardVisual(index) {
  const item = dashboardVisuals[index];
  if (item?.previewUrl?.startsWith("blob:")) URL.revokeObjectURL(item.previewUrl);
  dashboardVisualOrderUndo = null; document.getElementById("dashboard-order-undo").hidden = true;
  dashboardVisuals.splice(index, 1);
  renderDashboardVisuals(); void persistDashboardVisuals();
}
async function addDashboardVisualFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  const allowedTypes = ["image/png", "image/jpeg", "image/webp", "image/gif", "video/mp4", "video/quicktime", "video/webm"];
  const allowed = files.filter((file) => allowedTypes.includes(file.type) || /\.(png|jpe?g|webp|gif|mp4|mov|webm)$/i.test(file.name));
  if (allowed.length !== files.length) showDashboardVisualError(uiText("Only PNG, JPG, WebP, MP4, MOV, WebM, and GIF files are supported.", "PNG၊ JPG၊ WebP၊ MP4၊ MOV၊ WebM နှင့် GIF ဖိုင်များကိုသာ အသုံးပြုနိုင်ပါသည်။"));
  else showDashboardVisualError("");
  const room = Math.max(0, 10 - dashboardVisuals.length);
  if (allowed.length > room) showDashboardVisualError(uiText("You can add up to 10 visuals. Extra files were not added.", "ပုံ/ဗီဒီယို ၁၀ ခုအထိ ထည့်နိုင်ပါသည်။ ပိုနေသောဖိုင်များကို မထည့်ပါ။"));
  if (!room || !allowed.length) { renderDashboardVisuals(); return; }
  dashboardVisualOrderUndo = null; document.getElementById("dashboard-order-undo").hidden = true;
  allowed.slice(0, room).forEach((file) => { const isVideo = file.type.startsWith("video/") || /\.(mp4|mov|webm)$/i.test(file.name); dashboardVisuals.push({ file, kind: isVideo ? "video" : "image", isGif: file.type === "image/gif" || /\.gif$/i.test(file.name), loop: isVideo ? null : undefined, use: true, previewUrl: URL.createObjectURL(file) }); });
  renderDashboardVisuals();
  await persistDashboardVisuals();
  showDraftSaved();
}
async function convertDashboardVisualToGif(index) {
  const item = dashboardVisuals[index]; if (!item || item.kind !== "video") return;
  if (!item.duration) { const probe = document.createElement("video"); probe.src = item.previewUrl; await new Promise((resolve) => { probe.onloadedmetadata = resolve; probe.onerror = resolve; }); item.duration = probe.duration; }
  if (!item.duration || item.duration > 10) return;
  const button = document.querySelectorAll(".dashboard-visual-gif")[index]; if (button) button.disabled = true;
  try { const form = new FormData(); form.append("file", item.file, item.file.name); const response = await fetch("https://redcatpro-backend.onrender.com/visual-to-gif", { method: "POST", body: form }); if (!response.ok) throw new Error(`HTTP ${response.status}`); const blob = await response.blob(); item.originalFile = item.file; item.originalPreviewUrl = item.previewUrl; item.file = new File([blob], `${item.file.name.replace(/\.[^.]+$/, "")}.gif`, { type: "image/gif" }); item.kind = "image"; item.isGif = true; item.previewUrl = URL.createObjectURL(blob); renderDashboardVisuals(); await persistDashboardVisuals(); } catch (error) { showDashboardVisualError(uiText("GIF conversion failed. Try Loop instead.", "GIF ပြောင်းမရပါ။ Loop ကို စမ်းကြည့်ပါ။")); } finally { if (button) button.disabled = false; }
}
function undoDashboardGif(index) { const item = dashboardVisuals[index]; if (!item?.originalFile) return; if (item.previewUrl?.startsWith("blob:")) URL.revokeObjectURL(item.previewUrl); item.file = item.originalFile; item.kind = "video"; item.isGif = false; item.previewUrl = item.originalPreviewUrl; delete item.originalFile; delete item.originalPreviewUrl; renderDashboardVisuals(); void persistDashboardVisuals(); }
async function orderDashboardVisuals() {
  const duration = getDashboardAudioDuration();
  const selected = dashboardVisuals.filter((item) => item.use);
  if (!duration || !selected.length) return;
  const button = document.getElementById("dashboard-ai-order");
  const original = button?.innerHTML;
  dashboardVisualOrderUndo = dashboardVisuals.map((item) => item);
  if (button) { button.disabled = true; button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Arranging…", "အစီအစဉ်ချနေသည်…")}`; }
  showDashboardVisualError("");
  try {
    const form = appendGeminiKey(new FormData(), "/order-visuals");
    form.append("audio_duration", String(duration));
    form.append("context", document.getElementById("tts-script")?.value || "");
    selected.forEach((item) => form.append("visuals", item.file, item.file.name));
    const response = await fetch("https://redcatpro-backend.onrender.com/order-visuals", { method: "POST", body: form });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const order = data.ordered_indices || data.order || data.indices || data.ordered;
    if (!Array.isArray(order) || order.length !== selected.length || order.some((value) => !Number.isInteger(Number(value)))) throw new Error("Invalid ordering response");
    let indices = order.map(Number);
    if (indices.includes(selected.length) && !indices.includes(0)) indices = indices.map((index) => index - 1);
    if (new Set(indices).size !== selected.length || indices.some((index) => index < 0 || index >= selected.length)) throw new Error("Invalid ordering response");
    const ordered = indices.map((index) => selected[index]);
    const skipped = dashboardVisuals.filter((item) => !item.use);
    // Keep skipped files at the end so their relative order is preserved but they are never exported.
    dashboardVisuals = [...ordered, ...skipped];
    renderDashboardVisuals(); await persistDashboardVisuals();
    document.getElementById("dashboard-order-undo").hidden = false;
  } catch (error) {
    dashboardVisualOrderUndo = null;
    showDashboardVisualError(uiText("AI ordering is unavailable right now. Your upload order is unchanged.", "AI အစီအစဉ်ချခြင်း မရနိုင်ပါ။ တင်ထားသည့် မူလအစီအစဉ်ကို မပြောင်းလဲပါ။"));
    console.warn("Dashboard image ordering request failed:", error.message);
  } finally {
    if (button) { button.innerHTML = original; updateDashboardAudioTimeline(); }
  }
}
function undoDashboardVisualOrder() {
  if (!dashboardVisualOrderUndo) return;
  dashboardVisuals = dashboardVisualOrderUndo;
  dashboardVisualOrderUndo = null;
  document.getElementById("dashboard-order-undo").hidden = true;
  renderDashboardVisuals(); void persistDashboardVisuals();
}
async function restoreDashboardVisuals() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(DASHBOARD_VISUALS_KEY) || "[]"); } catch (_) { return; }
  if (!Array.isArray(saved) || !saved.length) return;
  for (const item of saved.slice(0, 10)) {
    if (!item.dataUrl) continue;
    try {
      const file = makeDashboardVisualFile(item.dataUrl, item.name);
      dashboardVisuals.push({ file, use: item.use !== false, previewUrl: item.dataUrl });
    } catch (error) { console.warn("Could not restore one Dashboard image:", error); }
  }
  if (dashboardVisuals.length) { dashboardVisualsRestored = true; renderDashboardVisuals(); }
}
function showDraftRestored() {
  const badge = document.getElementById("draft-restored-badge");
  if (!badge) return;
  badge.hidden = false;
  clearTimeout(restoredBadgeTimeout);
  restoredBadgeTimeout = setTimeout(() => { badge.hidden = true; }, 2000);
}
function updateCaptionBackgroundOpacity(type, rawValue) {
  const opacity = Math.min(100, Math.max(0, Number(rawValue) || 0));
  const input = document.getElementById(`caption-bg-opacity-${type}`);
  const output = document.getElementById(`caption-bg-opacity-value-${type}`);
  if (input) input.value = String(opacity);
  if (output) output.textContent = `${opacity}%`;
  captionStates[type].bgOpacity = opacity / 100;
  applyBgStyle(type);
}
const baseUpdateCaptionStyle = updateCaptionStyle;
updateCaptionStyle = function(type, property, value, element) {
  baseUpdateCaptionStyle(type, property, value, element);
  if (property === "bgColor") applyBgStyle(type);
};
const baseApplyBgStyle = applyBgStyle;
applyBgStyle = function(type) {
  baseApplyBgStyle(type);
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  const enabled = Boolean(document.getElementById(`toggle-bg-${type}`)?.checked);
  const color = captionStates[type]?.bgColor || "#000000";
  const opacity = captionStates[type]?.bgOpacity ?? 0.7;
  const hex = color.replace("#", "");
  const rgb = hex.length === 6 ? [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16)).join(",") : "0,0,0";
  if (wrapper) wrapper.style.background = enabled ? `rgba(${rgb}, ${opacity})` : "transparent";
  const preview = document.getElementById(`cap-preview-${type}`);
  if (preview) preview.style.backgroundColor = enabled ? `rgba(${rgb}, ${opacity})` : "";
};
const baseGetCaptionExportData = getCaptionExportData;
getCaptionExportData = function(prefix) {
  const result = baseGetCaptionExportData(prefix);
  result.bg_opacity = captionStates[prefix === "dash" ? "dash" : prefix === "commentary" ? "commentary" : "auto"]?.bgOpacity ?? 0.7;
  result.outline_width = Number.parseInt(captionStates[prefix === "dash" ? "dash" : prefix === "commentary" ? "commentary" : "auto"]?.outlineWidth || "2", 10) || 0;
  result.box_pad_x = captionStates[prefix === "dash" ? "dash" : prefix === "commentary" ? "commentary" : "auto"]?.boxPadX ?? 12;
  result.box_pad_y = captionStates[prefix === "dash" ? "dash" : prefix === "commentary" ? "commentary" : "auto"]?.boxPadY ?? 6;
  return result;
};

// AI-backed by default; deterministic local ideas/scripts remain a network-offline fallback only.
async function generateAutoStudioIdeas() {
  if (getAutoStudioMode() !== "category") return;
  const category = getAutoStudioEffectiveCategory();
  const duration = getAutoStudioDuration();
  if (!category || !DURATION_OPTIONS.some((option) => option.value === duration)) return;
  const list = document.getElementById("auto-idea-items");
  const wrapper = document.getElementById("auto-idea-list");
  const button = document.getElementById("btn-generate-ideas");
  if (!list || !wrapper || !button) return;
  clearAutoStudioIdeaWorkflow();
  const original = button.innerHTML;
  button.dataset.loading = "true";
  button.disabled = true;
  button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Generating titles…", "ခေါင်းစဉ်များ ဖန်တီးနေသည်…")}`;
  autoIdeaRequestController?.abort();
  autoIdeaRequestController = new AbortController();
  let ideas;
  try {
    const response = await fetch(IDEAS_API_URL, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiKeyPayload({ category, custom_category: document.getElementById("custom-category")?.value.trim() || "", duration, language: getUiLanguage(), style: getAutoStudioScriptStyle() || "auto" }, "/generate-ideas")),
      signal: autoIdeaRequestController.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.ideas) || data.ideas.length < 1) throw new Error("No ideas returned");
    ideas = data.ideas.slice(0, 10).map((idea, index) => typeof idea === "string" ? { id: index + 1, title: idea, hook: "" } : idea);
    if (ideas.length !== 10) throw new Error("Expected 10 title ideas");
  } catch (error) {
    if (error.name === "AbortError") return;
    console.warn("Ideas API unavailable; using offline fallback:", error.message);
    const categoryLabel = getAutoStudioCategoryLabelForIdeas() || category;
    ideas = Array.from({ length: 10 }, (_, index) => ({ id: index + 1, title: AUTO_STUDIO_I18N.my[`autoStudio.ideaTemplate${index + 1}`].replace(/\{\{category\}\}/g, categoryLabel) }));
    showAutoStudioInlineNotice(uiText("Could not reach the idea service. Showing offline suggestions.", "အကြံဉာဏ်ဝန်ဆောင်မှုသို့ မချိတ်ဆက်နိုင်ပါ။ အော့ဖ်လိုင်း အကြံပြုချက်များကို ပြသထားပါသည်။"));
  } finally {
    button.dataset.loading = "false"; button.disabled = false; button.innerHTML = original; applyAutoStudioTranslations(); updateAutoStudioGenerateState();
  }
  if (!ideas) return;
  autoStudioGeneratedIdeas = ideas;
  const cards = ideas.map((idea, index) => {
    const title = String(idea.title || idea.headline || "").trim();
    const card = document.createElement("button");
    card.type = "button"; card.className = "auto-studio-title-option idea-item";
    card.dataset.ideaId = String(idea.id ?? index + 1); card.setAttribute("role", "listitem"); card.setAttribute("aria-pressed", "false");
    card.title = title;
    const titleText = document.createElement("span"); titleText.className = "auto-studio-idea-title"; titleText.textContent = title; card.appendChild(titleText);
    const hook = String(idea.hook || "").trim();
    if (hook) { const hookText = document.createElement("small"); hookText.className = "auto-studio-idea-hook"; hookText.textContent = hook; card.appendChild(hookText); }
    card.addEventListener("click", () => selectAutoStudioIdea(title, card));
    return card;
  }).filter((card) => card.textContent);
  list.replaceChildren(...cards); wrapper.classList.remove("is-hidden");
  updateAutoStudioGenerateState();
}
function showAutoStudioInlineNotice(message, english = message, burmese = message) {
  const parent = document.getElementById("auto-generate-ideas-group");
  if (!parent) return;
  let note = document.getElementById("auto-studio-api-notice");
  if (!note) { note = document.createElement("p"); note.id = "auto-studio-api-notice"; note.className = "auto-studio-api-notice"; note.setAttribute("role", "status"); parent.appendChild(note); }
  note.dataset.en = english; note.dataset.mm = burmese;
  note.textContent = getUiLanguage() === "en" ? english : burmese;
  clearTimeout(note._timer); note._timer = setTimeout(() => note.remove(), 5000);
}
async function generateAutoStudioScriptMock() {
  if (getAutoStudioMode() !== "category") return;
  const titleValue = document.getElementById("auto-category-title")?.value.trim() || autoStudioSelectedIdea;
  if (!titleValue) return;
  autoStudioSelectedIdea = titleValue;
  try { localStorage.setItem(AUTO_STUDIO_SELECTED_TITLE_KEY, titleValue); } catch (_) {}
  const button = document.getElementById("btn-generate-script");
  const output = document.getElementById("auto-category-script-preview-text");
  if (!button || !output) return;
  const original = button.innerHTML;
  button.dataset.loading = "true";
  button.disabled = true;
  button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Writing script…", "ဇာတ်ညွှန်း ရေးနေသည်…")}`;
  autoScriptRequestController?.abort();
  autoScriptRequestController = new AbortController();
  let script = "";
  let scriptMeta = null;
  const request = { title: titleValue, category: getAutoStudioEffectiveCategory(), duration: getAutoStudioDuration(), language: getUiLanguage(), style: getAutoStudioScriptStyle() || "auto" };
  try {
    const response = await fetch(SCRIPT_API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(geminiKeyPayload(request, "/generate-script")), signal: autoScriptRequestController.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    script = String(data.script || "").trim();
    scriptMeta = {
      targetChars: Number(data.target_chars) || 0,
      actualChars: Number(data.actual_chars) || script.length,
      duration: String(data.duration || request.duration),
      lengthOk: data.length_ok !== false,
      source: String(data.source || "unknown")
    };
    if (!script) throw new Error("Empty script response");
  } catch (error) {
    if (error.name === "AbortError") return;
    console.warn("Script API unavailable; using offline fallback:", error.message);
    const count = DURATION_OPTIONS.find((option) => option.value === request.duration)?.mockLines || 3;
    script = Array.from({ length: count }, (_, index) => autoStudioText(`autoStudio.mockScript${index + 1}`)).join("\n\n");
    showAutoStudioInlineNotice(uiText("Could not reach the script service. Showing an offline draft.", "ဇာတ်ညွှန်းဝန်ဆောင်မှုသို့ မချိတ်ဆက်နိုင်ပါ။ အော့ဖ်လိုင်း မူကြမ်းကို ပြသထားပါသည်။"));
  } finally { button.dataset.loading = "false"; button.disabled = false; button.innerHTML = original; applyAutoStudioTranslations(); }
  if (!script) return;
  // The chosen idea title is UI-only: never place it in script/caption/export fields.
  output.value = script;
  document.getElementById("auto-category-script-preview")?.classList.remove("is-hidden");
  let lengthStatus = document.getElementById("auto-script-length-status");
  if (!lengthStatus) {
    lengthStatus = document.createElement("div");
    lengthStatus.id = "auto-script-length-status";
    lengthStatus.className = "auto-script-length-status";
    lengthStatus.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0;font-size:0.88rem;";
    document.getElementById("auto-category-script-preview")?.appendChild(lengthStatus);
  }
  lengthStatus.replaceChildren();
  if (scriptMeta?.targetChars) {
    const label = document.createElement("span");
    const minutes = scriptMeta.duration;
    label.textContent = scriptMeta.lengthOk
      ? (getUiLanguage() === "en"
        ? `Script: ${scriptMeta.actualChars.toLocaleString()} chars (target ~${scriptMeta.targetChars.toLocaleString()} for ${minutes}) ✓`
        : `ဇာတ်ညွှန်း ${scriptMeta.actualChars.toLocaleString()} လုံး (ရည်မှန်းချက် ~${scriptMeta.targetChars.toLocaleString()}၊ ${minutes}) ✓`)
      : (getUiLanguage() === "en"
        ? `Script: ${scriptMeta.actualChars.toLocaleString()} chars (target ~${scriptMeta.targetChars.toLocaleString()} for ${minutes}) — outside target range`
        : `ဇာတ်ညွှန်းအရှည် မကိုက်ညီပါ — ${scriptMeta.actualChars.toLocaleString()} လုံး / ရည်မှန်းချက် ~${scriptMeta.targetChars.toLocaleString()} (${minutes})`);
    label.style.color = scriptMeta.lengthOk ? "var(--success, #26945b)" : "var(--warning, #b7791f)";
    lengthStatus.appendChild(label);
    if (!scriptMeta.lengthOk) {
      const fit = document.createElement("button");
      fit.type = "button";
      fit.className = "btn btn-secondary btn-sm";
      fit.textContent = getUiLanguage() === "en" ? "Fit to duration" : "ကြာချိန်နှင့် ကိုက်ညီအောင် ပြင်မည်";
      fit.addEventListener("click", () => { void generateAutoStudioScriptMock(); });
      lengthStatus.appendChild(fit);
    }
  }
  updateAutoStudioGenerateState();
  void refreshCaptionContent("auto");
}

const legacyGenerateVideoProcess = generateVideoProcess;
generateVideoProcess = async function(studio) {
  if (studio !== "dashboard") return legacyGenerateVideoProcess(studio);
  const planUsage = window.RedCatPlanUsage;
  if (!planUsage || typeof planUsage.runIfAllowed !== "function") {
    window.alert(uiText("The export controls failed to load. Refresh the page and try again.", "ထုတ်ယူမှုစနစ် မဖွင့်နိုင်ပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပြီး ထပ်စမ်းပါ။")); return;
  }
  const button = document.querySelector("#dashboard button[onclick=\"generateVideoProcess('dashboard')\"]");
  if (!button) return;
  const oldMarkup = button.innerHTML;
  button.disabled = true; button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Rendering…", "ဖန်တီးနေပါသည်…")}`;
  showDashboardProgress(); setWorkflowStep(3);
  try {
    const result = await planUsage.runIfAllowed(async () => {
      const audioInput = document.getElementById("file-dash-audio");
      const voicePlayer = document.getElementById("tts-audio-dash");
      const audioUrl = voicePlayer?.dataset.objectUrl;
      const selected = dashboardVisuals.filter((item) => item.use);
      if ((!dashboardAudios.length && !audioInput?.files?.[0] && !audioUrl) || !selected.length) return { success: false, code: "missing-inputs" };
      const form = new FormData();
      if (dashboardAudios.length) { dashboardAudios.forEach((item) => form.append("audios", item.file, item.file.name)); form.append("audio_overrides", JSON.stringify(dashboardAudios.map((item, index) => item.override ? ({ index, volume: item.override.volume, speed: item.override.speed }) : null).filter(Boolean))); }
      else { let audioFile = audioInput.files[0], audioName = audioFile?.name || "generated-voice.mp3"; if (audioUrl) { const response = await fetch(audioUrl); if (!response.ok) throw new Error("Could not read generated voice audio."); audioFile = await response.blob(); audioName = voicePlayer.dataset.audioFilename || audioName; } form.append("audio", audioFile, audioName); }
      selected.forEach((item) => form.append("visuals", item.file, item.file.name));
      const ratio = document.querySelector("#dashboard .ratio-group .btn-option.active")?.dataset.ratio || "16-9";
      form.append("ratio", ratio);
      const bgm = document.getElementById("file-dash-bgm")?.files?.[0]; if (bgm) form.append("bgm", bgm, bgm.name);
      form.append("captions_data", JSON.stringify(getCaptionExportItems("dash")));
      let logo = document.getElementById("file-dash-logo")?.files?.[0]; if (logo) logo = await prepareLogoForExport(logo, logo.name);
      if (logo) form.append("logo", logo, logo.name || "logo.png");
      const logoWidth = document.getElementById("dash-logo-size")?.value || "100";
      const logoOpacity = document.getElementById("dash-logo-opacity")?.value ?? "1";
      form.append("logo_width", logoWidth); form.append("logo_opacity", logoOpacity); form.append("logo_position", "top-right");
      const dashboardLogoRadius = Number(document.getElementById("dash-logo-round-corners")?.value || 0);
      form.append("logo_corner_radius", String(dashboardLogoRadius)); form.append("logo_radius", String(Math.max(0, Math.min(200, dashboardLogoRadius))));
      form.append("watermark_text", document.getElementById("dash-wm-text")?.value.trim() || "");
      const dashboardWatermark = document.getElementById("overlay-wm-dash");
      const dashboardWatermarkSize = Number(document.getElementById("dash-watermark-size")?.value ?? 20);
      const dashboardWatermarkOpacity = Number(document.getElementById("dash-watermark-opacity")?.value ?? 0.5);
      form.append("watermark_font", "NotoSansMyanmar-Bold"); form.append("watermark_size", String(Math.round(dashboardWatermarkSize * rcExportScale("dash"))));
      form.append("watermark_position", "bottom-left"); form.append("watermark_opacity", String(Math.max(0, Math.min(1, dashboardWatermarkOpacity)))); form.append("watermark_color", dashboardWatermark?.style.color || "#FFFFFF");
      const usesUploadedAudio = dashboardAudios.length > 0 || Boolean(audioInput?.files?.[0]);
      const speed = usesUploadedAudio
        ? (dashboardAudios.length ? dashboardAudioBulk.speed : Number(document.getElementById("dash-audio-speed")?.value || 1))
        : Number(document.getElementById("voice-speed-slider-dash")?.value || localStorage.getItem(AUDIO_SPEED_KEY) || 1);
      form.append("speed", String(Math.min(2, Math.max(.5, speed))));
      const singleVolume = Number(document.getElementById("dash-audio-volume")?.value ?? 1);
      const volume = dashboardAudios.length ? dashboardAudioBulk.volume : singleVolume;
      form.append("volume", String(Math.min(2, Math.max(0, volume))));
      const preview = document.getElementById("preview-dashboard"); const status = showRenderStatus(preview);
      try {
        appendGeminiKey(form, API_URL);
         const response = await fetch(API_URL, { method: "POST", body: form });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const blob = await response.blob(); if (!blob.size) throw new Error("Empty video export");
        return { success: true, blob };
      } finally { status.remove(); }
    });
    if (result.success) { showGeneratedVideo("dashboard", result.result.blob); refreshPlanUsageUI(); }
    else if (result.code === "plan-limit-reached") {
      const weekly = result.allowance.reason === "weekly-limit";
      window.alert(uiText(`The ${result.allowance.planKey} plan's ${weekly ? "weekly" : "daily"} export limit has been reached.`, `${result.allowance.planKey} အစီအစဉ်၏ ထုတ်ယူမှုကန့်သတ်ချက် ပြည့်သွားပါပြီ။`));
    } else if (result.code === "missing-inputs") window.alert(uiText("Upload audio and add at least one image marked Use.", "အသံတင်ပြီး အသုံးပြုရန် ရွေးထားသော ပုံ အနည်းဆုံးတစ်ပုံ ထည့်ပါ။"));
    else window.alert(uiText("Video export failed. Please try again.", "ဗီဒီယို ထုတ်ယူမှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။"));
  } catch (error) {
    console.error("Dashboard video generation failed:", error.message);
    window.alert(uiText("Video export failed. Please check the backend service and try again.", "ဗီဒီယို ထုတ်ယူမှု မအောင်မြင်ပါ။ Backend ကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။"));
  } finally { button.disabled = false; button.innerHTML = oldMarkup; hideDashboardProgress(0); }
};

// Restore visual files, speed, caption padding and independently saved Auto Studio overlays once DOM exists.
document.addEventListener("DOMContentLoaded", async () => {
  await restoreDashboardVisuals();
  let restoredAny = dashboardVisualsRestored;
  try {
    const speed = Number(localStorage.getItem(AUDIO_SPEED_KEY));
    if (Number.isFinite(speed) && speed >= .5 && speed <= 2) {
      ["dash-audio-speed", "voice-speed-slider-dash", "voice-speed-slider-auto"].forEach((id) => {
        const input = document.getElementById(id); if (input) input.value = String(speed);
      });
      updateMediaControl("dash-audio", "speed", speed);
      updateVoiceValue("speed", speed, "dash"); updateVoiceValue("speed", speed, "auto");
      restoredAny = true;
    }
    if (localStorage.getItem(AUTO_STUDIO_DURATION_KEY)) restoredAny = true;
    if (localStorage.getItem(CAPTION_BOX_PADDING_KEY)) restoredAny = true;
    if (localStorage.getItem(AUTO_PHOTO_LOGO_KEY) || localStorage.getItem(AUTO_TEXT_WATERMARK_KEY)) restoredAny = true;
  } catch (_) {}
  ["dash", "auto"].forEach((type) => {
    // initializeCaptionBoxPadding has already loaded persisted axis values.
    const opacity = document.getElementById(`caption-bg-opacity-${type}`);
    if (opacity) updateCaptionBackgroundOpacity(type, opacity.value);
  });
  const dashAudio = document.getElementById("dash-audio");
  dashAudio?.addEventListener("loadedmetadata", updateDashboardAudioTimeline);
  dashAudio?.addEventListener("durationchange", updateDashboardAudioTimeline);
  updateDashboardAudioTimeline();
  if (restoredAny) showDraftRestored();
});

// Keep existing Dashboard preview/workflow helpers compatible with the multi-file queue.
const legacyUpdateWorkflowFromUploads = updateWorkflowFromUploads;
updateWorkflowFromUploads = function() {
  const hasAudio = Boolean(dashboardAudios.length || document.getElementById("file-dash-audio")?.files?.length || document.getElementById("tts-audio-dash")?.dataset.objectUrl);
  const hasVisual = dashboardVisuals.some((item) => item.use);
  setWorkflowStep(hasAudio && hasVisual ? 2 : 1);
};
const legacyClearDashboardMedia = clearDashboardMedia;
clearDashboardMedia = function() {
  dashboardVisuals.forEach((item) => { if (item.previewUrl?.startsWith("blob:")) URL.revokeObjectURL(item.previewUrl); });
  dashboardVisuals = []; dashboardVisualOrderUndo = null;
  try { localStorage.removeItem(DASHBOARD_VISUALS_KEY); } catch (_) {}
  const grid = document.getElementById("dashboard-visual-grid"); grid?.replaceChildren();
  document.getElementById("dashboard-order-undo").hidden = true;
  showDashboardVisualError("");
  legacyClearDashboardMedia();
  updateDashboardAudioTimeline();
  void refreshCaptionContent("dash");
  updateVoiceControlAvailability("dash");
};
const priorRenderDashboardVisuals = renderDashboardVisuals;
renderDashboardVisuals = function() {
  priorRenderDashboardVisuals();
  const preview = document.getElementById("preview-dashboard");
  if (!preview) return;
  let current = preview.querySelector(".dashboard-primary-visual");
  const first = dashboardVisuals.find((item) => item.use);
  if (!first) {
    current?.remove();
    const empty = preview.querySelector(".preview-empty-state"); if (empty) empty.style.display = "flex";
  } else {
    if (!current) { current = document.createElement("img"); current.className = "uploaded-visual dashboard-primary-visual"; current.style.cssText = "position:absolute;inset:0;z-index:0;width:100%;height:100%;object-fit:contain;"; preview.appendChild(current); }
    current.src = first.previewUrl;
    const empty = preview.querySelector(".preview-empty-state"); if (empty) empty.style.display = "none";
  }
  syncPlatformPreviewMedia(); updateDashboardPreviewEffects();
};
const priorAudioDuration = getDashboardAudioDuration;
getDashboardAudioDuration = function() {
  const uploaded = priorAudioDuration(); if (uploaded) return uploaded;
  const generated = document.getElementById("tts-audio-dash");
  return Number.isFinite(generated?.duration) && generated.duration > 0 ? generated.duration : null;
};
const priorUpdateVoiceValue = updateVoiceValue;
updateVoiceValue = function(type, value, studio = "auto") {
  priorUpdateVoiceValue(type, value, studio);
  if (type === "speed") {
    const rate = Number(value);
    const ttsAudio = document.getElementById(`tts-audio-${studio}`);
    if (ttsAudio) ttsAudio.playbackRate = rate;
    const generated = document.getElementById(`generated-video-${studio}`);
    if (generated) generated.playbackRate = rate;
  }
};

// A dragged overlay is assigned the nearest supported backend anchor; resizing never updates position.
function recordDraggedAutoOverlayPosition(element) {
  if (!element || element.dataset.manualPosition !== "true") return;
  const preview = element.closest(".video-preview");
  const box = element.getBoundingClientRect(); const bounds = preview?.getBoundingClientRect();
  if (!bounds?.width || !bounds?.height) return;
  const cx = (box.left + box.width / 2 - bounds.left) / bounds.width;
  const cy = (box.top + box.height / 2 - bounds.top) / bounds.height;
  const horizontal = cx < .34 ? "left" : cx > .66 ? "right" : "center";
  const vertical = cy < .34 ? "top" : cy > .66 ? "bottom" : "center";
  const position = horizontal === "center" && vertical === "center" ? "center" : `${vertical}-${horizontal}`;
  if (element.id === "overlay-logo-auto") autoStudioLogoPosition = autoPhotoLogo.position = position;
  else autoStudioWatermarkPosition = autoTextWatermark.position = position;
  applyAutoStudioLogoSettings();
}
document.addEventListener("pointerup", (event) => {
  const element = event.target.closest?.("#overlay-logo-auto, #overlay-wm-auto");
  if (element) setTimeout(() => recordDraggedAutoOverlayPosition(element), 0);
});

// Abandon stale ideas/scripts when a category, duration, or generation mode changes.
const uncancelledClearAutoStudioIdeaWorkflow = clearAutoStudioIdeaWorkflow;
clearAutoStudioIdeaWorkflow = function() {
  autoIdeaRequestController?.abort();
  autoScriptRequestController?.abort();
  uncancelledClearAutoStudioIdeaWorkflow();
};

const previousResetAutoOverlayPosition = resetAutoOverlayPosition;
resetAutoOverlayPosition = function(kind) {
  if (kind === "photo") {
    autoStudioLogoPosition = autoPhotoLogo.position = "top-right";
  } else if (kind === "text") {
    autoStudioWatermarkPosition = autoTextWatermark.position = "bottom-right";
  }
  const element = document.getElementById(kind === "photo" ? "overlay-logo-auto" : "overlay-wm-auto");
  if (element) element.dataset.manualPosition = "false";
  previousResetAutoOverlayPosition(kind);
};

// Script delivery style is independent of category and is available in category mode.
const SCRIPT_STYLES = [
  { id: "auto", label: "AI ရွေးချယ်ပေးရန်", en: "AI chooses", subtitle: "" },
  { id: "humorous", label: "ဟာသနှော", en: "Humorous", subtitle: "" },
  { id: "examples", label: "ဥပမာများ ပိုထည့်", en: "More examples", subtitle: "" },
  { id: "professional", label: "Professional", en: "Professional", subtitle: "" },
  { id: "formal", label: "Formal", en: "Formal", subtitle: "သူငယ်ချင်းအချင်းချင်း" },
];
const AUTO_STUDIO_SCRIPT_STYLE_KEY = "redcat.scriptStyle";
let autoStudioScriptStyle = "auto";
let autoStudioResolvedStyle = "";
function getAutoStudioScriptStyle() { return SCRIPT_STYLES.some((style) => style.id === autoStudioScriptStyle) ? autoStudioScriptStyle : "auto"; }
function getAutoStudioStyleLabel(id) {
  const style = SCRIPT_STYLES.find((item) => item.id === id);
  if (!style) return "";
  return getUiLanguage() === "en" ? style.en : style.label;
}
function setAutoStudioResolvedStyle(id, target) {
  autoStudioResolvedStyle = SCRIPT_STYLES.some((style) => style.id === id && id !== "auto") ? id : "";
  document.querySelectorAll("#auto-studio .auto-studio-style-badge").forEach((badge) => badge.remove());
  if (!autoStudioResolvedStyle) return;
  const host = target === "ideas" ? document.querySelector("#auto-idea-list .auto-studio-title-picker-heading") : document.querySelector("#auto-category-script-preview label");
  if (!host) return;
  const badge = document.createElement("span");
  badge.className = "auto-studio-style-badge";
  badge.textContent = `${getUiLanguage() === "en" ? "Selected style" : "ရွေးထားသော ဟန်"} — ${getAutoStudioStyleLabel(autoStudioResolvedStyle)}`;
  host.appendChild(badge);
}
function renderAutoStudioScriptStyles() {
  const container = document.getElementById("auto-studio-style-options");
  if (!container) return;
  const english = getUiLanguage() === "en";
  container.replaceChildren(...SCRIPT_STYLES.map((style) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `auto-studio-style-button${style.id === getAutoStudioScriptStyle() ? " selected" : ""}`;
    button.dataset.scriptStyle = style.id;
    button.setAttribute("aria-pressed", String(style.id === getAutoStudioScriptStyle()));
    button.textContent = english ? style.en : style.label;
    if (style.subtitle) { const small = document.createElement("small"); small.textContent = style.subtitle; button.appendChild(small); }
    return button;
  }));
  const label = document.getElementById("auto-studio-style-label");
  if (label) label.textContent = english ? "Script style" : "ဇာတ်ညွှန်း ရေးဟန်";
}
function selectAutoStudioScriptStyle(id) {
  if (!SCRIPT_STYLES.some((style) => style.id === id)) return;
  autoIdeaRequestController?.abort();
  autoScriptRequestController?.abort();
  autoStudioScriptStyle = id;
  try { localStorage.setItem(AUTO_STUDIO_SCRIPT_STYLE_KEY, id); } catch (error) { console.warn("Could not save script style:", error); }
  renderAutoStudioScriptStyles();
  setAutoStudioResolvedStyle("", "");
  clearAutoStudioGeneratedScript();
  if (autoStudioSelectedIdea) showAutoStudioContextChangeWarning();
  updateAutoStudioGenerateState();
}
function initializeAutoStudioScriptStyle() {
  try {
    const saved = localStorage.getItem(AUTO_STUDIO_SCRIPT_STYLE_KEY);
    autoStudioScriptStyle = SCRIPT_STYLES.some((style) => style.id === saved) ? saved : "auto";
  } catch (_) { autoStudioScriptStyle = "auto"; }
  renderAutoStudioScriptStyles();
  const root = document.getElementById("auto-studio");
  root?.addEventListener("click", (event) => {
    const button = event.target.closest(".auto-studio-style-button");
    if (button) selectAutoStudioScriptStyle(button.dataset.scriptStyle);
  });
}
document.addEventListener("DOMContentLoaded", initializeAutoStudioScriptStyle);

// Override the network-backed handlers so both ideas and scripts carry the chosen style.
generateAutoStudioIdeas = async function() {
  const category = getAutoStudioEffectiveCategory();
  const duration = getAutoStudioDuration();
  if (!category || !DURATION_OPTIONS.some((option) => option.value === duration)) return;
  const list = document.getElementById("auto-idea-items");
  const wrapper = document.getElementById("auto-idea-list");
  const button = document.getElementById("btn-generate-ideas");
  if (!list || !wrapper || !button) return;
  clearAutoStudioIdeaWorkflow();
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Generating ideas…", "အကြံဉာဏ်များ ဖန်တီးနေသည်…")}`;
  autoIdeaRequestController?.abort();
  autoIdeaRequestController = new AbortController();
  const requestedStyle = getAutoStudioScriptStyle();
  let ideas; let resolved = "";
  try {
    const response = await fetch(IDEAS_API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(geminiKeyPayload({ category, custom_category: document.getElementById("custom-category")?.value.trim() || "", duration, language: getUiLanguage(), script_style: requestedStyle }, "/generate-ideas")), signal: autoIdeaRequestController.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.ideas) || data.ideas.length < 1) throw new Error("No ideas returned");
    ideas = data.ideas.slice(0, 10).map((idea, index) => typeof idea === "string" ? { id: index + 1, title: idea } : idea);
    resolved = data.style || "";
  } catch (error) {
    if (error.name === "AbortError") return;
    console.warn("Ideas API unavailable; using offline fallback:", error.message);
    const categoryLabel = getAutoStudioCategoryLabelForIdeas() || category;
    ideas = Array.from({ length: 10 }, (_, index) => ({ id: index + 1, title: AUTO_STUDIO_I18N.my[`autoStudio.ideaTemplate${index + 1}`].replace(/\{\{category\}\}/g, categoryLabel) }));
    showAutoStudioInlineNotice(uiText("Could not reach the idea service. Showing offline suggestions.", "အကြံဉာဏ်ဝန်ဆောင်မှုသို့ မချိတ်ဆက်နိုင်ပါ။ အော့ဖ်လိုင်း အကြံပြုချက်များကို ပြသထားပါသည်။"));
  } finally { button.disabled = false; button.innerHTML = original; applyAutoStudioTranslations(); updateAutoStudioGenerateState(); }
  if (!ideas) return;
  const cards = ideas.map((idea, index) => {
    const title = String(idea.title || idea.headline || "").trim();
    const card = document.createElement("button");
    card.type = "button"; card.className = "auto-studio-title-option idea-item"; card.dataset.ideaId = String(idea.id ?? index + 1); card.setAttribute("role", "listitem"); card.setAttribute("aria-pressed", "false"); card.title = title; card.textContent = title;
    card.addEventListener("click", () => selectAutoStudioIdea(title, card));
    return card;
  }).filter((card) => card.textContent);
  list.replaceChildren(...cards); wrapper.classList.remove("is-hidden"); setAutoStudioResolvedStyle(requestedStyle === "auto" ? resolved : "", "ideas"); updateAutoStudioGenerateState();
};
generateAutoStudioScriptMock = async function() {
  if (!autoStudioSelectedIdea) return;
  const button = document.getElementById("btn-generate-script");
  const output = document.getElementById("auto-category-script-preview-text");
  if (!button || !output) return;
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${uiText("Writing script…", "ဇာတ်ညွှန်း ရေးနေသည်…")}`;
  autoScriptRequestController?.abort(); autoScriptRequestController = new AbortController();
  let script = ""; let resolved = "";
  const request = { title: autoStudioSelectedIdea, category: getAutoStudioEffectiveCategory(), duration: getAutoStudioDuration(), script_style: getAutoStudioScriptStyle() };
  try {
    const response = await fetch(SCRIPT_API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(geminiKeyPayload(request)), signal: autoScriptRequestController.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json(); script = String(data.script || "").trim(); resolved = data.style || "";
    if (!script) throw new Error("Empty script response");
  } catch (error) {
    if (error.name === "AbortError") return;
    console.warn("Script API unavailable; using offline fallback:", error.message);
    const count = DURATION_OPTIONS.find((option) => option.value === request.duration)?.mockLines || 3;
    script = Array.from({ length: count }, (_, index) => autoStudioText(`autoStudio.mockScript${index + 1}`)).join("\n\n");
    showAutoStudioInlineNotice(uiText("Could not reach the script service. Showing an offline draft.", "ဇာတ်ညွှန်းဝန်ဆောင်မှုသို့ မချိတ်ဆက်နိုင်ပါ။ အော့ဖ်လိုင်း မူကြမ်းကို ပြသထားပါသည်။"));
  } finally { button.disabled = false; button.innerHTML = original; applyAutoStudioTranslations(); }
  if (!script) return;
  if (autoStudioSelectedIdea !== request.title || request.category !== getAutoStudioEffectiveCategory() || request.duration !== getAutoStudioDuration() || request.script_style !== getAutoStudioScriptStyle()) return;
  output.value = script; document.getElementById("auto-category-script-preview")?.classList.remove("is-hidden"); setAutoStudioResolvedStyle(request.script_style === "auto" ? resolved : "", "script"); updateAutoStudioGenerateState();
};

// Persistent premium theme and language controls shared by sidebar and mobile header.
function syncStudioThemeControls(dark) {
  document.querySelectorAll(".theme-icon-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", String(dark));
    const label = getUiLanguage() === "en"
      ? (dark ? "Switch to light theme" : "Switch to dark theme")
      : (dark ? "အလင်းရောင် အပြင်အဆင်သို့ ပြောင်းရန်" : "အမှောင် အပြင်အဆင်သို့ ပြောင်းရန်");
    button.setAttribute("aria-label", label);
  });
}
function initializePremiumControls() {
  let savedTheme = "";
  try {
    savedTheme = localStorage.getItem("redcat.theme") || localStorage.getItem("redcat-theme") || "";
    if (!savedTheme) {
      savedTheme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      localStorage.setItem("redcat.theme", savedTheme);
    } else if (!localStorage.getItem("redcat.theme")) localStorage.setItem("redcat.theme", savedTheme);
  } catch (_) { savedTheme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  document.body.classList.toggle("dark-mode", savedTheme === "dark");
  syncStudioThemeControls(savedTheme === "dark");
  changeLanguage(getUiLanguage());
  document.addEventListener("click", (event) => {
    const themeButton = event.target.closest(".theme-icon-toggle");
    if (themeButton) {
      const dark = !document.body.classList.contains("dark-mode");
      document.body.classList.toggle("dark-mode", dark);
      try { localStorage.setItem("redcat.theme", dark ? "dark" : "light"); } catch (_) {}
      syncStudioThemeControls(dark);
    }
    const languageButton = event.target.closest("[data-language]");
    if (languageButton) changeLanguage(languageButton.dataset.language);
  });
  const login = document.getElementById("btn-login");
  const create = document.getElementById("btn-create-account");
  login?.addEventListener("click", () => { if (create) create.hidden = true; });
  document.querySelector("#profile .btn-login")?.addEventListener("click", () => { if (create) create.hidden = false; });
}
document.addEventListener("DOMContentLoaded", initializePremiumControls);

// ================== Buy Credits / Payment flow ==================
const PAYMENT_API_URL = "https://redcatpro-backend.onrender.com/submit-payment-receipt";
const PAYMENT_QR_ASSETS = {
  kpay: "assets/payments/kpay-qr.png",
  wavepay: "assets/payments/wavepay-qr.png",
};
const paymentState = { plan: null, method: "kpay", receipt: null };

function paymentText(en, mm) { return getUiLanguage() === "en" ? en : mm; }

function activatePaymentPage() {
  document.querySelectorAll(".page-section").forEach((page) => page.classList.remove("active"));
  document.getElementById("payment")?.classList.add("active");
  document.querySelectorAll(".nav-menu li").forEach((item) => item.classList.toggle("active", item.dataset.target === "buy-credits"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openPaymentForPlan(card) {
  if (!card) return;
  paymentState.plan = {
    id: card.dataset.planId,
    nameEn: card.dataset.planNameEn,
    nameMm: card.dataset.planNameMm,
    credits: card.dataset.planCredits,
    amount: card.dataset.planAmount,
  };
  const name = document.getElementById("payment-plan-name");
  const credits = document.getElementById("payment-plan-credits");
  const amount = document.getElementById("payment-plan-amount");
  if (name) name.textContent = paymentText(paymentState.plan.nameEn, paymentState.plan.nameMm);
  if (credits) credits.textContent = paymentState.plan.credits;
  if (amount) amount.textContent = Number(paymentState.plan.amount).toLocaleString("en-US");
  clearPaymentReceipt();
  setPaymentMethod(paymentState.method);
  setPaymentStatus("");
  activatePaymentPage();
}

function setPaymentStatus(message, type = "") {
  const status = document.getElementById("payment-status");
  if (status) { status.textContent = message; status.className = `payment-status${type ? ` ${type}` : ""}`; }
}

function setPaymentMethod(method) {
  paymentState.method = method === "wavepay" ? "wavepay" : "kpay";
  document.querySelectorAll(".payment-method-option").forEach((button) => {
    const selected = button.dataset.paymentMethod === paymentState.method;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-checked", String(selected));
  });
  const image = document.getElementById("payment-qr-image");
  const placeholder = document.getElementById("payment-qr-placeholder");
  const download = document.getElementById("payment-qr-download");
  if (!image || !placeholder || !download) return;
  image.hidden = true;
  placeholder.hidden = false;
  image.alt = paymentState.method === "kpay" ? "KPay QR" : "WavePay QR";
  image.src = PAYMENT_QR_ASSETS[paymentState.method];
  image.onload = () => { image.hidden = false; placeholder.hidden = true; download.href = image.src; download.classList.remove("is-disabled"); };
  image.onerror = () => { image.hidden = true; placeholder.hidden = false; download.removeAttribute("href"); download.classList.add("is-disabled"); };
}

function clearPaymentReceipt() {
  paymentState.receipt = null;
  const input = document.getElementById("payment-receipt-input");
  const preview = document.getElementById("payment-receipt-preview");
  const submit = document.getElementById("payment-submit-receipt");
  if (input) input.value = "";
  if (preview) preview.hidden = true;
  if (submit) submit.disabled = true;
}

function formatReceiptSize(bytes) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function setPaymentReceipt(file) {
  if (!file) return;
  const allowed = ["image/png", "image/jpeg", "image/webp"];
  if (!allowed.includes(file.type)) { setPaymentStatus(paymentText("Please choose a PNG, JPG, or WebP image.", "PNG၊ JPG သို့မဟုတ် WebP ပုံကို ရွေးချယ်ပါ။"), "error"); return; }
  if (file.size > 10 * 1024 * 1024) { setPaymentStatus(paymentText("Receipt must be 10 MB or smaller.", "ပြေစာအရွယ်အစားသည် 10 MB ထက် မကျော်ရပါ။"), "error"); return; }
  paymentState.receipt = file;
  const preview = document.getElementById("payment-receipt-preview");
  const thumbnail = document.getElementById("payment-receipt-thumbnail");
  const name = document.getElementById("payment-receipt-name");
  const size = document.getElementById("payment-receipt-size");
  const submit = document.getElementById("payment-submit-receipt");
  if (thumbnail) thumbnail.src = URL.createObjectURL(file);
  if (name) name.textContent = file.name;
  if (size) size.textContent = formatReceiptSize(file.size);
  if (preview) preview.hidden = false;
  if (submit) submit.disabled = false;
  setPaymentStatus("");
}

async function submitPaymentReceipt() {
  if (!paymentState.plan || !paymentState.receipt) return;
  const submit = document.getElementById("payment-submit-receipt");
  const reference = `RC-${Date.now()}`;
  const form = new FormData();
  form.append("plan_id", paymentState.plan.id);
  form.append("amount_mmk", paymentState.plan.amount);
  form.append("method", paymentState.method);
  form.append("reference", reference);
  form.append("receipt", paymentState.receipt);
  if (submit) { submit.disabled = true; submit.classList.add("is-loading"); }
  setPaymentStatus(paymentText("Submitting receipt…", "ပြေစာပို့နေသည်…"));
  try {
    const response = await fetch(PAYMENT_API_URL, { method: "POST", body: form });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) throw new Error(data.detail || "receipt submission failed");
    try { localStorage.setItem("redcat.lastPaymentRef", data.reference || reference); } catch (_) {}
    setPaymentStatus(paymentText(`Receipt submitted — under review. Reference: ${data.reference || reference}`, `ပြေစာ ပို့ပြီးပါပြီ — စစ်ဆေးနေသည်။ ရည်ညွှန်းနံပါတ်: ${data.reference || reference}`), "success");
    clearPaymentReceipt();
  } catch (_) {
    if (submit) submit.disabled = false;
    setPaymentStatus(paymentText("We could not submit your receipt. Please try again.", "ပြေစာပို့၍ မရပါ။ ထပ်မံကြိုးစားပါ။"), "error");
  } finally {
    submit?.classList.remove("is-loading");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".credits-action[data-plan-id]").forEach((button) => {
    button.addEventListener("click", () => openPaymentForPlan(button.closest(".credits-card")));
  });
  document.querySelectorAll(".payment-method-option").forEach((button) => button.addEventListener("click", () => setPaymentMethod(button.dataset.paymentMethod)));
  document.getElementById("payment-back-to-plans")?.addEventListener("click", () => document.querySelector('.nav-menu li[data-target="buy-credits"]')?.click());
  const input = document.getElementById("payment-receipt-input");
  input?.addEventListener("change", () => setPaymentReceipt(input.files?.[0]));
  document.getElementById("payment-receipt-remove")?.addEventListener("click", clearPaymentReceipt);
  document.getElementById("payment-submit-receipt")?.addEventListener("click", submitPaymentReceipt);
  setPaymentMethod("kpay");
});


document.addEventListener("DOMContentLoaded", () => {
  const uploadBox = document.querySelector(".payment-upload-box");
  const input = document.getElementById("payment-receipt-input");
  if (!uploadBox || !input) return;
  ["dragenter", "dragover"].forEach((eventName) => uploadBox.addEventListener(eventName, (event) => { event.preventDefault(); uploadBox.classList.add("is-dragging"); }));
  ["dragleave", "drop"].forEach((eventName) => uploadBox.addEventListener(eventName, (event) => { event.preventDefault(); uploadBox.classList.remove("is-dragging"); }));
  uploadBox.addEventListener("drop", (event) => setPaymentReceipt(event.dataTransfer.files?.[0]));
});


// ====================== Profile dashboard ======================
const PROFILE_STORAGE_KEY = "redcat.profile.v1";
const PROFILE_I18N = {
  en: {
    accountLabel: "ACCOUNT", defaultName: "Red Cat User", defaultEmail: "user@example.com",
    freePlan: "Free Plan", freePlanShort: "Free", paidPlan: "Paid Plan", paidPlanShort: "Paid", planSuffix: "Plan",
    memberSincePrefix: "Member since", editProfile: "Edit Profile", logout: "Log out",
    summaryDefault: "Free Plan · 50/100 credits left this month", summaryLine: "{{plan}} · {{credits}} credits left this month",
    overview: "Overview", videosGenerated: "Videos Generated", totalSuffix: "total", today: "Today", thisWeek: "This Week", creditBalance: "Credit Balance",
    initialTotal: "0", initialDaily: "0 / 3", initialWeekly: "0 / Unlimited", initialCredits: "50 / 100",
    planAndUsage: "Plan & Usage", currentPlan: "Current plan", renewalDate: "Renewal date", noRenewal: "Not set",
    initialCreditLabel: "50 / 100 Credits", initialPercent: "50%", creditNote: "Credit balance is a local sample until billing is connected.", creditsUnit: "Credits", unlimited: "Unlimited",
    accountDetails: "Account Details", email: "Email", verified: "Verified", language: "Language", languageMY: "MY", languageEN: "EN",
    memberSince: "Member since", notAvailable: "Not available", password: "Password", changePassword: "Change",
    localDetailsNote: "Profile edits are saved only in this browser. Login, password, and account sync are not connected.",
    recentActivity: "Recent Activity", viewHistory: "View History", noActivityTitle: "Your recent videos will appear here",
    noActivityBody: "Video history is not connected to this local profile yet.", createFirstVideo: "Create your first video",
    quickLinks: "Quick Links", apiKeys: "API Keys", apiKeysDescription: "Manage optional AI providers", history: "History", historyDescription: "Browse recent exports",
    buyCredits: "Buy Credits", buyCreditsDescription: "View available packages", upgradePro: "Upgrade to Pro", support: "Support", supportDescription: "Get help with your account",
    dangerZone: "Danger Zone", dangerWarning: "Account deletion is not connected. Contact Support to request account removal.", deleteAccount: "Delete Account",
    editDialogTitle: "Edit Profile", editDialogDescription: "These details are saved in this browser only and are not sent to an account service.",
    name: "Name", namePlaceholder: "Enter your name", emailPlaceholder: "Enter your email address", cancel: "Cancel", saveLocally: "Save in Browser",
    closeDialog: "Close dialog", deleteDialogTitle: "Delete account", deleteDialogDescription: "This app does not have an account-deletion service. Continuing will open Support; no account data will be deleted here.",
    goToSupport: "Go to Support", passwordUnavailable: "Password changes are not connected yet. Login and account management are unavailable in this local preview.",
    savedLocally: "Profile details were saved in this browser.", saveFailed: "Could not save profile details. Check browser storage and try again.",
  },
  my: {
    accountLabel: "အကောင့်အချက်အလက်", defaultName: "Red Cat အသုံးပြုသူ", defaultEmail: "user@example.com",
    freePlan: "အခမဲ့အစီအစဉ်", freePlanShort: "အခမဲ့", paidPlan: "အခပေးအစီအစဉ်", paidPlanShort: "အခပေး", planSuffix: "အစီအစဉ်",
    memberSincePrefix: "အဖွဲ့ဝင်ဖြစ်သည့်နေ့", editProfile: "ပရိုဖိုင်ပြင်ရန်", logout: "ထွက်ရန်",
    summaryDefault: "အခမဲ့အစီအစဉ် · ဤလတွင် ခရက်ဒစ် 50/100 ကျန်ရှိသည်", summaryLine: "{{plan}} · ဤလတွင် ခရက်ဒစ် {{credits}} ကျန်ရှိသည်",
    overview: "ခြုံငုံကြည့်ရှုရန်", videosGenerated: "ဖန်တီးထားသော ဗီဒီယိုများ", totalSuffix: "စုစုပေါင်း", today: "ယနေ့", thisWeek: "ယခုအပတ်", creditBalance: "ခရက်ဒစ်လက်ကျန်",
    initialTotal: "0", initialDaily: "0 / 3", initialWeekly: "0 / အကန့်အသတ်မရှိ", initialCredits: "50 / 100",
    planAndUsage: "အစီအစဉ်နှင့် အသုံးပြုမှု", currentPlan: "လက်ရှိအစီအစဉ်", renewalDate: "သက်တမ်းတိုးမည့်နေ့", noRenewal: "မသတ်မှတ်ရသေး",
    initialCreditLabel: "ခရက်ဒစ် 50 / 100", initialPercent: "50%", creditNote: "ငွေပေးချေမှု မချိတ်ဆက်ရသေးသဖြင့် ခရက်ဒစ်လက်ကျန်သည် နမူနာတန်ဖိုးဖြစ်ပါသည်။", creditsUnit: "ခရက်ဒစ်", unlimited: "အကန့်အသတ်မရှိ",
    accountDetails: "အကောင့်အသေးစိတ်", email: "အီးမေးလ်", verified: "အတည်ပြုပြီး", language: "ဘာသာစကား", languageMY: "MY", languageEN: "EN",
    memberSince: "အဖွဲ့ဝင်ဖြစ်သည့်နေ့", notAvailable: "မရရှိနိုင်ပါ", password: "စကားဝှက်", changePassword: "ပြောင်းရန်",
    localDetailsNote: "ပရိုဖိုင်ပြင်ဆင်ချက်များကို ဤ browser ထဲတွင်သာ သိမ်းပါသည်။ Login၊ စကားဝှက်နှင့် အကောင့်ချိတ်ဆက်မှု မရရှိသေးပါ။",
    recentActivity: "လတ်တလောလုပ်ဆောင်ချက်များ", viewHistory: "မှတ်တမ်းကြည့်ရန်", noActivityTitle: "သင့်ဗီဒီယိုအသစ်များကို ဤနေရာတွင် ပြသပါမည်",
    noActivityBody: "ဗီဒီယိုမှတ်တမ်းကို ဤ local profile နှင့် မချိတ်ဆက်ရသေးပါ။", createFirstVideo: "ပထမဆုံးဗီဒီယို ဖန်တီးရန်",
    quickLinks: "အမြန်လင့်ခ်များ", apiKeys: "API Key များ", apiKeysDescription: "ရွေးချယ်နိုင်သော AI provider များကို စီမံရန်", history: "မှတ်တမ်း", historyDescription: "မကြာသေးမီက ထုတ်ယူမှုများကို ကြည့်ရန်",
    buyCredits: "ခရက်ဒစ်ဝယ်ရန်", buyCreditsDescription: "ရရှိနိုင်သော ပက်ကေ့ချ်များကို ကြည့်ရန်", upgradePro: "Pro သို့ အဆင့်မြှင့်ရန်", support: "အကူအညီ", supportDescription: "အကောင့်အတွက် အကူအညီရယူရန်",
    dangerZone: "အရေးကြီးသော လုပ်ဆောင်ချက်များ", dangerWarning: "အကောင့်ဖျက်ခြင်းကို မချိတ်ဆက်ရသေးပါ။ ဖျက်ရန်တောင်းဆိုမှုအတွက် Support ကို ဆက်သွယ်ပါ။", deleteAccount: "အကောင့်ဖျက်ရန်",
    editDialogTitle: "ပရိုဖိုင်ပြင်ရန်", editDialogDescription: "ဤအချက်အလက်များကို ဤ browser ထဲတွင်သာ သိမ်းပြီး အကောင့်ဝန်ဆောင်မှုသို့ မပို့ပါ။",
    name: "အမည်", namePlaceholder: "အမည်ထည့်ပါ", emailPlaceholder: "အီးမေးလ်လိပ်စာထည့်ပါ", cancel: "မလုပ်တော့ပါ", saveLocally: "ဤ Browser တွင် သိမ်းရန်",
    closeDialog: "ပိတ်ရန်", deleteDialogTitle: "အကောင့်ဖျက်ရန်", deleteDialogDescription: "ဤ app တွင် အကောင့်ဖျက်သည့်ဝန်ဆောင်မှု မရှိသေးပါ။ ဆက်လုပ်ပါက Support သို့သာ သွားမည်ဖြစ်ပြီး၊ ဤနေရာမှ အကောင့်ဒေတာကို မဖျက်ပါ။",
    goToSupport: "Support သို့သွားရန်", passwordUnavailable: "စကားဝှက်ပြောင်းလဲမှုကို မချိတ်ဆက်ရသေးပါ။ ဤ local preview တွင် Login နှင့် အကောင့်စီမံမှု မရရှိသေးပါ။",
    savedLocally: "ပရိုဖိုင်အချက်အလက်ကို ဤ browser ထဲတွင် သိမ်းပြီးပါပြီ။", saveFailed: "ပရိုဖိုင်အချက်အလက်ကို မသိမ်းနိုင်ပါ။ Browser storage ကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။",
  },
};

function profileText(key) {
  const language = getUiLanguage() === "en" ? "en" : "my";
  const normalizedKey = String(key).startsWith("profile.") ? String(key).slice("profile.".length) : String(key);
  return PROFILE_I18N[language][normalizedKey] ?? PROFILE_I18N.en[normalizedKey] ?? normalizedKey;
}

function applyProfileTranslations() {
  const root = document.getElementById("profile");
  if (!root) return;
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = profileText(element.dataset.i18n);
    const attributes = element.dataset.i18nAttr;
    if (attributes) {
      attributes.split(",").map((attribute) => attribute.trim()).filter(Boolean)
        .forEach((attribute) => element.setAttribute(attribute, value));
    } else {
      element.textContent = value;
    }
  });
}

function readLocalProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch (_) { return {}; }
}

function profileNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? Math.floor(number) : fallback;
}

function profileNumberText(value) {
  const locale = getUiLanguage() === "en" ? "en-US" : "my-MM";
  try { return new Intl.NumberFormat(locale).format(value); }
  catch (_) { return String(value); }
}

function profileInitials(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "RC";
  const firstGrapheme = (word) => {
    try { return Array.from(new Intl.Segmenter(getUiLanguage(), { granularity: "grapheme" }).segment(word))[0]?.segment || ""; }
    catch (_) { return Array.from(word)[0] || ""; }
  };
  const initials = words.length > 1
    ? `${firstGrapheme(words[0])}${firstGrapheme(words[words.length - 1])}`
    : Array.from(words[0]).slice(0, 2).join("");
  return initials.toLocaleUpperCase(getUiLanguage() === "en" ? "en-US" : "my-MM");
}

function profileDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const locale = getUiLanguage() === "en" ? "en-US" : "my-MM";
  try { return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" }).format(date); }
  catch (_) { return date.toLocaleDateString(); }
}

function setProfileProgress(bar, fill, value, maximum) {
  if (!bar || !fill) return;
  const safeMaximum = Math.max(0, Number(maximum) || 0);
  const safeValue = Math.max(0, Number(value) || 0);
  const percent = safeMaximum ? Math.max(0, Math.min(100, Math.round((safeValue / safeMaximum) * 100))) : 0;
  fill.style.width = `${percent}%`;
  bar.setAttribute("aria-valuemax", String(safeMaximum));
  bar.setAttribute("aria-valuenow", String(Math.min(safeValue, safeMaximum)));
  return percent;
}

function renderProfileDashboard(summary = null) {
  const root = document.querySelector("#profile .profile-page");
  if (!root) return;
  const planUsage = window.RedCatPlanUsage;
  const current = summary || planUsage?.getUsageSummary?.();
  if (!current) return;
  const session = planUsage?.getSession?.() || {};
  const user = session.user || current.user || {};
  const subscription = session.subscription || {};
  const localProfile = readLocalProfile();
  const name = String(localProfile.name || user.name || profileText("defaultName")).trim();
  const accountEmail = String(localProfile.email || user.email || profileText("defaultEmail")).trim();
  const nameNode = document.getElementById("profile-name");
  const emailNode = document.getElementById("profile-email");
  const accountEmailNode = document.getElementById("profile-account-email");
  const avatarNode = document.getElementById("profile-avatar");
  if (nameNode) nameNode.textContent = name || profileText("defaultName");
  if (emailNode) emailNode.textContent = accountEmail || profileText("defaultEmail");
  if (accountEmailNode) accountEmailNode.textContent = accountEmail || profileText("defaultEmail");
  if (avatarNode) avatarNode.textContent = profileInitials(name);

  const planKey = String(current.planKey || current.plan?.key || "free").toLowerCase();
  const planLabel = planKey === "free" ? profileText("freePlan") : planKey === "paid" ? profileText("paidPlan") : `${current.plan?.name || planKey} ${profileText("planSuffix")}`;
  const currentPlanName = planKey === "free" ? profileText("freePlanShort") : planKey === "paid" ? profileText("paidPlanShort") : String(current.plan?.name || planKey);
  const heroPlan = document.getElementById("profile-plan-name");
  const planNameNode = document.getElementById("profile-current-plan-name");
  if (heroPlan) heroPlan.textContent = planLabel;
  if (planNameNode) planNameNode.textContent = currentPlanName;

  const usage = current.usage || {};
  const dailyLimit = current.plan?.limits?.dailyExports;
  const weeklyLimit = current.plan?.limits?.weeklyExports;
  const dailyNode = document.getElementById("usage-daily-count");
  const weeklyNode = document.getElementById("usage-weekly-count");
  const totalNode = document.getElementById("usage-total-count");
  if (totalNode) totalNode.textContent = profileNumberText(profileNumber(usage.totalCount));
  if (dailyNode) dailyNode.textContent = `${profileNumberText(profileNumber(usage.dailyCount))} / ${dailyLimit == null ? profileText("unlimited") : profileNumberText(profileNumber(dailyLimit))}`;
  if (weeklyNode) weeklyNode.textContent = `${profileNumberText(profileNumber(usage.weeklyCount))} / ${weeklyLimit == null ? profileText("unlimited") : profileNumberText(profileNumber(weeklyLimit))}`;

  const creditData = subscription.credits && typeof subscription.credits === "object" ? subscription.credits : {};
  const balance = profileNumber(creditData.balance ?? subscription.creditBalance ?? user.creditBalance ?? root.dataset.creditBalance, 50);
  const total = profileNumber(creditData.total ?? subscription.creditLimit ?? user.creditLimit ?? root.dataset.creditTotal, 100);
  const creditValue = `${profileNumberText(balance)} / ${profileNumberText(total)}`;
  const statCredits = document.getElementById("profile-credit-stat-value");
  const creditLabel = document.getElementById("profile-credit-label");
  const creditPercent = document.getElementById("profile-credit-percent");
  if (statCredits) statCredits.textContent = creditValue;
  if (creditLabel) creditLabel.textContent = `${creditValue} ${profileText("creditsUnit")}`;
  const percent = setProfileProgress(document.getElementById("profile-credit-progress"), document.getElementById("profile-credit-fill"), balance, total) ?? 0;
  setProfileProgress(document.getElementById("profile-stat-credit-progress"), document.getElementById("profile-stat-credit-fill"), balance, total);
  if (creditPercent) creditPercent.textContent = `${profileNumberText(percent)}%`;

  const summaryNode = document.getElementById("profile-plan-summary");
  if (summaryNode) summaryNode.textContent = profileText("summaryLine").replace("{{plan}}", planLabel).replace("{{credits}}", creditValue);
  const renewal = profileDate(subscription.currentPeriodEndsAt || subscription.current_period_ends_at);
  const renewalNode = document.getElementById("profile-renewal-date");
  if (renewalNode) renewalNode.textContent = renewal || profileText("noRenewal");
  const memberSinceValue = user.memberSince || user.member_since || user.createdAt || user.created_at || "";
  const memberSince = profileDate(memberSinceValue);
  const heroMember = document.getElementById("profile-member-since");
  const heroMemberDate = document.getElementById("profile-member-since-value");
  const detailsMember = document.getElementById("profile-account-member-since");
  if (heroMember) heroMember.hidden = !memberSince;
  if (heroMemberDate && memberSince) { heroMemberDate.textContent = memberSince; heroMemberDate.dateTime = new Date(memberSinceValue).toISOString(); }
  if (detailsMember) {
    detailsMember.textContent = memberSince || profileText("notAvailable");
    if (memberSince) detailsMember.dateTime = new Date(memberSinceValue).toISOString();
    else detailsMember.removeAttribute("datetime");
  }
  const verifiedEmail = String(user.email || "").trim().toLowerCase();
  const isVerified = Boolean(user.emailVerified || user.email_verified) && verifiedEmail !== "" && verifiedEmail === accountEmail.toLowerCase();
  const verifiedPill = document.getElementById("profile-email-verified");
  if (verifiedPill) verifiedPill.hidden = !isVerified;
  const languageNode = document.getElementById("profile-language-value");
  if (languageNode) languageNode.textContent = profileText(getUiLanguage() === "en" ? "languageEN" : "languageMY");
}

function showProfileNotice(key) {
  const notice = document.getElementById("profile-page-notice");
  if (!notice) return;
  notice.textContent = profileText(key);
  notice.hidden = false;
}

function navigateProfileTo(target) {
  const allowedTargets = new Set(["dashboard", "api-keys", "history", "buy-credits", "support"]);
  if (!allowedTargets.has(target)) return;
  document.querySelector(`.nav-menu li[data-target="${target}"]`)?.click();
}

function showProfileDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeProfileDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

function setupProfileDashboard() {
  const editDialog = document.getElementById("profile-edit-dialog");
  const deleteDialog = document.getElementById("profile-delete-dialog");
  const editForm = document.getElementById("profile-edit-form");
  const editName = document.getElementById("profile-edit-name");
  const editEmail = document.getElementById("profile-edit-email");
  const editStatus = document.getElementById("profile-edit-status");
  const openEdit = document.getElementById("profile-edit-open");
  const profileName = document.getElementById("profile-name");
  const profileEmail = document.getElementById("profile-email");

  openEdit?.addEventListener("click", () => {
    const localProfile = readLocalProfile();
    if (editName) editName.value = String(localProfile.name || profileName?.textContent || "").trim();
    if (editEmail) editEmail.value = String(localProfile.email || profileEmail?.textContent || "").trim();
    if (editStatus) editStatus.textContent = "";
    showProfileDialog(editDialog);
    window.setTimeout(() => editName?.focus(), 0);
  });
  document.getElementById("profile-edit-close")?.addEventListener("click", () => closeProfileDialog(editDialog));
  document.getElementById("profile-edit-cancel")?.addEventListener("click", () => closeProfileDialog(editDialog));
  editDialog?.addEventListener("click", (event) => { if (event.target === editDialog) closeProfileDialog(editDialog); });
  editForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!editForm.checkValidity()) { editForm.reportValidity(); return; }
    const localProfile = readLocalProfile();
    localProfile.name = String(editName?.value || "").trim();
    localProfile.email = String(editEmail?.value || "").trim();
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(localProfile));
    } catch (_) {
      if (editStatus) editStatus.textContent = profileText("saveFailed");
      return;
    }
    closeProfileDialog(editDialog);
    renderProfileDashboard();
    showProfileNotice("savedLocally");
  });

  document.querySelectorAll("#profile [data-profile-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.profileTarget;
      if (button.id === "profile-delete-support") closeProfileDialog(deleteDialog);
      navigateProfileTo(target);
    });
  });
  document.getElementById("profile-password-change")?.addEventListener("click", (event) => {
    const note = document.getElementById("profile-password-note");
    if (note) note.hidden = !note.hidden;
    event.currentTarget.setAttribute("aria-expanded", String(note ? !note.hidden : false));
  });
  document.getElementById("profile-delete-open")?.addEventListener("click", () => showProfileDialog(deleteDialog));
  document.getElementById("profile-delete-close")?.addEventListener("click", () => closeProfileDialog(deleteDialog));
  document.getElementById("profile-delete-cancel")?.addEventListener("click", () => closeProfileDialog(deleteDialog));
  deleteDialog?.addEventListener("click", (event) => { if (event.target === deleteDialog) closeProfileDialog(deleteDialog); });
  renderProfileDashboard();
}

document.addEventListener("DOMContentLoaded", setupProfileDashboard);

/* ===== Red Cat Studio cohesion pass ===== */
const RC_CAPTION_RATIO_KEY = "redcat.captionPositions.v2";
const RC_CAPTION_TYPES = ["dash", "auto", "commentary"];
const RC_PRESET_PCT = {"top-left":[.05,.10],"top-center":[.50,.10],"top-right":[.95,.10],"middle-left":[.05,.50],center:[.50,.50],"middle-right":[.95,.50],"bottom-left":[.05,.90],"bottom-center":[.50,.90],"bottom-right":[.95,.90]};
let rcCaptionStore = {}; try { rcCaptionStore = JSON.parse(localStorage.getItem(RC_CAPTION_RATIO_KEY)||"{}")||{}; } catch (_) {}
function rcType(t){return t==="dash"?"dash":t==="commentary"?"commentary":"auto";}
function rcRatio(t){const root=t==="dash"?"dashboard":t==="auto"?"auto-studio":"commentary-studio";return document.querySelector(`#${root} .ratio-group .btn-option.active`)?.dataset.ratio||"16-9";}
function rcSurface(t){const id=t==="dash"?"preview-dashboard":t==="auto"?"preview-autostudio":"preview-commentary",p=document.getElementById(id);if(!p)return null;if(t==="commentary")return p.querySelector("video,.commentary-url-preview")?p:null;if(t==="auto")return p.querySelector(".rc-auto-placeholder,video,img:not(.overlay-element)")?p:null;return p.querySelector("video,img:not(.overlay-element),.preview-text:not(.preview-empty-state)")?p:null;}
function rcPosition(t){const saved=rcCaptionStore?.[t]?.[rcRatio(t)];if(saved&&Number.isFinite(saved.xPct))return saved;const old=readCaptionPosition(t);return{xPct:old.xPct,yPct:old.yPct,preset:"custom"};}
function rcSave(t,p){const r=rcRatio(t);rcCaptionStore[t]=rcCaptionStore[t]||{};rcCaptionStore[t][r]={xPct:Math.max(0,Math.min(1,p.xPct)),yPct:Math.max(0,Math.min(1,p.yPct)),preset:p.preset||"custom"};captionPositions[t]=rcCaptionStore[t][r];try{localStorage.setItem(RC_CAPTION_RATIO_KEY,JSON.stringify(rcCaptionStore));}catch(_){} }
function rcBounds(p){const media=p.querySelector("video,img:not(.overlay-element),.commentary-url-preview,.rc-auto-placeholder"),pr=p.getBoundingClientRect();if(!media)return{left:0,top:0,width:p.clientWidth,height:p.clientHeight};const mr=media.getBoundingClientRect();return{left:Math.max(0,mr.left-pr.left),top:Math.max(0,mr.top-pr.top),width:Math.min(p.clientWidth, mr.width),height:Math.min(p.clientHeight,mr.height)};}
function rcSetCaptionPositionVars(el,x,y){if(!el||!el.id||!el.id.startsWith("caption-wrapper-"))return;el.style.setProperty("--rc-caption-left",`${x}px`);el.style.setProperty("--rc-caption-top",`${y}px`);}
function clampElementToPreview(el){const p=el?.closest(".video-preview");if(!p||getComputedStyle(el).display==="none")return;const b=rcBounds(p),er=el.getBoundingClientRect(),pr=p.getBoundingClientRect(),x=Math.min(Math.max(er.left-pr.left-b.left,0),Math.max(0,b.width-er.width)),y=Math.min(Math.max(er.top-pr.top-b.top,0),Math.max(0,b.height-er.height));el.style.position="absolute";el.style.right="auto";el.style.bottom="auto";el.style.transform="none";el.style.left=`${b.left+x}px`;el.style.top=`${b.top+y}px`;rcSetCaptionPositionVars(el,b.left+x,b.top+y);}
function makeDraggable(el){const p=el?.closest(".video-preview");if(!p)return;el.style.touchAction="none";el.style.cursor="move";let d=null;el.onpointerdown=e=>{if(e.pointerType==="mouse"&&e.button!==0)return;if(el.id.startsWith("caption-wrapper-")&&!rcSurface(el.id.replace("caption-wrapper-","")))return;e.preventDefault();clampElementToPreview(el);const r=el.getBoundingClientRect();d={id:e.pointerId,ox:e.clientX-r.left,oy:e.clientY-r.top};el.classList.add("is-dragging");try{el.setPointerCapture(e.pointerId);}catch(_){} };el.onpointermove=e=>{if(!d||e.pointerId!==d.id)return;e.preventDefault();const pr=p.getBoundingClientRect(),b=rcBounds(p),mx=Math.max(0,b.width-el.offsetWidth),my=Math.max(0,b.height-el.offsetHeight),x=Math.min(Math.max(e.clientX-pr.left-b.left-d.ox,0),mx),y=Math.min(Math.max(e.clientY-pr.top-b.top-d.oy,0),my);el.style.left=`${b.left+x}px`;el.style.top=`${b.top+y}px`;rcSetCaptionPositionVars(el,b.left+x,b.top+y);if(el.id.startsWith("caption-wrapper-")){const t=el.id.replace("caption-wrapper-","");rcSave(t,{xPct:mx?x/mx:.5,yPct:my?y/my:.5,preset:"custom"});rcUpdatePreset(t,"custom");}};const end=e=>{if(!d||e.pointerId!==d.id)return;d=null;el.classList.remove("is-dragging");try{el.releasePointerCapture(e.pointerId);}catch(_){}};el.onpointerup=end;el.onpointercancel=end;}
function rcRestoreCaption(t){const el=document.getElementById(`caption-wrapper-${t}`),p=rcSurface(t);if(!el||!p)return;const q=rcPosition(t);rcSave(t,q);requestAnimationFrame(()=>{const b=rcBounds(p),mx=Math.max(0,b.width-el.offsetWidth),my=Math.max(0,b.height-el.offsetHeight);el.style.display=document.getElementById(`toggle-${t}-caption`)?.checked?"block":"none";el.style.left=`${b.left+q.xPct*mx}px`;el.style.top=`${b.top+q.yPct*my}px`;rcSetCaptionPositionVars(el,b.left+q.xPct*mx,b.top+q.yPct*my);el.style.bottom="auto";el.style.right="auto";el.style.transform="none";clampElementToPreview(el);});}
function rcUpdatePreset(t,p){const root=document.getElementById(`${t==="dash"?"dashboard":t==="auto"?"auto-studio":"commentary-studio"}-caption-settings`);root?.querySelectorAll("[data-caption-preset]").forEach(b=>{const a=b.dataset.captionPreset===p;b.classList.toggle("active",a);b.setAttribute("aria-pressed",String(a));});}
function setCaptionPositionPreset(t,p){const el=document.getElementById(`caption-wrapper-${t}`);if(!el||!rcSurface(t))return;const xy=RC_PRESET_PCT[p];const q=xy?{xPct:xy[0],yPct:xy[1],preset:p}:rcPosition(t);rcSave(t,q);rcUpdatePreset(t,q.preset);rcRestoreCaption(t);}
function toggleCaption(t,on){if(on&&!rcSurface(t)){const i=document.getElementById(`toggle-${t}-caption`);if(i)i.checked=false;return;}document.getElementById(`caption-overlay-${t}`)?.style.setProperty("display",on?"block":"none");document.getElementById(`${t}-caption-settings`)?.style.setProperty("display",on?"block":"none");rcRestoreCaption(t);}
function rcEnsureAutoPlaceholder(){const p=document.getElementById("preview-autostudio");if(p&&!p.querySelector("video,img:not(.overlay-element),.rc-auto-placeholder")){const x=document.createElement("div");x.className="rc-auto-placeholder";x.innerHTML='<i class="fa-solid fa-film" aria-hidden="true"></i><span data-en="Temporary preview stage — not exported" data-mm="ယာယီအစမ်းကြည့်နေရာ — ထုတ်ယူမှုတွင် မပါဝင်ပါ">Temporary preview stage — not exported</span>';p.prepend(x);}}
function rcAvailability(){const ok=!!rcSurface("commentary"),i=document.getElementById("toggle-commentary-caption");if(i){i.disabled=!ok;if(!ok)i.checked=false;i.title=ok?"":uiText("Load a video or link preview first","ဗီဒီယို သို့မဟုတ် လင့်ခ် preview ကို အရင်ဖွင့်ပါ");}if(!ok)document.getElementById("commentary-caption-settings")?.style.setProperty("display","none");}
function rcInjectPresets(t){const s=document.getElementById(`${t}-caption-settings`);if(!s||s.querySelector(".rc-caption-presets"))return;const w=document.createElement("div");w.className="rc-caption-presets";w.innerHTML=`<span class="section-label"><span data-en="Position" data-mm="နေရာ">Position</span></span><div class="rc-caption-preset-grid" role="group" aria-label="Caption position">${["top-left","top-center","top-right","middle-left","center","middle-right","bottom-left","bottom-center","bottom-right","custom"].map(p=>`<button type="button" data-caption-preset="${p}" onclick="setCaptionPositionPreset('${t}','${p}')">${p==="custom"?"Custom / Dragged":p.replace("-"," ").replace(/\b\w/g,c=>c.toUpperCase())}</button>`).join("")}</div>`;s.prepend(w);}
function rcAddRadius(t){const host=t==="auto"?document.querySelector("#auto-studio [data-logo-subsection=photo]"):document.querySelector("#commentary-studio .commentary-studio-logo-card");if(!host||host.querySelector(`[data-rc-logo-radius="${t}"]`))return;const g=document.createElement("div");g.className="logo-setting-group rc-logo-radius-control";g.dataset.rcLogoRadius=t;g.innerHTML=`<label class="section-label" for="${t}-logo-round-corners"><span data-en="Rounded corners" data-mm="ထောင့်ဝိုင်းမှု">Rounded corners</span><output id="${t}-logo-round-corners-value">0px</output></label><div class="slider-group"><input id="${t}-logo-round-corners" type="range" min="0" max="200" value="0" oninput="update${t==="auto"?"AutoStudio":"Commentary"}LogoSetting('roundCorners',this.value)"></div>`;host.append(g);}
function rcRatios(){document.querySelectorAll(".ratio-group").forEach(g=>{g.classList.add("rc-segmented-ratio");g.querySelectorAll(".btn-option").forEach(b=>{b.setAttribute("role","radio");b.onclick=()=>{g.querySelectorAll(".btn-option").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b));});const p=document.getElementById(g.dataset.targetPreview);if(p)p.className=`video-preview ratio-${b.dataset.ratio}`;rcRestoreCaption(g.closest("#commentary-studio")?"commentary":g.closest("#auto-studio")?"auto":"dash");};});});}
function rcAutoVoiceControls(){const panel=document.querySelector('[data-voice-panel="auto"]');if(!panel||panel.querySelector('.rc-auto-voice-tools'))return;const tools=document.createElement('div');tools.className='rc-auto-voice-tools voice-filter-row';const select=document.createElement('select');select.id='voice-language-auto';select.className='input-field';[['my','မြန်မာ'],['en','English'],['th','ไทย']].forEach(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;select.append(o);});select.onchange=()=>selectVoiceLanguage('auto',select.value);const search=document.createElement('input');search.id='voice-search-auto';search.className='input-field';search.type='search';search.placeholder='Search voices';search.oninput=()=>searchVoices('auto',search.value);tools.append(select,search);['all','male','female'].forEach(f=>{const b=document.createElement('button');b.type='button';b.className='voice-filter-button'+(f==='all'?' active':'');b.dataset.voiceFilter=f;b.textContent=f[0].toUpperCase()+f.slice(1);b.onclick=()=>setVoiceFilter('auto',f,b);tools.append(b);});panel.querySelector('.voice-picker')?.prepend(tools);}
function rcInit(){rcAutoVoiceControls();rcEnsureAutoPlaceholder();rcInjectPresets("auto");rcInjectPresets("commentary");rcAddRadius("auto");rcAddRadius("commentary");rcRatios();RC_CAPTION_TYPES.forEach(t=>{const e=document.getElementById(`caption-wrapper-${t}`);if(e){e.style.outline="none";rcRestoreCaption(t);}});rcAvailability();}document.addEventListener("DOMContentLoaded",rcInit);window.addEventListener("resize",()=>RC_CAPTION_TYPES.forEach(rcRestoreCaption));new MutationObserver(()=>rcAvailability()).observe(document.getElementById("preview-commentary")||document.body,{childList:true,subtree:true});
function rcExportScale(type){const ratio=rcRatio(type),preview=document.getElementById(`preview-${type==="dash"?"dashboard":type==="auto"?"autostudio":"commentary"}`),frame=preview?rcBounds(preview):{width:0},outputWidth=({"16-9":1280,"9-16":720,"1-1":720})[ratio]||1280;return frame.width>0?outputWidth/frame.width:1;}
const rcBaseExport=getCaptionExportData;getCaptionExportData=function(prefix){const d=rcBaseExport(prefix),t=prefix==="dash"?"dash":prefix==="commentary"?"commentary":"auto",p=rcPosition(t),ratio=rcRatio(t),scale=rcExportScale(t);const px=v=>Math.max(0,Math.round((Number(v)||0)*scale));d.xPct=p.xPct;d.yPct=p.yPct;d.preset=p.preset;d.position={xPct:p.xPct,yPct:p.yPct,preset:p.preset,ratio};d.x=p.xPct;d.y=p.yPct;d.ratio=ratio;d.position_preset=p.preset;d.color=document.getElementById(`cap-color-wheel-${t}`)?.value||d.color;d.outline_color=document.getElementById(`cap-outline-wheel-${t}`)?.value||captionStates[t]?.outlineColor||"#000000";d.bg_color=document.getElementById(`cap-bg-wheel-${t}`)?.value||captionStates[t]?.bgColor||"#000000";d.bg_opacity=Number(captionStates[t]?.bgOpacity??(Number(document.getElementById(`caption-bg-opacity-${t}`)?.value||70)/100));d.corner_radius=px(Number.parseFloat(captionStates[t]?.bgRadius||"5"));d.font_size=px(d.font_size);d.outline_width=px(d.outline_width);d.box_pad_x=px(d.box_pad_x);d.box_pad_y=px(d.box_pad_y);d.font_family=document.getElementById(`cap-font-${t}`)?.value||"Noto Sans Myanmar, sans-serif";return d;};
const rcAutoLogo=updateAutoStudioLogoSetting;updateAutoStudioLogoSetting=function(c,v){if(c==="roundCorners"){autoPhotoLogo.roundCorners=Number(v);document.getElementById("auto-logo-round-corners-value")?.replaceChildren(`${Number(v)}px`);const e=document.getElementById("overlay-logo-auto");if(e)e.style.borderRadius=`${Number(v)}px`;return;}rcAutoLogo(c,v);};
const rcCommLogo=updateCommentaryLogoSetting;updateCommentaryLogoSetting=function(c,v){if(c==="roundCorners"){commentaryPhotoLogo.roundCorners=Number(v);document.getElementById("commentary-logo-round-corners-value")?.replaceChildren(`${Number(v)}px`);const e=document.getElementById("overlay-logo-commentary");if(e)e.style.borderRadius=`${Number(v)}px`;return;}rcCommLogo(c,v);};
function rcApiToggleSync(){document.querySelectorAll(".api-key-toggle").forEach(b=>{const i=document.getElementById(`${b.dataset.provider}-key-input`);if(!i||b.dataset.rcBound)return;b.dataset.rcBound="1";const sync=()=>{const visible=i.type==="text";b.setAttribute("aria-label",visible?uiText("Hide API key","API key ဖျောက်ရန်"):uiText("Show API key","API key ပြရန်"));b.title=b.getAttribute("aria-label");b.innerHTML=`<i class="fa-solid ${visible?"fa-eye-slash":"fa-eye"}" aria-hidden="true"></i>`;};b.addEventListener("click",()=>requestAnimationFrame(sync));sync();});}document.addEventListener("DOMContentLoaded",()=>{rcApiToggleSync();setTimeout(rcApiToggleSync,0);});

/* Caption regression repair: every wrapper must be a direct child of the preview. */
function rcRepairCaptionStructure() {
  const commentaryPreview = document.getElementById("preview-commentary");
  const commentaryWrapper = document.getElementById("caption-wrapper-commentary");
  if (commentaryPreview && commentaryWrapper && commentaryWrapper.parentElement !== commentaryPreview) {
    commentaryPreview.appendChild(commentaryWrapper);
    commentaryWrapper.classList.add("caption-wrapper");
  }
  RC_CAPTION_TYPES.forEach((type) => {
    const wrapper = document.getElementById(`caption-wrapper-${type}`);
    if (!wrapper) return;
    wrapper.classList.add("caption-wrapper");
    wrapper.style.position = "absolute";
    wrapper.style.transform = "none";
    rcRestoreCaption(type);
  });
  rcAvailability();
}
function setCaptionPositionPreset(type, preset) {
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  const surface = rcSurface(type);
  if (!wrapper || !surface) return;
  const toggle = document.getElementById(`toggle-${type}-caption`);
  if (type !== "commentary" && toggle && !toggle.checked) {
    toggle.checked = true;
    toggleCaption(type, true);
  }
  if (type === "commentary" && toggle && !toggle.checked) return;
  const point = RC_PRESET_PCT[preset];
  const position = point
    ? { xPct: point[0], yPct: point[1], preset }
    : { ...rcPosition(type), preset: "custom" };
  rcSave(type, position);
  rcUpdatePreset(type, position.preset);
  rcRestoreCaption(type);
}
document.addEventListener("DOMContentLoaded", rcRepairCaptionStructure);

/* Keep documented section keys in sync with the ratio-aware caption store. */
function rcSave(type, position) {
  const section = rcType(type);
  const ratio = rcRatio(section);
  const normalized = {
    xPct: Math.max(0, Math.min(1, Number(position.xPct) || 0)),
    yPct: Math.max(0, Math.min(1, Number(position.yPct) || 0)),
    preset: position.preset || "custom",
  };
  rcCaptionStore[section] = rcCaptionStore[section] || {};
  rcCaptionStore[section][ratio] = normalized;
  captionPositions[section] = normalized;
  try {
    localStorage.setItem(RC_CAPTION_RATIO_KEY, JSON.stringify(rcCaptionStore));
    localStorage.setItem(CAPTION_POSITION_KEYS[section], JSON.stringify(normalized));
  } catch (_) {}
}

/* Final caption interaction: delegated preview pointer handling and shared anchor renderer. */
function rcCaptionFrame(preview) {
  return rcBounds(preview);
}
function rcApplyCaptionPosition(type, position) {
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  const preview = document.getElementById(`preview-${type === "dash" ? "dashboard" : type === "auto" ? "autostudio" : "commentary"}`);
  if (!wrapper || !preview) return;
  const frame = rcCaptionFrame(preview);
  const width = Math.max(1, frame.width);
  const height = Math.max(1, frame.height);
  const halfW = wrapper.getBoundingClientRect().width / 2;
  const halfH = wrapper.getBoundingClientRect().height / 2;
  const minX = halfW / width;
  const maxX = 1 - minX;
  const minY = halfH / height;
  const maxY = 1 - minY;
  const rawX = Number(position.xPct);
  const rawY = Number(position.yPct);
  const xPct = Math.max(minX, Math.min(maxX, Number.isFinite(rawX) ? rawX : 0.5));
  const yPct = Math.max(minY, Math.min(maxY, Number.isFinite(rawY) ? rawY : 0.5));
  const next = { xPct, yPct, preset: position.preset || "custom" };
  wrapper.style.position = "absolute";
  wrapper.style.setProperty("--rc-caption-left", `${xPct * 100}%`);
  wrapper.style.setProperty("--rc-caption-top", `${yPct * 100}%`);
  wrapper.style.left = `${xPct * 100}%`;
  wrapper.style.top = `${yPct * 100}%`;
  wrapper.style.right = "auto";
  wrapper.style.bottom = "auto";
  wrapper.style.transform = "translate(-50%, -50%)";
  rcSave(type, next);
  rcUpdatePreset(type, next.preset);
}
function rcRestoreCaption(type) {
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  const preview = document.getElementById(`preview-${type === "dash" ? "dashboard" : type === "auto" ? "autostudio" : "commentary"}`);
  if (!wrapper || !preview || !rcSurface(type)) return;
  const position = rcPosition(type);
  wrapper.style.display = document.getElementById(`toggle-${type}-caption`)?.checked ? "block" : "none";
  requestAnimationFrame(() => rcApplyCaptionPosition(type, position));
}
function rcBindDelegatedCaptionDrag(type) {
  const preview = document.getElementById(`preview-${type === "dash" ? "dashboard" : type === "auto" ? "autostudio" : "commentary"}`);
  if (!preview || preview.dataset.captionDelegated === "true") return;
  preview.dataset.captionDelegated = "true";
  preview.style.position = "relative";
  preview.addEventListener("pointerdown", (event) => {
    const wrapper = event.target.closest(`#caption-wrapper-${type}`);
    if (!wrapper || !rcSurface(type)) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    const frame = rcCaptionFrame(preview);
    const previewRect = preview.getBoundingClientRect();
    const wrapperRect = wrapper.getBoundingClientRect();
    const grabOffsetX = event.clientX - (wrapperRect.left + wrapperRect.width / 2);
    const grabOffsetY = event.clientY - (wrapperRect.top + wrapperRect.height / 2);
    const state = { pointerId: event.pointerId, grabOffsetX, grabOffsetY };
    preview.dataset.captionDragging = "true";
    wrapper.classList.add("is-dragging");
    try { preview.setPointerCapture(event.pointerId); } catch (_) {}
    const move = (moveEvent) => {
      if (moveEvent.pointerId !== state.pointerId) return;
      moveEvent.preventDefault();
      const x = moveEvent.clientX - state.grabOffsetX - previewRect.left - frame.left;
      const y = moveEvent.clientY - state.grabOffsetY - previewRect.top - frame.top;
      const xPct = x / Math.max(1, frame.width);
      const yPct = y / Math.max(1, frame.height);
      rcApplyCaptionPosition(type, { xPct, yPct, preset: "custom" });
    };
    const end = (endEvent) => {
      if (endEvent.pointerId !== state.pointerId) return;
      preview.removeEventListener("pointermove", move);
      preview.removeEventListener("pointerup", end);
      preview.removeEventListener("pointercancel", end);
      wrapper.classList.remove("is-dragging");
      preview.dataset.captionDragging = "false";
      try { preview.releasePointerCapture(endEvent.pointerId); } catch (_) {}
    };
    preview.addEventListener("pointermove", move);
    preview.addEventListener("pointerup", end);
    preview.addEventListener("pointercancel", end);
  });
}
function setCaptionPositionPreset(type, preset) {
  const wrapper = document.getElementById(`caption-wrapper-${type}`);
  if (!wrapper || !rcSurface(type)) return;
  const toggle = document.getElementById(`toggle-${type}-caption`);
  if (type !== "commentary" && toggle && !toggle.checked) {
    toggle.checked = true;
    toggleCaption(type, true);
  }
  if (type === "commentary" && toggle && !toggle.checked) return;
  const point = RC_PRESET_PCT[preset];
  rcApplyCaptionPosition(type, point ? { xPct: point[0], yPct: point[1], preset } : { ...rcPosition(type), preset: "custom" });
}
function rcBindFinalCaptionInteractions() {
  RC_CAPTION_TYPES.forEach((type) => {
    rcBindDelegatedCaptionDrag(type);
    rcRestoreCaption(type);
  });
}
document.addEventListener("DOMContentLoaded", rcBindFinalCaptionInteractions);


// Platform Preview v3: render the selected platform around the real Video Preview element.
const RC_PLATFORM_RATIOS = {
  "16-9": [["youtube","YouTube","fa-brands fa-youtube"],["facebook","Facebook landscape","fa-brands fa-facebook"]],
  "9-16": [["youtube-shorts","YouTube Shorts","fa-brands fa-youtube"],["tiktok","TikTok","fa-brands fa-tiktok"],["facebook-reels","Facebook Reels","fa-brands fa-facebook"]],
  "1-1": [["facebook-square","Facebook square","fa-brands fa-facebook"],["instagram","Instagram","fa-brands fa-instagram"]]
};
const rcPlatformOriginals = new WeakMap();

function rcPlatformRatio(studio, group) {
  return group.querySelector(".btn-option.active[data-ratio]")?.dataset.ratio || "16-9";
}
function rcPlatformText(studio) {
  const get = (ids, fallback) => {
    for (const id of ids) {
      const el = document.getElementById(id);
      const value = el?.value?.trim() || el?.textContent?.trim();
      if (value) return value;
    }
    return fallback;
  };
  if (studio === "auto") return get(["auto-title-preview-text","my-script-title","auto-category-title"], "Your video title");
  if (studio === "commentary") return get(["commentary-video-title","comm-video-title","comm-video-url"], "Your video title");
  return get(["dashboard-video-title","dash-video-title"], "Your video title");
}
function rcPlatformChannel(studio) {
  const ids = studio === "auto" ? ["auto-channel-name"] : studio === "commentary" ? ["commentary-channel-name"] : ["dashboard-channel-name"];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el?.value?.trim()) return el.value.trim();
  }
  return "Red Cat Studio";
}
function rcPlatformCreate(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}
function rcPlatformWrap(section) {
  const studio = section.dataset.platformPreviewSection;
  const previewId = studio === "dashboard" ? "preview-dashboard" : studio === "auto" ? "preview-autostudio" : "preview-commentary";
  const preview = document.getElementById(previewId);
  if (!preview || rcPlatformOriginals.has(preview)) return;
  const parent = preview.parentNode;
  if (!parent) return;
  const shell = rcPlatformCreate("section", "platform-watch-shell");
  shell.dataset.platform = section.dataset.selectedPlatform || "youtube";
  shell.setAttribute("aria-label", "Platform preview");
  const player = rcPlatformCreate("div", "platform-watch-player");
  parent.insertBefore(shell, preview);
  shell.appendChild(player);
  player.appendChild(preview);
  rcPlatformOriginals.set(preview, { parent, next: shell.nextSibling, shell, player });
  if (section.dataset.selectedPlatform === "youtube") {
    const controls = rcPlatformCreate("div", "platform-watch-controls");
    controls.innerHTML = '<button type="button" aria-label="Play preview"><i class="fa-solid fa-play"></i></button><span class="platform-watch-progress"><i></i></span><small>0:00 / 0:00</small><button type="button" aria-label="Volume"><i class="fa-solid fa-volume-high"></i></button><button type="button" aria-label="Settings"><i class="fa-solid fa-gear"></i></button><button type="button" aria-label="Fullscreen"><i class="fa-solid fa-expand"></i></button>';
    player.appendChild(controls);
  }
  rcPlatformRenderDetails(section, shell);
}
function rcPlatformRenderDetails(section, shell) {
  const platform = section.dataset.selectedPlatform || "youtube";
  shell.dataset.platform = platform;
  const player = shell.querySelector(".platform-watch-player");
  if (!player) return;
  shell.querySelector(".platform-watch-details")?.remove();
  shell.querySelector(".platform-watch-controls")?.remove();
  player.querySelector(".platform-watch-overlay")?.remove();
  const preview = player.querySelector(".video-preview");
  if (!preview) return;

  if (platform === "youtube" || platform === "facebook") {
    const controls = rcPlatformCreate("div", "platform-watch-controls");
    controls.innerHTML = '<button type="button" aria-label="Play preview"><i class="fa-solid fa-play"></i></button><span class="platform-watch-progress"><i></i></span><small>0:00 / 0:00</small><button type="button" aria-label="Volume"><i class="fa-solid fa-volume-high"></i></button><button type="button" aria-label="Settings"><i class="fa-solid fa-gear"></i></button><button type="button" aria-label="Fullscreen"><i class="fa-solid fa-expand"></i></button>';
    player.appendChild(controls);
    return;
  }

  if (platform === "youtube-shorts" || platform === "tiktok" || platform === "facebook-reels") {
    const overlay = rcPlatformCreate("div", "platform-watch-overlay");
    overlay.setAttribute("aria-label", "Short-form video controls");
    const top = rcPlatformCreate("div", "platform-watch-overlay-top");
    top.innerHTML = '<span data-en="Following" data-mm="လိုက်ကြည့်ရန်">Following</span><strong data-en="For You" data-mm="သင့်အတွက်">For You</strong><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>';
    const actions = rcPlatformCreate("div", "platform-watch-overlay-actions");
    const actionSets = {
      tiktok: [
        ["fa-solid fa-heart","48.4K","Like"],["fa-solid fa-comment-dots","1,244","Comment"],
        ["fa-solid fa-bookmark","24.5K","Save"],["fa-solid fa-share","10.4K","Share"]
      ],
      "youtube-shorts": [
        ["fa-solid fa-thumbs-up","12K","Like"],["fa-solid fa-comment","824","Comment"],
        ["fa-solid fa-share","Share","Share"]
      ],
      "facebook-reels": [
        ["fa-solid fa-thumbs-up","8.2K","Like"],["fa-solid fa-comment-dots","642","Comment"],
        ["fa-solid fa-share","1.1K","Share"]
      ]
    };
    if (platform === "tiktok") {
      const profile = rcPlatformCreate("div","platform-watch-profile");
      profile.innerHTML = '<span class="platform-watch-profile-avatar">RC</span><b aria-hidden="true">+</b>';
      actions.appendChild(profile);
    }
    actionSets[platform].forEach(([icon,count,label]) => {
      const item = rcPlatformCreate("div","platform-watch-overlay-action");
      item.innerHTML = '<i class="'+icon+'" aria-hidden="true"></i><small></small>';
      item.querySelector("small").textContent = count;
      item.setAttribute("aria-label",label+" "+count);
      actions.appendChild(item);
    });
    const caption = rcPlatformCreate("div","platform-watch-overlay-caption");
    const username = rcPlatformCreate("strong","", "@"+rcPlatformChannel(section.dataset.platformPreviewSection).replace(/\\s+/g,"").toLowerCase());
    const text = rcPlatformCreate("span","",rcPlatformText(section.dataset.platformPreviewSection)+"  #fyp #creator");
    const sound = rcPlatformCreate("small","platform-watch-sound");
    sound.innerHTML = '<i class="fa-solid fa-music" aria-hidden="true"></i> ';
    sound.append(document.createTextNode("Original sound · Red Cat Studio"));
    caption.append(username,text,sound);
    overlay.append(top,actions,caption);
    player.appendChild(overlay);
  }
}
function rcPlatformUnwrap(section) {
  const studio = section.dataset.platformPreviewSection;
  const previewId = studio === "dashboard" ? "preview-dashboard" : studio === "auto" ? "preview-autostudio" : "preview-commentary";
  const preview = document.getElementById(previewId);
  const saved = preview && rcPlatformOriginals.get(preview);
  if (!saved) return;
  if (saved.shell.parentNode) saved.shell.parentNode.insertBefore(preview, saved.shell);
  else saved.parent.insertBefore(preview, saved.next);
  saved.shell.remove();
  rcPlatformOriginals.delete(preview);
}
function renderPlatformPreviewSection(section) {
  const studio = section.dataset.platformPreviewSection;
  const previewId = studio === "dashboard" ? "preview-dashboard" : studio === "auto" ? "preview-autostudio" : "preview-commentary";
  const preview = document.getElementById(previewId);
  if (!preview) return;
  if (section.dataset.enabled !== "true") { rcPlatformUnwrap(section); return; }
  if (!rcPlatformOriginals.has(preview)) rcPlatformWrap(section);
  const saved = rcPlatformOriginals.get(preview);
  if (saved) rcPlatformRenderDetails(section, saved.shell);
}
function syncPlatformPreviewMedia() {
  document.querySelectorAll("[data-platform-preview-section]").forEach(section => {
    if (section.dataset.enabled === "true") renderPlatformPreviewSection(section);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const studios = [
    { key:"dashboard", pane:"#dash-video", ratio:"#dashboard .video-ratio-group", preview:"#preview-dashboard", section:"#dashboard" },
    { key:"auto", pane:"#auto-video", ratio:"#auto-studio .video-ratio-group", preview:"#preview-autostudio", section:"#auto-studio" },
    { key:"commentary", pane:"#comm-video-tab", ratio:"#commentary-studio .video-ratio-group", preview:"#preview-commentary", section:"#commentary-studio" }
  ];
  const storageKey = (studio, name) => "redcat.platformPreview." + studio + "." + name;
  studios.forEach(studio => {
    const pane = document.querySelector(studio.pane);
    const ratioGroup = document.querySelector(studio.ratio);
    const preview = document.querySelector(studio.preview);
    if (!pane || !ratioGroup || !preview) return;
    if (studio.key === "dashboard") {
      pane.querySelector(".platform-preview-label")?.remove();
      pane.querySelector(".platform-selector")?.remove();
      pane.querySelector("#platform-preview")?.remove();
    }
    const section = document.createElement("section");
    section.className = "platform-preview-settings";
    section.dataset.platformPreviewSection = studio.key;
    section.innerHTML = '<div class="platform-preview-toolbar"><strong data-en="Platform Preview" data-mm="ပလက်ဖောင်း အစမ်းကြည့်ရှုမှု">Platform Preview</strong><label class="platform-preview-switch"><input type="checkbox" class="platform-preview-enabled" aria-label="Enable Platform Preview"><span class="platform-preview-switch-track"></span><span class="platform-preview-switch-label">OFF</span></label></div><div class="platform-preview-platforms" role="group" aria-label="Choose a platform"></div>';
    pane.appendChild(section);
    const toggle = section.querySelector(".platform-preview-enabled");
    const label = section.querySelector(".platform-preview-switch-label");
    const buttons = section.querySelector(".platform-preview-platforms");
    let ratio = rcPlatformRatio(studio.key, ratioGroup);
    let selected = "";
    let enabled = false;
    try {
      const savedRatio = localStorage.getItem(storageKey(studio.key,"ratio"));
      if (savedRatio && RC_PLATFORM_RATIOS[savedRatio]) {
        ratio = savedRatio;
        ratioGroup.querySelectorAll(".btn-option[data-ratio]").forEach(button => {
          const active = button.dataset.ratio === ratio;
          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
        });
        preview.classList.remove("ratio-16-9","ratio-9-16","ratio-1-1");
        preview.classList.add("ratio-" + ratio);
      }
      enabled = localStorage.getItem(storageKey(studio.key,"enabled")) === "true";
      selected = localStorage.getItem(storageKey(studio.key,"platform")) || "";
    } catch (_) {}
    const persist = () => {
      try {
        localStorage.setItem(storageKey(studio.key,"enabled"), String(enabled));
        localStorage.setItem(storageKey(studio.key,"ratio"), ratio);
        localStorage.setItem(storageKey(studio.key,"platform"), selected);
      } catch (_) {}
    };
    const update = () => {
      const allowed = RC_PLATFORM_RATIOS[ratio] || RC_PLATFORM_RATIOS["16-9"];
      if (!allowed.some(item => item[0] === selected)) selected = allowed[0][0];
      buttons.replaceChildren();
      allowed.forEach(([value,name,icon]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "platform-option" + (selected === value ? " active" : "");
        button.dataset.platform = value;
        button.setAttribute("aria-pressed", String(selected === value));
        const brand = document.createElement("i");
        brand.className = icon;
        brand.setAttribute("aria-hidden","true");
        const labelText = document.createElement("span");
        const translations = {
          youtube: ["YouTube", "YouTube"],
          facebook: ["Facebook landscape", "Facebook (အလျားလိုက်)"],
          "youtube-shorts": ["YouTube Shorts", "YouTube Shorts"],
          tiktok: ["TikTok", "TikTok"],
          "facebook-reels": ["Facebook Reels", "Facebook Reels"],
          "facebook-square": ["Facebook square", "Facebook (စတုရန်း)"],
          instagram: ["Instagram", "Instagram"]
        };
        labelText.dataset.en = translations[value][0];
        labelText.dataset.mm = translations[value][1];
        labelText.textContent = " " + name;
        button.append(brand, labelText);
        button.addEventListener("click", () => { selected = value; persist(); update(); });
        buttons.appendChild(button);
      });
      section.classList.toggle("is-enabled", enabled);
      section.dataset.enabled = String(enabled);
      section.dataset.selectedPlatform = selected;
      toggle.checked = enabled;
      label.textContent = enabled ? "ON" : "OFF";
      buttons.hidden = !enabled;
      renderPlatformPreviewSection(section);
      persist();
    };
    toggle.addEventListener("change", () => { enabled = toggle.checked; update(); });
    ratioGroup.addEventListener("click", event => {
      const button = event.target.closest(".btn-option[data-ratio]");
      if (!button) return;
      ratio = button.dataset.ratio || "16-9";
      update();
      const captionStudio = studio.key === "dashboard" ? "dash" : studio.key;
      requestAnimationFrame(() => {
        if (typeof rcRestoreCaption === "function") rcRestoreCaption(captionStudio);
      });
    });
    const observer = new MutationObserver(() => {
      if (enabled) renderPlatformPreviewSection(section);
    });
    observer.observe(preview, { childList:true, subtree:true, attributes:true, attributeFilter:["src","poster"] });
    document.querySelector(studio.section)?.addEventListener("input", event => {
      if (enabled && event.target.matches("input,textarea,select")) renderPlatformPreviewSection(section);
    });
    update();
  });
  window.addEventListener("resize", () => {
    ["dashboard","auto","commentary"].forEach(type => {
      const el = document.getElementById(type === "dashboard" ? "preview-dashboard" : type === "auto" ? "preview-autostudio" : "preview-commentary");
      if (el && rcPlatformOriginals.has(el) && typeof rcRestoreCaption === "function") rcRestoreCaption(type === "dashboard" ? "dash" : type);
    });
  });
});
