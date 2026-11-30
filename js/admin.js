"use strict";
/* Admin panel — Imran Rafi's hidden editor.
   WARNING (সতর্কতা): this is a static GitHub Pages site. The password
   (7344) is checked only in the browser, so anyone who reads this file's
   source can see it. It is a soft lock, not real security. Never put a
   GitHub token or any other credential in this code — the token is typed
   by Imran in the browser and kept only in that browser's localStorage. */

var ADMIN_PASS = "7344";
var OVERRIDES_KEY = "imran-rafi-admin-overrides";
var LOCK_KEY = "imran-rafi-admin-lock";
var TOKEN_KEY = "imran-rafi-github-pat";
var THEME_KEY = "imran-rafi-theme";
var THEMES = [
  { slug: "warm", bn: "উষ্ণ", bg: "#faf5ec", accent: "#c2410c", accent2: "#b45309" },
  { slug: "neon-circuit", bn: "নিয়ন সার্কিট", bg: "#04121a", accent: "#22d3ee", accent2: "#34d399" },
  { slug: "midnight", bn: "মধ্যরাত", bg: "#0a0f1e", accent: "#60a5fa", accent2: "#818cf8" },
  { slug: "forest", bn: "বন", bg: "#0c1a12", accent: "#4ade80", accent2: "#2dd4bf" },
  { slug: "royal", bn: "রাজকীয়", bg: "#1a1025", accent: "#c084fc", accent2: "#fbbf24" },
  { slug: "sunset", bn: "সূর্যাস্ত", bg: "#fff1e6", accent: "#ea580c", accent2: "#db2777" },
  { slug: "ocean", bn: "সাগর", bg: "#eef9fb", accent: "#0891b2", accent2: "#2563eb" },
  { slug: "rose", bn: "গোলাপ", bg: "#fff5f7", accent: "#e11d48", accent2: "#db2777" },
  { slug: "golden", bn: "সোনালি", bg: "#14100a", accent: "#f59e0b", accent2: "#fbbf24" },
  { slug: "minimal", bn: "মিনিমাল", bg: "#ffffff", accent: "#111827", accent2: "#4b5563" },
  { slug: "terminal", bn: "টার্মিনাল", bg: "#000000", accent: "#22c55e", accent2: "#4ade80" },
  { slug: "sakura", bn: "সাকুরা", bg: "#fff7f9", accent: "#db2777", accent2: "#f472b6" },
  { slug: "sky", bn: "আকাশ", bg: "#f0f9ff", accent: "#0284c7", accent2: "#38bdf8" },
  { slug: "chocolate", bn: "চকলেট", bg: "#2b1d12", accent: "#d97706", accent2: "#b45309" },
  { slug: "lavender", bn: "ল্যাভেন্ডার", bg: "#faf5ff", accent: "#9333ea", accent2: "#c084fc" },
  { slug: "emerald", bn: "পান্না", bg: "#ecfdf5", accent: "#059669", accent2: "#10b981" },
  { slug: "crimson", bn: "লাল", bg: "#1c0a0a", accent: "#ef4444", accent2: "#f87171" },
  { slug: "slate", bn: "স্লেট", bg: "#f1f5f9", accent: "#334155", accent2: "#475569" },
  { slug: "peach", bn: "পিচ", bg: "#fff7ed", accent: "#ea580c", accent2: "#f59e0b" },
  { slug: "galaxy", bn: "গ্যালাক্সি", bg: "#0b0713", accent: "#a78bfa", accent2: "#38bdf8" },
  { slug: "lime", bn: "লাইম", bg: "#111503", accent: "#a3e635", accent2: "#84cc16" },
  { slug: "mono", bn: "মনো", bg: "#ffffff", accent: "#000000", accent2: "#52525b" },
  { slug: "bangladesh", bn: "বাংলাদেশ", bg: "#f7fbf3", accent: "#006a4e", accent2: "#f42a41" },
  { slug: "ice", bn: "বরফ", bg: "#f8fbff", accent: "#0284c7", accent2: "#7dd3fc" }
];
var currentThemeSlug = "warm";
var REPO_OWNER = "ROVIXANE";
var REPO_NAME = "imran-rafi";

