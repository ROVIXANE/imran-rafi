"use strict";

/* ---- UI themes ---- */
var THEME_KEY = "imran-rafi-theme";
function currentTheme() {
  try {
    var t = localStorage.getItem(THEME_KEY);
    if (t) return t;
    var o = getAdminOverrides();
    if (o && o.theme) return o.theme;
  } catch (e) {}
  return document.documentElement.getAttribute("data-theme") || "warm";
}
function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme());
}

var I18N = {
  bn: {
    "skip": "মূল কনটেন্টে যান",
    "nav.about": "পরিচয়", "nav.skills": "দক্ষতা", "nav.projects": "প্রজেক্ট", "nav.gallery": "গ্যালারি", "nav.contact": "যোগাযোগ",
    "hero.eyebrow": "👋 হ্যালো, আমি",
    "hero.name": "ইমরান রাফি",
    "hero.title": "Electronics & IoT Developer",
    "hero.lead": "আমি ইলেকট্রনিক্স ভালোবাসি — মাইক্রোকন্ট্রোলার, সেন্সর আর ওয়েব দিয়ে এমন জিনিস বানাই যা বাস্তবে কাজ করে। স্মার্ট IR রিমোট থেকে দোকানের POS সিস্টেম — আইডিয়া থেকে ব্যবহারযোগ্য প্রোডাক্ট, এটাই আমার কাজ।",
    "hero.cta1": "প্রজেক্ট দেখুন", "hero.cta2": "যোগাযোগ করুন",
    "hero.location": "বাংলাদেশ",
    "hero.s1": "ওপেন-সোর্স প্রজেক্ট", "hero.s2": "গ্যালারি ছবি", "hero.s3": "টেকনোলজি", "hero.badge": "কাজের জন্য উপলব্ধ",
    "hero.photoAlt": "ইমরান রাফি — অন্ধকারে নাটকীয় আলোয় সাইড প্রোফাইল",
    "about.title": "আমার সম্পর্কে",
    "about.sub": "ইলেকট্রনিক্স দিয়ে শুরু, ওয়েব দিয়ে শেষ — দুটোই আমার হাতের কাজ।",
    "about.p1": "আমি ইমরান রাফি, বাংলাদেশের একজন Electronics & IoT Developer। ESP8266, Arduino আর C/C++ দিয়ে আমি স্মার্ট হোম ডিভাইস, IR কন্ট্রোল সিস্টেম আর Wi-Fi টুল বানাই — আর TypeScript/JavaScript দিয়ে সেগুলোর জন্য সুন্দর, ব্যবহারযোগ্য ওয়েব ইন্টারফেস তৈরি করি।",
    "about.p2": "আমার বিশ্বাস, ভালো প্রজেক্ট মানে শুধু কোড নয় — সেটা বাস্তব সমস্যার সমাধান। তাই আমি স্থানীয় দোকানের জন্য POS ও ইনভেন্টরি সিস্টেম, ঘরের জন্য স্মার্ট IR রিমোট, আর ESP ডেভেলপারদের জন্য অনলাইন ফার্মওয়্যার কম্পাইলারের মতো কাজ করি।",
    "about.f1k": "নাম:", "about.f1v": "ইমরান রাফি (Imran Rafi)",
    "about.f2k": "পরিচয়:", "about.f2v": "Electronics & IoT Developer",
    "about.f3k": "অবস্থান:", "about.f3v": "বাংলাদেশ",
    "about.f4k": "আগ্রহ:", "about.f4v": "ESP8266, স্মার্ট হোম, IR কন্ট্রোল, ওয়েব অ্যাপ",
    "about.f5k": "GitHub:",
    "about.photoAlt": "ইমরান রাফি — বাইরে, প্যাটার্নের শার্ট পরে",
    "skills.title": "দক্ষতা",
    "skills.sub": "যেসব টেকনোলজি দিয়ে আমি নিয়মিত কাজ করি।",
    "skills.g1": "⚡ ইলেকট্রনিক্স ও এমবেডেড",
    "skills.g2": "💻 ওয়েব ও সফটওয়্যার",
    "skills.g3": "🛠️ টুলস",
    "projects.title": "প্রজেক্ট",
    "projects.sub": "আমার সেরা কাজগুলো — সবই ওপেন সোর্স, GitHub-এ দেখতে পারবেন।",
    "projects.p1": "ESP8266-ভিত্তিক ওপেন-সোর্স স্মার্ট ইনফ্রারেড কন্ট্রোল প্ল্যাটফর্ম — ফোনের ব্রাউজার থেকে টিভি, এসি, ফ্যান নিয়ন্ত্রণ করুন, কাস্টম রিমোট, IR লার্নিং আর ফার্মওয়্যার আপডেট সহ।",
    "projects.p2": "Macintosh BD ল্যাপটপ স্টোরের জন্য POS ও ইনভেন্টরি সিস্টেম — বিক্রি, সিরিয়াল-ভিত্তিক স্টক, কাস্টমার, সাপ্লায়ার, রিটার্ন, ওয়ারেন্টি আর রিপোর্ট — বাংলা/ইংরেজি সহ।",
    "projects.p3": "ESP8266 ও ESP32-এর জন্য ফ্রি, ওপেন-সোর্স অনলাইন ফার্মওয়্যার ডেভেলপমেন্ট প্ল্যাটফর্ম — ব্রাউজারেই কোড লিখুন, GitHub Actions দিয়ে কম্পাইল করুন, ফার্মওয়্যার ডাউনলোড করুন।",
    "projects.p4": "NodeMCU ESP8266-এ Wi-Fi FTP সার্ভার — USB ছাড়াই Wi-Fi দিয়ে ফাইল আপলোড/ডাউনলোড, SSD1306 OLED ডিসপ্লেতে স্ট্যাটাস।",
    "gallery.title": "গ্যালারি",
    "gallery.sub": "আমার কিছু মুহূর্ত — ছবিতে ক্লিক করলে বড় করে দেখতে পারবেন, কীবোর্ডের ← → দিয়ে পরের ছবিতে যান, Esc দিয়ে বন্ধ করুন।",
    "gallery.c1": "নাটকীয় আলোয় — প্রোফাইল ছবি",
    "gallery.c2": "বাইরে, প্যাটার্নের শার্টে",
    "gallery.c3": "বন্ধুর সাথে, বাইরে",
    "gallery.c4": "ছোট্ট একজনের সাথে",
    "gallery.c5": "সানগ্লাসে, ডোরাকাটা পোলোতে",
    "gallery.c6": "নদীর ধারে, বিকেলের আলোয়",
    "gallery.c7": "বন্ধুর সাথে নদীর ধারে",
    "gallery.c8": "গোলাপি পাঞ্জাবিতে, হাসিমুখে",
    "contact.title": "যোগাযোগ",
    "contact.sub": "প্রজেক্ট, সহযোগিতা বা যেকোনো প্রশ্ন — লিখুন, আমি উত্তর দেবো।",
    "contact.email": "ইমেইল",
    "contact.emailCta": "ইমেইল পাঠান →",
    "contact.fbCta": "Facebook-এ দেখুন →",
    "contact.ghCta": "GitHub প্রোফাইল →",
    "contact.igCta": "Instagram-এ দেখুন →",
    "contact.waCta": "WhatsApp-এ মেসেজ করুন →",
    "footer.note": "“আমি শুধু কোড লিখি না — বাস্তবে কাজ করে এমন জিনিস বানাই।”"
  },
  en: {
    "skip": "Skip to main content",
    "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects", "nav.gallery": "Gallery", "nav.contact": "Contact",
    "hero.eyebrow": "👋 Hello, I'm",
    "hero.name": "Imran Rafi",
    "hero.title": "Electronics & IoT Developer",
    "hero.lead": "I love electronics — I build real, working things with microcontrollers, sensors and the web. From smart IR remotes to a shop's POS system, I turn ideas into products you can actually use.",
    "hero.cta1": "See my projects", "hero.cta2": "Get in touch",
    "hero.location": "Bangladesh",
    "hero.s1": "Open-source projects", "hero.s2": "Gallery photos", "hero.s3": "Technologies", "hero.badge": "Available for work",
    "hero.photoAlt": "Imran Rafi — side profile in dramatic dark light",
    "about.title": "About Me",
    "about.sub": "Starting with electronics, finishing with the web — I do both.",
    "about.p1": "I'm Imran Rafi, an Electronics & IoT Developer from Bangladesh. With ESP8266, Arduino and C/C++ I build smart home devices, IR control systems and Wi-Fi tools — and with TypeScript/JavaScript I build the beautiful, usable web interfaces for them.",
    "about.p2": "I believe a good project is more than code — it solves a real problem. That's why I work on a POS & inventory system for a local shop, a smart IR remote for the home, and an online firmware compiler for ESP developers.",
    "about.f1k": "Name:", "about.f1v": "Imran Rafi",
    "about.f2k": "Title:", "about.f2v": "Electronics & IoT Developer",
    "about.f3k": "Location:", "about.f3v": "Bangladesh",
    "about.f4k": "Interests:", "about.f4v": "ESP8266, smart home, IR control, web apps",
    "about.f5k": "GitHub:",
    "about.photoAlt": "Imran Rafi — outdoors, wearing a patterned shirt",
    "skills.title": "Skills",
    "skills.sub": "The technologies I work with every day.",
    "skills.g1": "⚡ Electronics & Embedded",
    "skills.g2": "💻 Web & Software",
    "skills.g3": "🛠️ Tools",
    "projects.title": "Projects",
    "projects.sub": "My best work — all open source, see them on GitHub.",
    "projects.p1": "An open-source smart infrared control platform on ESP8266 — control your TV, AC and fan from your phone's browser, with custom remotes, IR learning and firmware updates.",
    "projects.p2": "POS & inventory system for the Macintosh BD laptop store — sales, serial-based stock, customers, suppliers, returns, warranty and reports — in Bengali and English.",
    "projects.p3": "A free, open-source online firmware development platform for ESP8266 and ESP32 — write code in the browser, compile with GitHub Actions, download the firmware.",
    "projects.p4": "A Wi-Fi FTP server on NodeMCU ESP8266 — upload and download files over Wi-Fi with no USB cable, with status on an SSD1306 OLED display.",
    "gallery.title": "Gallery",
    "gallery.sub": "A few moments of mine — click a photo to see it larger, use ← → on your keyboard to move, Esc to close.",
    "gallery.c1": "In dramatic light — profile photo",
    "gallery.c2": "Outdoors, in a patterned shirt",
    "gallery.c3": "With a friend, outdoors",
    "gallery.c4": "With a little one",
    "gallery.c5": "In sunglasses, striped polo",
    "gallery.c6": "By the river, in the afternoon light",
    "gallery.c7": "With a friend by the river",
    "gallery.c8": "In a pink kurta, smiling",
    "contact.title": "Contact",
    "contact.sub": "A project, a collaboration, or any question — write to me, I'll reply.",
    "contact.email": "Email",
    "contact.emailCta": "Send an email →",
    "contact.fbCta": "See on Facebook →",
    "contact.ghCta": "GitHub profile →",
    "contact.igCta": "See on Instagram →",
    "contact.waCta": "Message on WhatsApp →",
    "footer.note": "“I don't just write code — I build things that work in the real world.”"
  }
};

