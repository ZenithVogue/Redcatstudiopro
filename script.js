document.addEventListener("DOMContentLoaded", function () {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle.checked) document.body.classList.add("dark-mode");
  themeToggle.addEventListener("change", () => {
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
  if (!themeToggle.checked) document.body.classList.add("dark-mode");
  themeToggle.addEventListener("change", () => {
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
      video.autoplay = true;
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

    const oldMedia = previewBox.querySelector("img, video");
    if (oldMedia) oldMedia.remove();

    if (fileType.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "contain";
      previewBox.appendChild(img);
    } else if (fileType.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = URL.createObjectURL(file);
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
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
  const media = previewBox.querySelector("img, video");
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
    audioTag.play().catch((e) => console.log("Play blocked:", e));
  }
}

// 4. Captions အမှန်ခြစ်လိုက်ရင် Preview မှာ စာသားပေါ်လာမယ်
function toggleCaption(type, isChecked) {
  const overlayId =
    type === "dash" ? "caption-overlay-dash" : "caption-overlay-auto";
  const settingsId =
    type === "dash" ? "dash-caption-settings" : "auto-caption-settings";

  const overlay = document.getElementById(overlayId);
  const settings = document.getElementById(settingsId);

  if (isChecked) {
    overlay.style.display = "block"; // Preview မှာ ပြမယ်
    settings.style.display = "block"; // Settings တွေ ပြမယ်
    makeDraggable(overlay); // ရွှေ့လို့ရအောင် လုပ်မယ်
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
  if (!themeToggle.checked) document.body.classList.add("dark-mode");
  themeToggle.addEventListener("change", () => {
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
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        // ရှိပြီးသား ratio class တွေ ဖျက်မယ်
        previewBox.classList.remove("ratio-16-9", "ratio-9-16", "ratio-1-1");

        // အသစ် ထည့်မယ်
        const newRatio = btn.getAttribute("data-ratio");
        previewBox.classList.add(`ratio-${newRatio}`);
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
    const file = input.files[0];
    const fileType = file.type;
    const textSpan = previewBox.querySelector(".preview-text");
    if (textSpan) textSpan.style.display = "none";

    const oldMedia = previewBox.querySelector("img, video");
    if (oldMedia) oldMedia.remove();

    if (fileType.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      previewBox.appendChild(img);
    } else if (fileType.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = URL.createObjectURL(file);
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      previewBox.appendChild(video);
    }
    if (deleteBtn) deleteBtn.style.display = "flex";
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

  const media = previewBox.querySelector("img, video");
  if (media) media.remove();

  const textSpan = previewBox.querySelector(".preview-text");
  if (textSpan) textSpan.style.display = "block";

  input.value = "";
  deleteBtn.style.display = "none";
}

function loadAudio(input, playerBoxId, audioId) {
  const playerBox = document.getElementById(playerBoxId);
  const audioTag = document.getElementById(audioId);

  if (input.files && input.files[0]) {
    const file = input.files[0];
    audioTag.src = URL.createObjectURL(file);
    playerBox.style.display = "block";
    audioTag.play().catch((e) => console.log("Play blocked:", e));
  }
}

function removeAudio(playerBoxId, inputId) {
  const playerBox = document.getElementById(playerBoxId);
  const audioTag = playerBox.querySelector("audio");
  const input = document.getElementById(inputId);

  audioTag.pause();
  audioTag.src = "";
  playerBox.style.display = "none";
  input.value = "";
}

// ================== Captions Logic ==================

function toggleCaption(type, isChecked) {
  const wrapperId =
    type === "dash" ? "caption-wrapper-dash" : "caption-wrapper-auto";
  const settingsId =
    type === "dash" ? "dash-caption-settings" : "auto-caption-settings";

  const wrapper = document.getElementById(wrapperId);
  const settings = document.getElementById(settingsId);

  if (isChecked) {
    wrapper.style.display = "block";
    settings.style.display = "block";
    makeDraggable(wrapper); // Caption Wrapper ကိုပဲ ရွှေ့မယ်
  } else {
    wrapper.style.display = "none";
    settings.style.display = "none";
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
  const textId = type === "dash" ? "caption-text-dash" : "caption-text-auto";
  const wrapperId =
    type === "dash" ? "caption-wrapper-dash" : "caption-wrapper-auto";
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
  },
  auto: {
    bgColor: "#000000",
    bgRadius: "5px",
    outlineColor: "#000000",
    outlineWidth: "2px",
  },
};

function updateCaptionStyle(type, property, value, element) {
  const textId = type === "dash" ? "caption-text-dash" : "caption-text-auto";
  const wrapperId =
    type === "dash" ? "caption-wrapper-dash" : "caption-wrapper-auto";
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
    captionStates[type].outlineColor = value;
    applyOutline(type);
  } else if (property === "outlineWidth") {
    captionStates[type].outlineWidth = value;
    document.getElementById(`cap-outline-val-${type}`).innerText = value;
    applyOutline(type);
  } else if (property === "bgColor") {
    captionStates[type].bgColor = value;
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

// Outline ကို အလုပ်လုပ်စေမယ့် function
function applyOutline(type) {
  const textEl = document.getElementById(`caption-text-${type}`);
  const color = captionStates[type].outlineColor;
  const width = parseInt(captionStates[type].outlineWidth);

  if (width > 0) {
    textEl.style.textShadow = `-${width}px -${width}px 0 ${color}, ${width}px -${width}px 0 ${color}, -${width}px ${width}px 0 ${color}, ${width}px ${width}px 0 ${color}`;
  } else {
    textEl.style.textShadow = "none";
  }
}

// Background Box အလုပ်လုပ်ပုံ
function toggleBgBox(type, isChecked) {
  const wrapperEl = document.getElementById(`caption-wrapper-${type}`);
  const settingsEl = document.getElementById(`${type}-bg-settings`);

  if (isChecked) {
    settingsEl.style.display = "block";
    wrapperEl.style.background = captionStates[type].bgColor;
    wrapperEl.style.borderRadius = captionStates[type].bgRadius;
    // စာသားကို နည်းနည်းပိန်စေမယ် (Default)
    document.getElementById(`caption-text-${type}`).style.fontWeight = "500";
  } else {
    settingsEl.style.display = "none";
    wrapperEl.style.background = "transparent";
    wrapperEl.style.borderRadius = "0px";
    document.getElementById(`caption-text-${type}`).style.fontWeight = "bold"; // ပုံမှန်ပြန်ထားမယ်
  }
}

function applyBgStyle(type) {
  const wrapperEl = document.getElementById(`caption-wrapper-${type}`);
  wrapperEl.style.background = captionStates[type].bgColor;
  wrapperEl.style.borderRadius = captionStates[type].bgRadius;
}

// Watermark Text အလုပ်လုပ်ပုံ
function updateWatermark(type, text) {
  const wmEl = document.getElementById(`overlay-wm-${type}`);
  if (text.trim() === "") {
    wmEl.style.display = "none";
  } else {
    wmEl.style.display = "block";
    wmEl.innerText = text;
  }
}

// Logo တင်ရင် Preview ပြပြီး Delete လုပ်လို့ရအောင် လုပ်ခြင်း
function loadOverlay(input, type, overlayType) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const previewBox = document.getElementById(
      `preview-${type === "dash" ? "dashboard" : "autostudio"}`,
    );
    const overlayImg = document.getElementById(
      `overlay-${overlayType}-${type}`,
    );
    const settingsId = `${type}-${overlayType}-settings`;

    if (overlayType === "logo") {
      // Right Sidebar က Preview Box မှာ ပြမယ်
      const previewImg = document.getElementById(`${type}-logo-preview`);
      const icon = document.getElementById(`${type}-logo-icon`);
      const txt = document.getElementById(`${type}-logo-text`);

      previewImg.src = URL.createObjectURL(file);
      previewImg.style.display = "block";
      icon.style.display = "none";
      txt.style.display = "none";

      // Video ပေါ်မှာ ပြမယ်
      overlayImg.src = URL.createObjectURL(file);
      overlayImg.style.display = "block";
      overlayImg.style.width = "50px"; // default
      overlayImg.style.zIndex = "5";
      document.getElementById(settingsId).style.display = "block";

      makeDraggable(overlayImg);
    }
  }
}

function removeOverlay(type, overlayType) {
  const overlayImg = document.getElementById(`overlay-${overlayType}-${type}`);
  const settingsId = `${type}-${overlayType}-settings`;

  if (overlayType === "logo") {
    overlayImg.style.display = "none";
    overlayImg.src = "";
    document.getElementById(settingsId).style.display = "none";

    // Upload Box ကို ပုံမှန်ပြန်ထားမယ်
    document.getElementById(`${type}-logo-preview`).style.display = "none";
    document.getElementById(`${type}-logo-icon`).style.display = "block";
    document.getElementById(`${type}-logo-text`).style.display = "block";
    document.getElementById(`file-${type}-logo`).value = "";
  }
}

function updateOverlayStyle(type, overlayType, property, value) {
  const overlayEl = document.getElementById(`overlay-${overlayType}-${type}`);
  if (overlayEl) {
    overlayEl.style[property] = value;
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
  messages.innerHTML += `<div style="background: #4F75FF; color: white; padding: 8px; border-radius: 8px; margin-bottom: 8px; margin-left: 20px;">${input.value}</div>`;

  const userMsg = input.value;
  input.value = "";

  // AI ဖြေမယ် (Mockup)
  setTimeout(() => {
    messages.innerHTML += `<div style="background: #E8EDFF; padding: 8px; border-radius: 8px; margin-bottom: 8px; color: #000;">AI Idea: "${userMsg}" အတွက် ဒီဗီဒီယိုမှာ ဒီလိုမျိုး ပြောဖို့ အကြံပြုပါတယ်... (Mockup)</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 1000);
}
// ... (အပေါ်က JS တွေ အတိုင်းပဲ ထားပါ) ...

// ==== Caption Box ကို ရွှေ့တဲ့အခါ ပြဿနာမတက်အောင် ပြင်ထားတယ် ====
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
    // တွက်ချက်ပြီး နေရာရွှေ့မယ်
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;

    // CSS က transform: translate(-50%, -50%) သုံးထားတဲ့အတွက် top နဲ့ left ကို ပုံမှန် ရွှေ့ရုံပါပဲ
    element.style.top = element.offsetTop - pos2 + "px";
    element.style.left = element.offsetLeft - pos1 + "px";
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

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

// ================== Voice Tab Logic (အသစ်) ==================
let voiceData = {
  my: [
    { id: "thiha", name: "Thiha", desc: "Male • Myanmar", letter: "T" },
    { id: "nilar", name: "Nilar", desc: "Female • Myanmar", letter: "N" },
  ],
  en: [
    { id: "andrew", name: "Andrew", desc: "Male • US", letter: "A" },
    { id: "aria", name: "Aria", desc: "Female • US", letter: "A" },
    { id: "guy", name: "Guy", desc: "Male • US", letter: "G" },
  ],
};

function updateVoiceList(lang) {
  const select = document.getElementById("voice-select");
  select.innerHTML = "";
  voiceData[lang].forEach((v) => {
    select.innerHTML += `<option value="${v.id}">${v.name} (${v.desc.split("•")[0].trim()})</option>`;
  });
  // ပထမဆုံး Voice ကို ရွေးထားမယ်
  changeVoice(voiceData[lang][0].id);
}

function changeVoice(voiceId) {
  let selectedVoice = null;
  for (let lang in voiceData) {
    let found = voiceData[lang].find((v) => v.id === voiceId);
    if (found) {
      selectedVoice = found;
      break;
    }
  }
  if (selectedVoice) {
    document.getElementById("voice-avatar-letter").innerText =
      selectedVoice.letter;
    document.getElementById("voice-name").innerText = selectedVoice.name;
    document.getElementById("voice-desc").innerText = selectedVoice.desc;
  }
}

function updateVoiceValue(type, val) {
  if (type === "speed") {
    document.getElementById("voice-speed-val").innerText =
      parseFloat(val).toFixed(1) + "x";
    // ဒီနေရာမှာ Preview Audio ရဲ့ Speed ကို ပြောင်းလို့ရတယ်
    if (previewAudioObj) previewAudioObj.playbackRate = parseFloat(val);
  } else {
    document.getElementById("voice-pitch-val").innerText = val + "Hz";
  }
}

function adjustVoice(type, amount) {
  const sliderId =
    type === "speed" ? "voice-speed-slider" : "voice-pitch-slider";
  const slider = document.getElementById(sliderId);
  let newVal = parseFloat(slider.value) + amount;

  if (type === "speed") {
    newVal = Math.max(0.5, Math.min(2.0, newVal));
    slider.value = newVal;
    updateVoiceValue("speed", newVal.toFixed(1));
  } else {
    newVal = Math.max(-10, Math.min(10, newVal));
    slider.value = newVal;
    updateVoiceValue("pitch", newVal);
  }
}

// Preview Audio အတွက် Mockup (အသံဖိုင် မရှိသေးရင် ဒါပဲသုံးမယ်)
let previewAudioObj = null;
function previewVoice() {
  const speed = parseFloat(document.getElementById("voice-speed-slider").value);

  // ဒီနေရာမှာ တကယ့် API ကနေ ရလာတဲ့ အသံဖိုင်ကို သုံးရပါမယ်။
  // အခုတော့ Mockup အနေနဲ့ Browser ရဲ့ သဘာဝအသံကို သုံးပြပါမယ်။
  if (!previewAudioObj) {
    previewAudioObj = new Audio(
      "https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg",
    ); // နမူနာ အသံ
  }

  previewAudioObj.playbackRate = speed; // Speed ကို အသုံးချမယ်
  previewAudioObj.play();

  // ခလုတ်ကို ခေတ္တပြောင်းပြမယ်
  const btn = document.querySelector(".btn-play-voice");
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  setTimeout(() => {
    btn.innerHTML = originalHTML;
  }, 1500);
}

// ================== Commentary Studio Logic ==================
function loadCommentaryVideo(input, url = null) {
  // Upload အကွက်ကို ဖျောက်မယ်၊ Preview အကွက်ကို ပြမယ်
  document.getElementById("comm-upload-area").style.display = "none";
  document.getElementById("comm-preview-area").style.display = "block";
  document.getElementById("comm-settings-area").style.display = "block"; // Auto-studio Settings ပြမယ်

  const previewBox = document.getElementById("preview-commentary");
  previewBox.innerHTML = ""; // အဟောင်းရှင်းမယ်

  if (input && input.files && input.files[0]) {
    // ဖိုင်တင်တာ
    const video = document.createElement("video");
    video.src = URL.createObjectURL(input.files[0]);
    video.controls = true;
    video.autoplay = true;
    video.style.width = "100%";
    video.style.height = "100%";
    video.style.objectFit = "contain";
    previewBox.appendChild(video);
  } else if (url) {
    // Link ထည့်တာ (Mockup အနေနဲ့ စာသားပဲပြမယ်)
    previewBox.innerHTML = `<div style="display:flex; flex-direction:column; justify-content:center; align-items:center; height:100%; color:white;">
            <i class="fa-solid fa-link" style="font-size:3rem; margin-bottom:10px;"></i>
            <p>Video Loaded from URL</p>
            <small>${url}</small>
        </div>`;
  }
}

function resetCommentary() {
  document.getElementById("comm-upload-area").style.display = "block";
  document.getElementById("comm-preview-area").style.display = "none";
  document.getElementById("comm-settings-area").style.display = "none";
  document.getElementById("commentary-chat-area").style.display = "none"; // Chat ကိုပါ ပြန်ဖျောက်မယ်
  document.getElementById("file-comm-video").value = "";
  document.getElementById("comm-video-url").value = "";
}

function showCommentaryIdeas() {
  // Settings ကို ဖျောက်ပြီး Chatbot ကို ပြမယ်
  document.getElementById("comm-settings-area").style.display = "none";
  document.getElementById("commentary-chat-area").style.display = "block";
}

// Voice List ကို စတင် သတ်မှတ်မယ်
document.addEventListener("DOMContentLoaded", () => {
  updateVoiceList("my"); // Default မြန်မာ
});
document.addEventListener("DOMContentLoaded", function() {
    
    // UI တွေအတွက် ရှိပြီးသား Code တွေ (Theme, Nav, Drag, etc.) ...
    const themeToggle = document.getElementById('themeToggle');
    if(themeToggle && !themeToggle.checked) document.body.classList.add('dark-mode');
    
    // ... (အပေါ်က UI Logic တွေ အကုန်ထားပါ) ...

});

// ================== ဗီဒီယိုထုတ်တဲ့ Logic အသစ် ==================

// ခင်ဗျား Render ဒါမှမဟုတ် VPS ပေါ် တင်ထားတဲ့ Python API ရဲ့ Link ကို ဒီမှာ ထည့်ပါ
// ဥပမာ - const API_URL = "https://redcat-backend.onrender.com/generate";
const API_URL = "https://redcatpro-backend.onrender.com/generate"; 

async function generateVideoProcess(type) {
    // type က 'dashboard' သို့မဟုတ် 'auto' ဖြစ်မယ်
    
    // ၁။ ဖိုင်တွေ ရှိမရှိ စစ်မယ်
    const audioInput = document.getElementById(`file-${type === 'dashboard' ? 'dash' : 'auto'}-audio`);
    const visualInput = document.getElementById(`file-${type === 'dashboard' ? 'dash' : 'auto'}-visual`);
    
    if (!audioInput.files[0] || !visualInput.files[0]) {
        alert("အသံဖိုင်နဲ့ ပုံ/GIF နှစ်မျိုးလုံး တင်ပေးပါ!");
        return;
    }

    // ၂။ Ratio ကို ယူမယ်
    const ratioGroup = document.querySelector(`#${type}-video .ratio-group`);
    let ratio = "16-9";
    if (ratioGroup) {
        const activeBtn = ratioGroup.querySelector('.btn-option.active');
        if (activeBtn) ratio = activeBtn.getAttribute('data-ratio');
    }

    // ၃။ Loading ပြမယ် (Preview နေရာမှာ)
    const previewId = type === 'dashboard' ? 'preview-dashboard' : 'preview-autostudio';
    const previewBox = document.getElementById(previewId);
    previewBox.innerHTML = `<div style="color:white; text-align:center;">
        <i class="fa-solid fa-spinner fa-spin" style="font-size:3rem; margin-bottom:10px;"></i>
        <p>Rendering Video... ခဏစောင့်ပါ (၁-၃ မိနစ်ခန့် ကြာနိုင်ပါတယ်)</p>
    </div>`;

    // ၄။ FormData ဆောက်ပြီး API ဆီ ပို့မယ်
    const formData = new FormData();
    formData.append("audio", audioInput.files[0]);
    formData.append("visual", visualInput.files[0]);
    formData.append("ratio", ratio);

    // BGM ပါရင် ထည့်မယ်
    const bgmInput = document.getElementById(`file-${type === 'dashboard' ? 'dash' : 'auto'}-bgm`);
    if (bgmInput && bgmInput.files[0]) {
        formData.append("bgm", bgmInput.files[0]);
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error("Server Error");

        // ဗီဒီယိုဖိုင်ကို Blob အနေနဲ့ ယူမယ်
        const blob = await response.blob();
        const videoUrl = URL.createObjectURL(blob);

        // Preview ထဲမှာ ပြမယ်
        previewBox.innerHTML = `
            <video src="${videoUrl}" controls autoplay style="width:100%; height:100%; object-fit:contain;"></video>
            <a href="${videoUrl}" download="motivation_video.mp4" class="btn-generate" style="position:absolute; bottom:10px; right:10px; width:auto; z-index:20;">
                <i class="fa-solid fa-download"></i> Download
            </a>
        `;
        
        // Delete ခလုတ်ကို ပြန်ဖျောက်မယ် (သို့) ပြင်မယ်
        const deleteBtn = document.getElementById(`delete-${type === 'dashboard' ? 'dash' : 'auto'}-visual`);
        if(deleteBtn) deleteBtn.style.display = 'none';

    } catch (error) {
        console.error(error);
        previewBox.innerHTML = `<span class="preview-text" style="color:#FF4B4B;">Error တက်သွားပါတယ်။ ခဏနေမှ ပြန်စမ်းပါ။</span>`;
        alert("ဗီဒီယိုထုတ်လို့ မရပါဘူး။ Backend Server အလုပ်လုပ်နေမလား စစ်ဆေးပါ။");
    }
}

// Generate ခလုတ်တွေမှာ ဒီ Function ကို ခေါ်ပေးရမယ်
// HTML ထဲက Generate ခလုတ်တွေကို အောက်ပါအတိုင်း ပြင်ပါ
// Dashboard: <button class="btn-generate" onclick="generateVideoProcess('dashboard')">...
// Auto: <button class="btn-generate" onclick="generateVideoProcess('auto')">...