/* ---- Current live values (copied from index.html / js/main.js) ---- */
var DEFAULT_TEXTS = [
  { key: "hero.name", label: "নাম (হিরো)", value: "ইমরান রাফি" },
  { key: "hero.eyebrow", label: "হিরো — ছোট লাইন", value: "👋 হ্যালো, আমি" },
  { key: "hero.title", label: "হিরো — টাইটেল", value: "Electronics & IoT Developer" },
  { key: "hero.lead", label: "হিরো — পরিচিতি লেখা", value: "আমি ইলেকট্রনিক্স ভালোবাসি — মাইক্রোকন্ট্রোলার, সেন্সর আর ওয়েব দিয়ে এমন জিনিস বানাই যা বাস্তবে কাজ করে। স্মার্ট IR রিমোট থেকে দোকানের POS সিস্টেম — আইডিয়া থেকে ব্যবহারযোগ্য প্রোডাক্ট, এটাই আমার কাজ।", long: true },
  { key: "hero.badge", label: "হিরো — ব্যাজ (কাজের জন্য উপলব্ধ)", value: "কাজের জন্য উপলব্ধ" },
  { key: "about.title", label: "শিরোনাম — আমার সম্পর্কে", value: "আমার সম্পর্কে" },
  { key: "about.sub", label: "উপশিরোনাম — আমার সম্পর্কে", value: "ইলেকট্রনিক্স দিয়ে শুরু, ওয়েব দিয়ে শেষ — দুটোই আমার হাতের কাজ।", long: true },
  { key: "about.p1", label: "আমার সম্পর্কে — অনুচ্ছেদ ১", value: "আমি ইমরান রাফি, বাংলাদেশের একজন Electronics & IoT Developer। ESP8266, Arduino আর C/C++ দিয়ে আমি স্মার্ট হোম ডিভাইস, IR কন্ট্রোল সিস্টেম আর Wi-Fi টুল বানাই — আর TypeScript/JavaScript দিয়ে সেগুলোর জন্য সুন্দর, ব্যবহারযোগ্য ওয়েব ইন্টারফেস তৈরি করি।", long: true },
  { key: "about.p2", label: "আমার সম্পর্কে — অনুচ্ছেদ ২", value: "আমার বিশ্বাস, ভালো প্রজেক্ট মানে শুধু কোড নয় — সেটা বাস্তব সমস্যার সমাধান। তাই আমি স্থানীয় দোকানের জন্য POS ও ইনভেন্টরি সিস্টেম, ঘরের জন্য স্মার্ট IR রিমোট, আর ESP ডেভেলপারদের জন্য অনলাইন ফার্মওয়্যার কম্পাইলারের মতো কাজ করি।", long: true },
  { key: "skills.title", label: "শিরোনাম — দক্ষতা", value: "দক্ষতা" },
  { key: "skills.sub", label: "উপশিরোনাম — দক্ষতা", value: "যেসব টেকনোলজি দিয়ে আমি নিয়মিত কাজ করি।" },
  { key: "projects.title", label: "শিরোনাম — প্রজেক্ট", value: "প্রজেক্ট" },
  { key: "projects.sub", label: "উপশিরোনাম — প্রজেক্ট", value: "আমার সেরা কাজগুলো — সবই ওপেন সোর্স, GitHub-এ দেখতে পারবেন।" },
  { key: "projects.p1", label: "প্রজেক্ট ১ — ROVIXANE-IR বর্ণনা", value: "ESP8266-ভিত্তিক ওপেন-সোর্স স্মার্ট ইনফ্রারেড কন্ট্রোল প্ল্যাটফর্ম — ফোনের ব্রাউজার থেকে টিভি, এসি, ফ্যান নিয়ন্ত্রণ করুন, কাস্টম রিমোট, IR লার্নিং আর ফার্মওয়্যার আপডেট সহ।", long: true },
  { key: "projects.p2", label: "প্রজেক্ট ২ — macintosh-bd-pos বর্ণনা", value: "Macintosh BD ল্যাপটপ স্টোরের জন্য POS ও ইনভেন্টরি সিস্টেম — বিক্রি, সিরিয়াল-ভিত্তিক স্টক, কাস্টমার, সাপ্লায়ার, রিটার্ন, ওয়ারেন্টি আর রিপোর্ট — বাংলা/ইংরেজি সহ।", long: true },
  { key: "projects.p3", label: "প্রজেক্ট ৩ — rovixane-forge বর্ণনা", value: "ESP8266 ও ESP32-এর জন্য ফ্রি, ওপেন-সোর্স অনলাইন ফার্মওয়্যার ডেভেলপমেন্ট প্ল্যাটফর্ম — ব্রাউজারেই কোড লিখুন, GitHub Actions দিয়ে কম্পাইল করুন, ফার্মওয়্যার ডাউনলোড করুন।", long: true },
  { key: "projects.p4", label: "প্রজেক্ট ৪ — Esp8266-wifi-ftp বর্ণনা", value: "NodeMCU ESP8266-এ Wi-Fi FTP সার্ভার — USB ছাড়াই Wi-Fi দিয়ে ফাইল আপলোড/ডাউনলোড, SSD1306 OLED ডিসপ্লেতে স্ট্যাটাস।", long: true },
  { key: "gallery.title", label: "শিরোনাম — গ্যালারি", value: "গ্যালারি" },
  { key: "gallery.sub", label: "উপশিরোনাম — গ্যালারি", value: "আমার কিছু মুহূর্ত — ছবিতে ক্লিক করলে বড় করে দেখতে পারবেন, কীবোর্ডের ← → দিয়ে পরের ছবিতে যান, Esc দিয়ে বন্ধ করুন।", long: true },
  { key: "gallery.c1", label: "গ্যালারি ১ — ক্যাপশন", value: "নাটকীয় আলোয় — প্রোফাইল ছবি" },
  { key: "gallery.c2", label: "গ্যালারি ২ — ক্যাপশন", value: "বাইরে, প্যাটার্নের শার্টে" },
  { key: "gallery.c3", label: "গ্যালারি ৩ — ক্যাপশন", value: "বন্ধুর সাথে, বাইরে" },
  { key: "gallery.c4", label: "গ্যালারি ৪ — ক্যাপশন", value: "ছোট্ট একজনের সাথে" },
  { key: "gallery.c5", label: "গ্যালারি ৫ — ক্যাপশন", value: "সানগ্লাসে, ডোরাকাটা পোলোতে" },
  { key: "gallery.c6", label: "গ্যালারি ৬ — ক্যাপশন", value: "নদীর ধারে, বিকেলের আলোয়" },
  { key: "gallery.c7", label: "গ্যালারি ৭ — ক্যাপশন", value: "বন্ধুর সাথে নদীর ধারে" },
  { key: "gallery.c8", label: "গ্যালারি ৮ — ক্যাপশন", value: "গোলাপি পাঞ্জাবিতে, হাসিমুখে" },
  { key: "contact.title", label: "শিরোনাম — যোগাযোগ", value: "যোগাযোগ" },
  { key: "contact.sub", label: "উপশিরোনাম — যোগাযোগ", value: "প্রজেক্ট, সহযোগিতা বা যেকোনো প্রশ্ন — লিখুন, আমি উত্তর দেবো।" },
  { key: "footer.note", label: "ফুটার — উক্তি", value: "“আমি শুধু কোড লিখি না — বাস্তবে কাজ করে এমন জিনিস বানাই।”", long: true }
];