var PHOTOS = [
  { src: "assets/photo-01.jpg", altBn: "ইমরান রাফি — অন্ধকারে নাটকীয় আলোয়", altEn: "Imran Rafi — in dramatic dark light" },
  { src: "assets/photo-02.jpg", altBn: "ইমরান রাফি — বাইরে, প্যাটার্নের শার্ট পরে", altEn: "Imran Rafi — outdoors, in a patterned shirt" },
  { src: "assets/photo-03.jpg", altBn: "ইমরান রাফি বন্ধুর সাথে বাইরে", altEn: "Imran Rafi with a friend, outdoors" },
  { src: "assets/photo-04.jpg", altBn: "ইমরান রাফি একটি ছোট শিশুর সাথে", altEn: "Imran Rafi with a small child" },
  { src: "assets/photo-05.jpg", altBn: "ইমরান রাফি — সানগ্লাস পরে, ডোরাকাটা পোলো শার্টে", altEn: "Imran Rafi — in sunglasses, striped polo shirt" },
  { src: "assets/photo-06.jpg", altBn: "ইমরান রাফি — নদীর ধারে, চেক শার্ট পরে", altEn: "Imran Rafi — by the river, in a check shirt" },
  { src: "assets/photo-07.jpg", altBn: "ইমরান রাফি বন্ধুর সাথে নদীর ধারে", altEn: "Imran Rafi with a friend by the river" },
  { src: "assets/photo-08.jpg", altBn: "ইমরান রাফি — গোলাপি পাঞ্জাবি পরে, গাছের নিচে হাসিমুখে", altEn: "Imran Rafi — in a pink kurta, smiling under the trees" }
];

function currentLang() {
  try { return localStorage.getItem("imran-rafi-lang") || "bn"; } catch (e) { return "bn"; }
}

/* ---- Hidden admin overrides (localStorage preview) ----
   Admin panel (admin.html) saves edits here; the main site applies
   them on top of the built-in Bengali/English text. */
var ADMIN_OVERRIDES_KEY = "imran-rafi-admin-overrides";
function getAdminOverrides() {
  try {
    var raw = localStorage.getItem(ADMIN_OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
function adminOverrideText(lang, key) {
  var o = getAdminOverrides();
  if (!o || !o.bn) return null;
  if (lang !== "bn") return null;
  var v = o.bn[key];
  return (typeof v === "string" && v.length) ? v : null;
}
var ADMIN_LINK_MATCH = [
  { id: "email", test: function (h) { return h.indexOf("mailto:") === 0; } },
  { id: "facebook", test: function (h) { return h.indexOf("facebook.com") !== -1; } },
  { id: "instagram", test: function (h) { return h.indexOf("instagram.com") !== -1; } },
  { id: "whatsapp", test: function (h) { return h.indexOf("wa.me") !== -1; } },
  { id: "github", test: function (h) { return h === "https://github.com/ROVIXANE" || h === "https://github.com/ROVIXANE/"; } },
  { id: "project1", test: function (h) { return h.indexOf("ROVIXANE-IR") !== -1; } },
  { id: "project2", test: function (h) { return h.indexOf("macintosh-bd-pos") !== -1; } },
  { id: "project3", test: function (h) { return h.indexOf("rovixane-forge") !== -1; } },
  { id: "project4", test: function (h) { return h.indexOf("Esp8266-wifi-ftp-") !== -1; } }
];
function applyAdminOverrides(lang) {
  var o = getAdminOverrides();
  if (!o) return;
  if (o.theme) document.documentElement.setAttribute("data-theme", o.theme);
  // Bengali text overrides (applied after the i18n dict, only in bn)
  // Captions are the exception: the caption the user writes in the admin
  // panel is shown in BOTH languages, in the grid and in the lightbox.
  // A caption can also be hidden per photo (admin: "ক্যাপশন লুকান").
  if (o.bn) {
    document.querySelectorAll("#galleryGrid figcaption").forEach(function (el, i) {
      var v = o.bn["gallery.c" + (i + 1)];
      if (typeof v === "string" && v.length) el.textContent = v;
    });
  }
  if (o.captionHidden) {
    document.querySelectorAll("#galleryGrid figcaption").forEach(function (el, i) {
      var hidden = !!o.captionHidden[String(i + 1)];
      el.classList.toggle("caption-hidden", hidden);
      el.style.display = hidden ? "none" : "";
    });
  }
  if (lang === "bn" && o.bn) {
    Object.keys(o.bn).forEach(function (k) {
      var v = o.bn[k];
      if (typeof v !== "string" || !v.length) return;
      if (k.indexOf("gallery.c") === 0) return; // captions handled above, both languages
      document.querySelectorAll('[data-i18n="' + k + '"]').forEach(function (el) { el.textContent = v; });
    });
  }
  // Link overrides (both languages)
  if (o.links) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      ADMIN_LINK_MATCH.forEach(function (m) {
        if (m.test(h) && o.links[m.id]) {
          if (m.id === "email") {
            a.setAttribute("href", "mailto:" + o.links.email);
            if (a.textContent.trim() === "" || a.textContent.indexOf("@") !== -1) a.textContent = o.links.email;
          } else {
            a.setAttribute("href", o.links[m.id]);
          }
        }
      });
    });
    // Visible email text in the contact card
    if (o.links.email) {
      document.querySelectorAll(".contact-card p").forEach(function (p) {
        if (p.textContent.indexOf("@") !== -1) p.textContent = o.links.email;
      });
    }
    if (o.links.whatsapp) {
      document.querySelectorAll(".contact-card p").forEach(function (p) {
        if (/^0\d{10}$/.test(p.textContent.trim())) {
          var m = o.links.whatsapp.match(/(\d{10,})$/);
          if (m) p.textContent = "0" + m[1].slice(-10);
        }
      });
    }
  }
  // Photo overrides (both languages) — keyed by file, e.g. assets/photo-01.jpg
  if (o.photos) {
    Object.keys(o.photos).forEach(function (file) {
      var src = o.photos[file];
      if (typeof src !== "string" || !src.length) return;
      document.querySelectorAll('img[src="' + file + '"]').forEach(function (img) { img.src = src; });
      PHOTOS.forEach(function (p) { if (p.src === file) p.src = src; });
      var lb = document.getElementById("lbImg");
      if (lb && lb.getAttribute("src") === file) lb.src = src;
    });
  }
}