var DEFAULT_LINKS = [
  { id: "email", label: "ইমেইল", value: "rmd734412@gmail.com", hint: "শুধু ঠিকানাটা লিখুন, mailto: লাগবে না" },
  { id: "facebook", label: "Facebook লিংক", value: "https://www.facebook.com/share/1GBQdCqDeM/" },
  { id: "instagram", label: "Instagram লিংক", value: "https://www.instagram.com/its_ihr/" },
  { id: "whatsapp", label: "WhatsApp লিংক", value: "https://wa.me/8801540570885", hint: "wa.me/8801... ফরম্যাটে লিখুন" },
  { id: "github", label: "GitHub প্রোফাইল লিংক", value: "https://github.com/ROVIXANE" },
  { id: "project1", label: "প্রজেক্ট ১ — ROVIXANE-IR লিংক", value: "https://github.com/ROVIXANE/ROVIXANE-IR" },
  { id: "project2", label: "প্রজেক্ট ২ — macintosh-bd-pos লিংক", value: "https://github.com/ROVIXANE/macintosh-bd-pos" },
  { id: "project3", label: "প্রজেক্ট ৩ — rovixane-forge লিংক", value: "https://github.com/ROVIXANE/rovixane-forge" },
  { id: "project4", label: "প্রজেক্ট ৪ — Esp8266-wifi-ftp লিংক", value: "https://github.com/ROVIXANE/Esp8266-wifi-ftp-" }
];

var PHOTO_FILES = [
  { file: "assets/photo-01.jpg", label: "ছবি ১", use: "হিরো ছবি + গ্যালারি ১" },
  { file: "assets/photo-02.jpg", label: "ছবি ২", use: "পরিচয় ছবি + গ্যালারি ২" },
  { file: "assets/photo-03.jpg", label: "ছবি ৩", use: "গ্যালারি ৩" },
  { file: "assets/photo-04.jpg", label: "ছবি ৪", use: "গ্যালারি ৪" },
  { file: "assets/photo-05.jpg", label: "ছবি ৫", use: "গ্যালারি ৫" },
  { file: "assets/photo-06.jpg", label: "ছবি ৬", use: "গ্যালারি ৬" },
  { file: "assets/photo-07.jpg", label: "ছবি ৭", use: "গ্যালারি ৭" },
  { file: "assets/photo-08.jpg", label: "ছবি ৮", use: "গ্যালারি ৮" }
];

/* ---- state ---- */
var overrides = { bn: {}, links: {}, photos: {}, photoTargets: {}, captionHidden: {} };
var newPhotoData = {}; // target file -> { dataUrl, mime, name, slot }
var loginTries = 0;
/* GIF / PNG / WebP support: a photo slot keeps its number (photo-01)
   but its file extension follows the uploaded file, so an animated GIF
   is published as assets/photo-01.gif (not as a .jpg with GIF bytes),
   and every reference to it is updated. */
var ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];
function photoExtFor(file) {
  var t = (file.type || "").toLowerCase();
  if (t === "image/gif" || /\.gif$/i.test(file.name || "")) return "gif";
  if (t === "image/png" || /\.png$/i.test(file.name || "")) return "png";
  if (t === "image/webp" || /\.webp$/i.test(file.name || "")) return "webp";
  return "jpg";
}
function targetFileFor(slotFile, file) {
  return slotFile.replace(/\.(jpg|jpeg|png|gif|webp)$/i, "." + photoExtFor(file));
}

function loadOverrides() {
  try {
    var raw = localStorage.getItem(OVERRIDES_KEY);
    if (raw) {
      var o = JSON.parse(raw);
      if (o.bn) overrides.bn = o.bn;
      if (o.links) overrides.links = o.links;
      if (o.photos) overrides.photos = o.photos;
      if (o.photoTargets) overrides.photoTargets = o.photoTargets;
      if (o.captionHidden) overrides.captionHidden = o.captionHidden;
      if (o.theme) currentThemeSlug = o.theme;
    }
  } catch (e) {}
}
function textVal(key) {
  var d = DEFAULT_TEXTS.find(function (t) { return t.key === key; });
  return (overrides.bn && overrides.bn[key] !== undefined) ? overrides.bn[key] : (d ? d.value : "");
}
function linkVal(id) {
  var d = DEFAULT_LINKS.find(function (l) { return l.id === id; });
  return (overrides.links && overrides.links[id] !== undefined) ? overrides.links[id] : (d ? d.value : "");
}
function photoSrc(file) {
  var hit = null;
  Object.keys(newPhotoData).forEach(function (k) { if (newPhotoData[k].slot === file) hit = newPhotoData[k].dataUrl; });
  if (hit) return hit;
  return (overrides.photos && overrides.photos[file]) || file;
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---- login gate ---- */
function lockedUntil() {
  try { return parseInt(localStorage.getItem(LOCK_KEY) || "0", 10) || 0; } catch (e) { return 0; }
}
function isUnlocked() {
  try { return sessionStorage.getItem("imran-rafi-admin-unlocked") === "1"; } catch (e) { return false; }
}
function showLogin() {
  document.getElementById("loginGate").style.display = "flex";
  document.getElementById("adminApp").style.display = "none";
  var input = document.getElementById("loginPass");
  input.focus();
  document.getElementById("loginBtn").addEventListener("click", attemptLogin);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") attemptLogin(); });
  function attemptLogin() {
    var err = document.getElementById("loginErr");
    if (Date.now() < lockedUntil()) {
      err.textContent = "অনেকবার ভুল হয়েছে। ৬০ সেকেন্ড পরে আবার চেষ্টা করুন।";
      return;
    }
    if (input.value === ADMIN_PASS) {
      try { sessionStorage.setItem("imran-rafi-admin-unlocked", "1"); } catch (e) {}
      document.getElementById("loginGate").style.display = "none";
      document.getElementById("adminApp").style.display = "block";
      renderAll();
    } else {
      loginTries++;
      input.value = "";
      if (loginTries >= 3) {
        try { localStorage.setItem(LOCK_KEY, String(Date.now() + 60000)); } catch (e) {}
        err.textContent = "৩ বার ভুল হয়েছে। ৬০ সেকেন্ডের জন্য বন্ধ।";
      } else {
        err.textContent = "ভুল পাসওয়ার্ড। আর " + (3 - loginTries) + " বার চেষ্টা করতে পারবেন।";
      }
      input.focus();
    }
  }
}

/* ---- render editor ---- */
function renderAll() {
  renderTexts();
  renderLinks();
  renderPhotos();
  renderThemes();
  var tok = document.getElementById("ghToken");
  try { tok.value = localStorage.getItem(TOKEN_KEY) || ""; } catch (e) {}
}
function renderTexts() {
  var box = document.getElementById("textFields");
  box.innerHTML = DEFAULT_TEXTS.map(function (t) {
    var v = esc(textVal(t.key));
    var field = t.long
      ? '<textarea data-text-key="' + t.key + '" rows="3">' + v + "</textarea>"
      : '<input type="text" data-text-key="' + t.key + '" value="' + v + '">';
    return '<label class="field"><span>' + esc(t.label) + '</span>' + field + "</label>";
  }).join("");
}
function renderLinks() {
  var box = document.getElementById("linkFields");
  box.innerHTML = DEFAULT_LINKS.map(function (l) {
    return '<label class="field"><span>' + esc(l.label) + '</span>' +
      '<input type="text" data-link-id="' + l.id + '" value="' + esc(linkVal(l.id)) + '">' +
      (l.hint ? '<small>' + esc(l.hint) + "</small>" : "") + "</label>";
  }).join("");
}
function renderPhotos() {
  var box = document.getElementById("photoFields");
  box.innerHTML = PHOTO_FILES.map(function (p, i) {
    return '<div class="photo-row">' +
      '<img src="' + esc(photoSrc(p.file)) + '" alt="' + esc(p.label) + '" data-photo-preview="' + p.file + '">' +
      '<div class="photo-info"><strong>' + esc(p.label) + " — " + esc(p.use) + "</strong>" +
      '<small>' + esc(photoTargetLabel(p.file)) + " · JPG, PNG, GIF (অ্যানিমেটেড), WebP — সব চলবে</small>" +
      '<label style="display:flex;align-items:center;gap:8px;font-weight:600;margin:8px 0"><input type="checkbox" data-caption-hide="' + (i + 1) + '"' + (overrides.captionHidden && overrides.captionHidden[String(i + 1)] ? " checked" : "") + '> এই ছবির ক্যাপশন লুকান (ছবি থাকবে, লেখা থাকবে না)</label>' +
      '<label class="file-btn">নতুন ছবি / GIF বেছে নিন<input type="file" accept="image/jpeg,image/png,image/gif,image/webp" data-photo-file="' + p.file + '" hidden></label>' +
      '<button type="button" class="mini-btn" data-photo-reset="' + p.file + '">আগের ছবিতে ফিরুন</button></div>' +
      "</div>";
  }).join("");
  box.querySelectorAll("input[type=file]").forEach(function (inp) {
    inp.addEventListener("change", function () {
      var file = inp.files && inp.files[0];
      if (!file) return;
      if (ALLOWED_PHOTO_TYPES.indexOf((file.type || "").toLowerCase()) === -1 && !/\.(jpe?g|png|gif|webp)$/i.test(file.name || "")) {
        setStatus("এই ফাইলটি ছবি নয়। JPG, PNG, GIF বা WebP ফাইল বেছে নিন।");
        inp.value = "";
        return;
      }
      var slot = inp.getAttribute("data-photo-file");
      var target = targetFileFor(slot, file);
      // drop any earlier pick for this slot with a different extension
      Object.keys(newPhotoData).forEach(function (k) { if (newPhotoData[k].slot === slot) delete newPhotoData[k]; });
      var reader = new FileReader();
      reader.onload = function () {
        newPhotoData[target] = { dataUrl: reader.result, mime: file.type || "image/jpeg", name: file.name, slot: slot };
        var img = box.querySelector('[data-photo-preview="' + slot + '"]');
        if (img) img.src = reader.result;
        var kind = photoExtFor(file) === "gif" ? "অ্যানিমেটেড GIF" : photoExtFor(file).toUpperCase();
        setStatus(kind + " বেছে নেওয়া হয়েছে — " + target + " হিসেবে প্রকাশ হবে। প্রিভিউ / প্রকাশ করুন।");
        renderPhotos();
      };
      reader.readAsDataURL(file);
    });
  });
  box.querySelectorAll("[data-photo-reset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-photo-reset");
      Object.keys(newPhotoData).forEach(function (k) { if (newPhotoData[k].slot === key) delete newPhotoData[k]; });
      var img = box.querySelector('[data-photo-preview="' + key + '"]');
      if (img) img.src = key;
      setStatus(key + " আগের ছবিতে ফেরানো হয়েছে (এখনো সেভ হয়নি)।");
      renderPhotos();
    });
  });
}
function photoTargetLabel(slotFile) {
  var t = null;
  Object.keys(newPhotoData).forEach(function (k) { if (newPhotoData[k].slot === slotFile) t = k; });
  if (!t && overrides.photoTargets) t = overrides.photoTargets[slotFile];
  return t && t !== slotFile ? slotFile + " → " + t : slotFile;
}