function applyLang(lang) {
  var dict = I18N[lang] || I18N.bn;
  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-lang", lang);
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    // Gallery captions are NOT translated: the caption written in the
    // admin panel (or in index.html) is the caption shown, in both languages.
    if (el.tagName === "FIGCAPTION") return;
    var k = el.getAttribute("data-i18n");
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    var k = el.getAttribute("data-i18n-alt");
    if (dict[k] !== undefined) el.setAttribute("alt", dict[k]);
  });
  applyAdminOverrides(lang);
  var btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "bn" ? "English" : "বাংলা";
  try { localStorage.setItem("imran-rafi-lang", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", function () {
  applyTheme();
  var lang = currentLang();
  if (lang !== "bn" && lang !== "en") lang = "bn";
  applyLang(lang);

  document.getElementById("langToggle").addEventListener("click", function () {
    applyLang(currentLang() === "bn" ? "en" : "bn");
  });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "✕" : "☰";
    });
    mainNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  // Header shadow + scroll progress + back-to-top + hero parallax
  var header = document.querySelector("header");
  var progress = document.getElementById("scrollProgress");
  var toTop = document.getElementById("toTop");
  var heroImg = document.querySelector(".hero-photo img");
  var finePointer2 = window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var reduced2 = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) : 0;
    if (progress) progress.style.transform = "scaleX(" + p + ")";
    if (toTop) toTop.classList.toggle("show", h.scrollTop > 600);
    if (heroImg && finePointer2 && !reduced2 && window.scrollY < window.innerHeight) {
      heroImg.style.setProperty("--py", Math.min(window.scrollY * 0.08, 60) + "px");
    }
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(onScroll); }, { passive: true }); onScroll();
  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced2 ? "auto" : "smooth" });
  });

  // Marquee: duplicate track for a seamless loop
  var mt = document.getElementById("marqueeTrack");
  if (mt) mt.innerHTML += mt.innerHTML;

  // Animated counters
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var start = null, dur = 1200;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".count");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else { counters.forEach(animateCount); }

  // Cursor glow + hero parallax + card tilt (fine pointers only)
  var finePointer = window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (finePointer && !reduced) {
    var glow = document.getElementById("glow");
    document.addEventListener("mousemove", function (e) {
      if (glow) { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }
    }, { passive: true });
    var heroPhoto = document.getElementById("heroPhoto");
    if (heroPhoto) {
      heroPhoto.addEventListener("mousemove", function (e) {
        var r = heroPhoto.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        heroPhoto.style.transform = "perspective(900px) rotateY(" + (x * 6) + "deg) rotateX(" + (-y * 6) + "deg)";
      });
      heroPhoto.addEventListener("mouseleave", function () { heroPhoto.style.transform = ""; });
    }
    document.querySelectorAll(".project").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
    document.querySelectorAll(".skill-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    });
  }

  // Directional scroll reveals: headings fade up, skill/project cards
  // slide in from alternating sides, gallery + contact cards zoom in,
  // about photo slides left / about text slides right, stats + marquee
  // fade in softly as they enter view.
  var revealEls = [];
  document.querySelectorAll("section h2, .section-sub").forEach(function (el) { el.classList.add("reveal"); revealEls.push(el); });
  document.querySelectorAll(".skill-card").forEach(function (el, i) { el.classList.add(i % 2 ? "reveal-right" : "reveal-left"); el.style.transitionDelay = (i * 90) + "ms"; revealEls.push(el); });
  document.querySelectorAll(".project").forEach(function (el, i) { el.classList.add(i % 2 ? "reveal-right" : "reveal-left"); el.style.transitionDelay = (i * 90) + "ms"; revealEls.push(el); });
  document.querySelectorAll(".gallery figure").forEach(function (el, i) { el.classList.add("reveal-zoom"); el.style.transitionDelay = ((i % 4) * 100) + "ms"; revealEls.push(el); });
  document.querySelectorAll(".contact-card").forEach(function (el, i) { el.classList.add("reveal-zoom"); el.style.transitionDelay = ((i % 4) * 90) + "ms"; revealEls.push(el); });
  var aboutPhoto = document.querySelector(".about-photo");
  if (aboutPhoto) { aboutPhoto.classList.add("reveal-left"); revealEls.push(aboutPhoto); }
  var aboutText = document.querySelector(".about-grid > div:last-child");
  if (aboutText) { aboutText.classList.add("reveal-right"); revealEls.push(aboutText); }
  var statsBox = document.querySelector(".stats");
  if (statsBox) { statsBox.classList.add("reveal-zoom"); revealEls.push(statsBox); }
  var marqueeEl = document.querySelector(".marquee");
  if (marqueeEl) { marqueeEl.classList.add("reveal"); revealEls.push(marqueeEl); }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Lightbox
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var idx = 0, lastFocus = null;

  function captionFor(i) {
    // A hidden caption stays hidden in the lightbox too.
    var caps = document.querySelectorAll("#galleryGrid figcaption");
    if (caps[i] && caps[i].classList.contains("caption-hidden")) return "";
    // The caption shown under the photo in the grid is the source of truth —
    // it already includes any admin override, in both languages.
    if (caps[i] && caps[i].textContent.trim()) return caps[i].textContent.trim();
    var ov = adminOverrideText(currentLang(), "gallery.c" + (i + 1));
    if (ov) return ov;
    var dict = I18N[currentLang()] || I18N.bn;
    return dict["gallery.c" + (i + 1)] || "";
  }
  function show(i) {
    idx = (i + PHOTOS.length) % PHOTOS.length;
    var p = PHOTOS[idx];
    lbImg.src = p.src;
    lbImg.alt = currentLang() === "en" ? p.altEn : p.altBn;
    var cap = captionFor(idx);
    lbCaption.textContent = (idx + 1) + " / " + PHOTOS.length + (cap ? " — " + cap : "");
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Gallery triple-click: a single click opens the lightbox, but three
  // clicks on the SAME photo open the admin prompt instead. Clicks are
  // counted wherever they land — on the gallery button or anywhere inside
  // the lightbox (photo, caption, backdrop) — and the counter resets
  // after 900ms without a click, or when a different photo is clicked, so
  // normal browsing never triggers it.
  var galClicks = 0, galTimer = null, galReset = null, galPending = -1;
  function galCount(i) {
    if (i !== galPending) { galClicks = 0; galPending = i; }
    galClicks++;
    if (galReset) clearTimeout(galReset);
    galReset = setTimeout(function () { galClicks = 0; galPending = -1; }, 900);
    if (galClicks >= 3) {
      galClicks = 0;
      if (galTimer) { clearTimeout(galTimer); galTimer = null; }
      if (galReset) { clearTimeout(galReset); galReset = null; }
      if (lb.classList.contains("open")) close();
      showAdminPrompt();
      return true;
    }
    return false;
  }
  document.querySelectorAll("#galleryGrid button").forEach(function (b) {
    b.addEventListener("click", function () {
      var i = parseInt(b.getAttribute("data-index"), 10);
      if (galCount(i)) return;
      if (galTimer) clearTimeout(galTimer);
      galTimer = setTimeout(function () { galTimer = null; open(galPending); }, 280);
    });
  });
  // Any click inside the lightbox that is not on a control button counts
  // toward the triple-click on the photo currently shown.
  lb.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("button")) return;
    if (galCount(idx)) return;
    if (e.target === lb) close();
  });
  document.getElementById("lbClose").addEventListener("click", close);
  document.getElementById("lbPrev").addEventListener("click", function () { show(idx - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { show(idx + 1); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  // Secret entry: triple-click the hero or about photo to open the admin
  // password prompt. (Gallery photos have their own triple-click handler
  // above, because a single click there opens the lightbox.)
  function wireTripleClick(el) {
    var count = 0, timer = null;
    el.addEventListener("click", function () {
      count++;
      if (count >= 3) {
        count = 0;
        if (timer) clearTimeout(timer);
        if (lb.classList.contains("open")) close();
        showAdminPrompt();
      } else {
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () { count = 0; }, 700);
      }
    });
  }
  document.querySelectorAll(".hero-photo, .about-photo").forEach(wireTripleClick);

  // Hidden entry: Ctrl+Shift+A (or Cmd+Shift+A) opens a password prompt.
  // No visible link to the panel exists anywhere on this page.
  var ADMIN_PASS = "7344";
  var ADMIN_LOCK_KEY = "imran-rafi-admin-lock";
  function adminLockedUntil() {
    try { return parseInt(localStorage.getItem(ADMIN_LOCK_KEY) || "0", 10) || 0; } catch (e) { return 0; }
  }
  function showAdminPrompt() {
    if (document.getElementById("adminPrompt")) return;
    var overlay = document.createElement("div");
    overlay.id = "adminPrompt";
    overlay.style.cssText = "position:fixed;inset:0;background:rgba(43,33,24,.72);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px";
    overlay.innerHTML = '<div style="background:#fffdf7;border:1px solid #e6d9bf;border-radius:20px;padding:28px;max-width:360px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.35)">' +
      '<h3 style="margin:0 0 6px;font-family:serif">পাসওয়ার্ড দিন</h3>' +
      '<p style="margin:0 0 16px;color:#6f5f4c;font-size:15px">এই পাতাটি শুধুমাত্র সাইটের মালিকের জন্য।</p>' +
      '<input id="adminPassInput" type="password" inputmode="numeric" autocomplete="off" placeholder="••••" style="width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid #e6d9bf;border-radius:12px;font-size:18px;letter-spacing:6px;text-align:center">' +
      '<p id="adminPassErr" style="color:#b91c1c;font-size:14px;min-height:20px;margin:8px 0 0"></p>' +
      '<div style="display:flex;gap:10px;margin-top:12px"><button id="adminPassGo" type="button" style="flex:1;padding:12px;border:0;border-radius:999px;background:#c2410c;color:#fff;font-weight:700;cursor:pointer">খুলুন</button>' +
      '<button id="adminPassCancel" type="button" style="flex:1;padding:12px;border:1px solid #e6d9bf;border-radius:999px;background:#fffdf7;cursor:pointer">বাতিল</button></div></div>';
    document.body.appendChild(overlay);
    var input = document.getElementById("adminPassInput");
    var err = document.getElementById("adminPassErr");
    var tries = 0;
    function attempt() {
      var now = Date.now();
      if (now < adminLockedUntil()) {
        err.textContent = "অনেকবার ভুল হয়েছে। ৬০ সেকেন্ড পরে আবার চেষ্টা করুন।";
        return;
      }
      if (input.value === ADMIN_PASS) {
        try { sessionStorage.setItem("imran-rafi-admin-unlocked", "1"); } catch (e) {}
        window.location.href = "admin.html";
      } else {
        tries++;
        input.value = "";
        if (tries >= 3) {
          try { localStorage.setItem(ADMIN_LOCK_KEY, String(Date.now() + 60000)); } catch (e) {}
          err.textContent = "৩ বার ভুল হয়েছে। ৬০ সেকেন্ডের জন্য বন্ধ।";
        } else {
          err.textContent = "ভুল পাসওয়ার্ড। আর " + (3 - tries) + " বার চেষ্টা করতে পারবেন।";
        }
        input.focus();
      }
    }
    document.getElementById("adminPassGo").addEventListener("click", attempt);
    document.getElementById("adminPassCancel").addEventListener("click", function () { overlay.remove(); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) overlay.remove(); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") attempt(); if (e.key === "Escape") overlay.remove(); });
    input.focus();
  }
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
      e.preventDefault();
      showAdminPrompt();
    }
  });
});