/* ---- collect + save ---- */
function collect() {
  var bn = {};
  document.querySelectorAll("[data-text-key]").forEach(function (el) { bn[el.getAttribute("data-text-key")] = el.value; });
  var links = {};
  document.querySelectorAll("[data-link-id]").forEach(function (el) { links[el.getAttribute("data-link-id")] = el.value.trim(); });
  var photos = {};
  var photoTargets = {};
  // preview overrides are keyed by SLOT (assets/photo-01.jpg) with a data URL,
  // so main.js can apply them; the published file name lives in photoTargets.
  Object.keys(newPhotoData).forEach(function (target) {
    var d = newPhotoData[target];
    photos[d.slot] = d.dataUrl;
    photoTargets[d.slot] = target;
  });
  // keep previously saved photos that were not re-picked
  Object.keys(overrides.photos || {}).forEach(function (f) { if (!photos[f]) photos[f] = overrides.photos[f]; });
  Object.keys(overrides.photoTargets || {}).forEach(function (f) { if (!photoTargets[f]) photoTargets[f] = overrides.photoTargets[f]; });
  var captionHidden = {};
  document.querySelectorAll("[data-caption-hide]").forEach(function (cb) {
    if (cb.checked) captionHidden[cb.getAttribute("data-caption-hide")] = true;
  });
  // keep previously saved hidden captions whose checkbox is not on this page
  Object.keys(overrides.captionHidden || {}).forEach(function (k) {
    if (captionHidden[k] === undefined && !document.querySelector('[data-caption-hide="' + k + '"]')) captionHidden[k] = overrides.captionHidden[k];
  });
  return { bn: bn, links: links, photos: photos, photoTargets: photoTargets, captionHidden: captionHidden, theme: currentThemeSlug };
}
function saveOverrides(showMsg) {
  overrides = collect();
  try {
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
    if (showMsg) setStatus("সেভ হয়েছে। এখন প্রিভিউ দেখতে পারবেন।");
    return true;
  } catch (e) {
    setStatus("সতর্কতা: ছবি অনেক বড় হওয়ায় ব্রাউজারে সেভ করা যায়নি। ছবি বদলে থাকলে এখনই “GitHub-এ প্রকাশ করুন” বা “ডাউনলোড” করুন।");
    return false;
  }
}
function setStatus(msg) {
  var el = document.getElementById("statusMsg");
  if (el) el.textContent = msg;
}

/* ---- build updated files ---- */
function htmlEscape(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function jsEscape(s) { return String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n"); }
function applyToHtml(html, ov, forPublish) {
  var out = html;
  var theme = (ov && ov.theme) || currentThemeSlug || "warm";
  out = out.replace(/<html([^>]*)>/, function (m, attrs) {
    if (/data-theme=/.test(attrs)) return "<html" + attrs.replace(/data-theme=\"[^\"]*\"/, 'data-theme="' + theme + '"') + ">";
    return "<html" + attrs + ' data-theme="' + theme + '">';
  });
  // links
  DEFAULT_LINKS.forEach(function (l) {
    var nv = ov.links[l.id];
    if (!nv || nv === l.value) return;
    if (l.id === "email") {
      out = out.split("mailto:" + l.value).join("mailto:" + nv);
      out = out.split(l.value).join(nv);
    } else if (l.id === "whatsapp") {
      out = out.split(l.value).join(nv);
      var m = nv.match(/(\d{10,})$/);
      if (m) out = out.split("01540570885").join("0" + m[1].slice(-10));
    } else {
      out = out.split(l.value).join(nv);
    }
  });
  // texts (Bengali strings that appear in the HTML)
  DEFAULT_TEXTS.forEach(function (t) {
    var nv = ov.bn[t.key];
    if (nv === undefined || nv === t.value) return;
    out = out.split(htmlEscape(t.value)).join(htmlEscape(nv));
    out = out.split(t.value).join(nv);
  });
  // photos — published file names follow the uploaded type (GIF stays GIF)
  var targets = (ov && ov.photoTargets) || {};
  Object.keys(targets).forEach(function (slot) {
    var target = targets[slot];
    if (target && target !== slot) out = out.split(slot).join(target);
  });
  // hidden captions — add class="caption-hidden" to the matching figcaption
  var hiddenCaps = (ov && ov.captionHidden) || {};
  Object.keys(hiddenCaps).forEach(function (num) {
    if (!hiddenCaps[num]) return;
    var n = parseInt(num, 10);
    var seen = 0;
    out = out.replace(/<figcaption([^>]*)>/g, function (m, attrs) {
      seen++;
      if (seen !== n) return m;
      if (/class=/.test(attrs)) return "<figcaption" + attrs.replace(/class="([^"]*)"/, 'class="$1 caption-hidden"') + ">";
      return '<figcaption class="caption-hidden"' + attrs + ">";
    });
  });
  if (forPublish) {
    // file names are updated above; the files themselves are uploaded separately
  } else {
    Object.keys(ov.photos || {}).forEach(function (f) {
      out = out.split('src="' + f + '"').join('src="' + ov.photos[f] + '"');
    });
    // bake overrides into the downloaded file so it works in any browser
    var inject = '<script>try{localStorage.setItem("imran-rafi-admin-overrides", ' + JSON.stringify(JSON.stringify(ov)) + ');}catch(e){}</script>\n';
    out = out.replace('<script src="js/main.js">', inject + '<script src="js/main.js">');
  }
  return out;
}
function applyToMainJs(js, ov) {
  var out = js;
  DEFAULT_TEXTS.forEach(function (t) {
    var nv = ov.bn[t.key];
    if (nv === undefined || nv === t.value) return;
    out = out.split('"' + jsEscape(t.value) + '"').join('"' + jsEscape(nv) + '"');
  });
  // photo file names (e.g. a slot published as GIF) — lightbox PHOTOS array
  var targets = (ov && ov.photoTargets) || {};
  Object.keys(targets).forEach(function (slot) {
    var target = targets[slot];
    if (target && target !== slot) out = out.split('"' + slot + '"').join('"' + target + '"');
  });
  return out;
}
function downloadBlob(name, text, mime) {
  var blob = new Blob([text], { type: mime || "text/html;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function utf8ToB64(s) {
  return btoa(unescape(encodeURIComponent(s)));
}

/* ---- GitHub publish ---- */
function ghHeaders(token) {
  return { "Authorization": "Bearer " + token, "Accept": "application/vnd.github+json", "Content-Type": "application/json" };
}
async function ghGetSha(token, path) {
  var r = await fetch("https://api.github.com/repos/" + REPO_OWNER + "/" + REPO_NAME + "/contents/" + path, { headers: ghHeaders(token) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("GitHub থেকে " + path + " পড়া যায়নি (" + r.status + ")");
  var j = await r.json();
  return j.sha;
}
async function ghPut(token, path, b64content, message, sha) {
  var body = { message: message, content: b64content, branch: "main" };
  if (sha) body.sha = sha;
  var r = await fetch("https://api.github.com/repos/" + REPO_OWNER + "/" + REPO_NAME + "/contents/" + path, { method: "PUT", headers: ghHeaders(token), body: JSON.stringify(body) });
  if (!r.ok) {
    var t = await r.text();
    if (r.status === 403) {
      throw new Error(path + " আপলোড হয়নি (403): GitHub বলছে এই টোকেন দিয়ে লেখা যাবে না — \"Resource not accessible by personal access token\"।\n\nএর মানে টোকেনটি আছে, কিন্তু অনুমতি নেই। নতুন টোকেন বানান:\n1. https://github.com/settings/tokens?type=beta খুলুন\n2. Generate new token → Fine-grained token\n3. Repository access: Only select repositories → ROVIXANE/imran-rafi বেছে নিন (All repositories নয়, অন্য রিপো নয়)\n4. Repository permissions: Contents → Read and write বেছে নিন (শুধু Read দিলে এই 403-ই আসবে)\n5. Expiration: 90 days দিন, Generate token চাপুন, নতুন টোকেনটি কপি করে এখানে বসান\n\nপুরনো টোকেনটি মুছে ফেলুন — ওটা দিয়ে আর হবে না।");
    }
    if (r.status === 401) {
      throw new Error(path + " আপলোড হয়নি (401): টোকেনটি ভুল বা মেয়াদ শেষ। নতুন টোকেন বানিয়ে বসান।");
    }
    throw new Error(path + " আপলোড হয়নি (" + r.status + "): " + t.slice(0, 200));
  }
  return r.json();
}
async function ghDelete(token, path) {
  var sha = await ghGetSha(token, path);
  if (!sha) return false;
  var r = await fetch("https://api.github.com/repos/" + REPO_OWNER + "/" + REPO_NAME + "/contents/" + path, { method: "DELETE", headers: ghHeaders(token), body: JSON.stringify({ message: "Remove old " + path + " (replaced by GIF/other format)", sha: sha, branch: "main" }) });
  return r.ok;
}
async function checkToken() {
  var token = document.getElementById("ghToken").value.trim();
  var log = document.getElementById("publishLog");
  log.textContent = "";
  function say(s) { log.textContent += s + "\n"; }
  if (!token) { say("আগে টোকেনের ঘরে টোকেনটি বসান, তারপর “টোকেন চেক করুন” চাপুন।"); return; }
  try { localStorage.setItem(TOKEN_KEY, token); } catch (e) {}
  say("টোকেন চেক হচ্ছে…");
  try {
    var u = await fetch("https://api.github.com/user", { headers: ghHeaders(token) });
    if (u.status === 401) { say("✗ টোকেনটি ভুল বা মেয়াদ শেষ (401)। নতুন টোকেন বানান।"); return; }
    if (!u.ok) { say("✗ টোকেন চেক করা যায়নি (" + u.status + ")।"); return; }
    var uj = await u.json();
    say("✓ টোকেনটি ঠিক আছে — লগইন: @" + (uj.login || "?"));
    if (uj.login && uj.login !== REPO_OWNER) say("⚠ সাবধান: এই টোকেনটি @" + uj.login + " অ্যাকাউন্টের, কিন্তু রিপোটি @" + REPO_OWNER + "-এর। ROVIXANE অ্যাকাউন্ট দিয়ে টোকেন বানাতে হবে।");
    var r = await fetch("https://api.github.com/repos/" + REPO_OWNER + "/" + REPO_NAME + "/contents/index.html", { headers: ghHeaders(token) });
    if (r.status === 404) { say("✗ রিপোটি পাওয়া যায়নি (404) — টোকেনে এই রিপোর অ্যাকসেস নেই। নতুন টোকেনে Only select repositories → ROVIXANE/imran-rafi বেছে নিন।"); return; }
    if (r.status === 403) { say("✗ এই রিপো পড়া যাচ্ছে না (403) — টোকেনে রিপোর অ্যাকসেস নেই। নতুন টোকেনে ROVIXANE/imran-rafi বেছে নিন।"); return; }
    if (!r.ok) { say("✗ রিপো চেক করা যায়নি (" + r.status + ")।"); return; }
    say("✓ রিপোটি পড়া যাচ্ছে।\nএবার “GitHub-এ প্রকাশ করুন” চাপুন। যদি আবার 403 আসে, তার মানে Contents-এ শুধু Read আছে, Read and write নেই — তখন নতুন টোকেনে Contents → Read and write দিতেই হবে।");
  } catch (e) {
    say("✗ চেক করা যায়নি: " + e.message);
  }
}
async function publishToGitHub() {
  var token = document.getElementById("ghToken").value.trim();
  var log = document.getElementById("publishLog");
  log.textContent = "";
  function say(s) { log.textContent += s + "\n"; }
  if (!token) {
    say("টোকেন দেওয়া হয়নি।\n\nGitHub-এ সরাসরি প্রকাশ করতে একটি Personal Access Token লাগবে:\n1. GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token\n2. Repository access: Only select repositories → ROVIXANE/imran-rafi\n3. Permissions: Contents → Read and write\n4. টোকেনটি এখানে বসিয়ে “GitHub-এ প্রকাশ করুন” চাপুন। টোকেনটি শুধু এই ব্রাউজারে থাকবে, কোথাও পাঠানো বা সেভ করা হবে না।\n\nটোকেন না থাকলে “Download updated index.html” দিয়ে ফাইলটি ডাউনলোড করে আপনার সহকারীকে পাঠান — তিনিই GitHub-এ বসিয়ে দেবেন।");
    return;
  }
  try { localStorage.setItem(TOKEN_KEY, token); } catch (e) {}
  var ov = collect();
  saveOverrides(false);
  try {
    say("শুরু হচ্ছে…");
    var indexHtml = await (await fetch("index.html")).text();
    var updatedHtml = applyToHtml(indexHtml, ov, true);
    var sha1 = await ghGetSha(token, "index.html");
    await ghPut(token, "index.html", utf8ToB64(updatedHtml), "Update portfolio via admin panel", sha1);
    say("✓ index.html প্রকাশ হয়েছে");
    var mainJs = await (await fetch("js/main.js")).text();
    var updatedJs = applyToMainJs(mainJs, ov);
    if (updatedJs !== mainJs) {
      var sha2 = await ghGetSha(token, "js/main.js");
      await ghPut(token, "js/main.js", utf8ToB64(updatedJs), "Update portfolio texts via admin panel", sha2);
      say("✓ js/main.js প্রকাশ হয়েছে");
    } else {
      say("• js/main.js-এ কোনো লেখার পরিবর্তন নেই");
    }
    var photoFiles = Object.keys(newPhotoData);
    for (var i = 0; i < photoFiles.length; i++) {
      var f = photoFiles[i];
      var b64 = newPhotoData[f].dataUrl.split(",")[1];
      var shaP = await ghGetSha(token, f);
      await ghPut(token, f, b64, "Update " + f + " via admin panel", shaP);
      say("✓ " + f + " আপলোড হয়েছে" + (newPhotoData[f].mime === "image/gif" ? " (অ্যানিমেটেড GIF)" : ""));
      // if the extension changed (e.g. JPG -> GIF), remove the old file
      var slot = newPhotoData[f].slot;
      if (slot && slot !== f) {
        try {
          if (await ghDelete(token, slot)) say("• পুরনো " + slot + " মুছে ফেলা হয়েছে");
        } catch (e) { /* old file cleanup is best-effort */ }
      }
    }
    if (!photoFiles.length) say("• কোনো নতুন ছবি ছিল না");
    say("\nসব শেষ! ১–২ মিনিট পরে https://rovixane.github.io/imran-rafi/ রিফ্রেশ করে দেখুন।");
  } catch (e) {
    say("✗ সমস্যা হয়েছে: " + e.message + "\n\nআগে “টোকেন চেক করুন” চাপুন — সেটা বলে দেবে টোকেনটি ঠিক আছে কি না। 403 মানেই Contents-এ Read and write অনুমতি নেই।");
  }
}


/* ---- UI themes ---- */
function loadTheme() {
  try {
    var t = localStorage.getItem(THEME_KEY);
    if (t) currentThemeSlug = t;
    else if (overrides.theme) currentThemeSlug = overrides.theme;
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", currentThemeSlug);
}
function renderThemes() {
  var grid = document.getElementById("themeGrid");
  if (!grid) return;
  grid.innerHTML = THEMES.map(function (t) {
    var cur = t.slug === currentThemeSlug;
    return '<button type="button" class="theme-card' + (cur ? " current" : "") + '" data-theme-slug="' + t.slug + '">' +
      '<span class="swatches"><span class="swatch" style="background:' + t.bg + '"></span>' +
      '<span class="swatch" style="background:' + t.accent + '"></span>' +
      '<span class="swatch" style="background:' + t.accent2 + '"></span></span>' +
      "<strong>" + t.bn + "</strong><small>" + t.slug + "</small>" +
      (cur ? '<span class="current-badge">✓ বর্তমান থিম</span>' : "") + "</button>";
  }).join("");
  grid.querySelectorAll("[data-theme-slug]").forEach(function (btn) {
    btn.addEventListener("click", function () { applyThemeSlug(btn.getAttribute("data-theme-slug")); });
  });
  var cur = THEMES.find(function (t) { return t.slug === currentThemeSlug; });
  var curEl = document.getElementById("themeCurrent");
  if (curEl) curEl.textContent = cur ? ("বর্তমান থিম: " + cur.bn + " (" + cur.slug + ")") : "";
}
function applyThemeSlug(slug) {
  var t = THEMES.find(function (x) { return x.slug === slug; });
  if (!t) return;
  currentThemeSlug = slug;
  document.documentElement.setAttribute("data-theme", slug);
  try {
    localStorage.setItem(THEME_KEY, slug);
    overrides.theme = slug;
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
  } catch (e) {}
  renderThemes();
  setStatus("থিম বদলে গেছে: " + t.bn + " — “প্রিভিউ দেখুন” দিয়ে মূল সাইটে দেখে নিন। প্রকাশ করলে এই থিমটাই সবার জন্য চালু হবে।");
}

/* ---- wire up ---- */
document.addEventListener("DOMContentLoaded", function () {
  loadOverrides();
  loadTheme();
  if (isUnlocked()) {
    document.getElementById("loginGate").style.display = "none";
    document.getElementById("adminApp").style.display = "block";
    renderAll();
  } else {
    showLogin();
  }
  // tabs
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
      document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      document.getElementById("tab-" + btn.getAttribute("data-tab")).classList.add("active");
    });
  });
  document.getElementById("previewBtn").addEventListener("click", function () {
    saveOverrides(false);
    window.open("index.html", "_blank");
  });
  document.getElementById("saveBtn").addEventListener("click", function () { saveOverrides(true); });
  document.getElementById("downloadBtn").addEventListener("click", async function () {
    var ov = collect();
    saveOverrides(false);
    try {
      var html = await (await fetch("index.html")).text();
      downloadBlob("index.html", applyToHtml(html, ov, false), "text/html;charset=utf-8");
      setStatus("index.html ডাউনলোড হয়েছে। এই ফাইলটি GitHub-এ বসালে (বা সহকারীকে পাঠালে) পরিবর্তনগুলো সবার জন্য দেখা যাবে।");
    } catch (e) { setStatus("ডাউনলোড হয়নি: " + e.message); }
  });
  document.getElementById("downloadJsBtn").addEventListener("click", async function () {
    var ov = collect();
    try {
      var js = await (await fetch("js/main.js")).text();
      downloadBlob("main.js", applyToMainJs(js, ov), "text/javascript;charset=utf-8");
      setStatus("main.js ডাউনলোড হয়েছে — index.html-এর সাথে js/ ফোল্ডারে বসাতে হবে।");
    } catch (e) { setStatus("ডাউনলোড হয়নি: " + e.message); }
  });
  document.getElementById("publishBtn").addEventListener("click", publishToGitHub);
  document.getElementById("checkTokenBtn").addEventListener("click", checkToken);
  document.getElementById("clearTokenBtn").addEventListener("click", function () {
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
    document.getElementById("ghToken").value = "";
    setStatus("টোকেন এই ব্রাউজার থেকে মুছে ফেলা হয়েছে।");
  });
  document.getElementById("clearAllBtn").addEventListener("click", function () {
    if (!confirm("সব পরিবর্তন মুছে আগের লেখা/লিংক/ছবিতে ফিরতে চান?")) return;
    try { localStorage.removeItem(OVERRIDES_KEY); } catch (e) {}
    overrides = { bn: {}, links: {}, photos: {}, photoTargets: {}, captionHidden: {} };
    newPhotoData = {};
    renderAll();
    setStatus("সব পরিবর্তন মোছা হয়েছে। মূল সাইট এখন আগের মতো দেখাবে।");
  });
  document.getElementById("logoutBtn").addEventListener("click", function () {
    try { sessionStorage.removeItem("imran-rafi-admin-unlocked"); } catch (e) {}
    window.location.href = "index.html";
  });
});
