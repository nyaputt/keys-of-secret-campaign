/* =========================================================
   THE KEYS OF SECRET — mesin halaman.
   Membaca pengaturan & angka dari Apps Script (diisi lewat admin.html),
   lalu menerapkan warna, font, ukuran, gambar, teks dan angka.
   Tidak perlu diedit.
   ========================================================= */
(function () {
  "use strict";
  var CFG = window.KOS_CONFIG || {};
  var DEF = window.KOS_DEFAULTS || {};
  var root = document.documentElement;
  var CACHE = "kos-site-v1";
  var PREVIEW = /[?&]preview=1/.test(location.search);
  var theme = {}, days = {}, previewLock = false, lastJson = "";

  /* ---------- link Apps Script: dicek supaya salah tempel langsung ketahuan ---------- */
  function scriptUrl() {
    var u = String(CFG.scriptUrl || "").trim();
    if (!u) return "";
    if (!/^https:\/\/script\.google(usercontent)?\.com\/.+\/exec$/.test(u) || /[…\s]|\.\.\./.test(u)) {
      console.warn("[Keys of Secret] Link di config.js tidak valid. Harus diawali https://script.google.com/macros/s/ dan diakhiri /exec. Sekarang: " + u);
      return "";
    }
    return u;
  }
  window.KOS_scriptUrlCheck = function () { return { raw: String(CFG.scriptUrl || "").trim(), ok: !!scriptUrl() }; };

  /* ---------- helper ---------- */
  function val(k) { var v = theme[k]; return v != null && String(v).trim() !== "" ? String(v) : (DEF[k] == null ? "" : String(DEF[k])); }
  function rgb(h) {
    h = String(h || "").trim().replace("#", "");
    if (h.length === 3) h = h.replace(/./g, "$&$&");
    return /^[0-9a-f]{6}$/i.test(h) ? [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)] : null;
  }
  function color(k) { return rgb(val(k)) ? "#" + val(k).replace("#", "") : String(DEF[k]); }
  function rgba(k, a) { var c = rgb(color(k)); return "rgba(" + c.join(",") + "," + a + ")"; }
  function num(k, min, max) { var n = parseFloat(val(k)); if (isNaN(n)) n = parseFloat(DEF[k]); return Math.min(max, Math.max(min, n)); }
  function on(k) { return !/^(0|no|tidak|false|off)$/i.test(val(k)); }
  function cssUrl(u) { return 'url("' + String(u).replace(/["\\\n]/g, "") + '")'; }
  // link berbagi Google Drive → link gambar langsung
  function imageUrl(v) {
    v = String(v || "").trim();
    if (v.toLowerCase() === "none") return "";
    var m = v.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/);
    return m ? "https://lh3.googleusercontent.com/d/" + m[1] : v;
  }

  /* ---------- font: nama Google Font, atau file .woff2/.ttf/.otf ---------- */
  var loaded = { "Sora": 1, "Plus Jakarta Sans": 1 };
  function font(k) {
    var v = val(k).trim(), fb = "system-ui, sans-serif";
    if (/\.(woff2?|ttf|otf)(\?.*)?$/i.test(v)) {
      var fam = "KOS " + k, id = "kos-ff-" + k;
      var el = document.getElementById(id) || document.head.appendChild(Object.assign(document.createElement("style"), { id: id }));
      el.textContent = '@font-face{font-family:"' + fam + '";src:' + cssUrl(v) + ';font-display:swap;font-weight:100 900}';
      return '"' + fam + '", ' + fb;
    }
    var name = v.replace(/["<>;{}\\]/g, "");
    if (!loaded[name]) {
      loaded[name] = 1;
      var fam2 = encodeURIComponent(name).replace(/%20/g, "+");
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=" + fam2 + ":wght@400;500;600;700&display=swap";
      l.onerror = function () { l.onerror = null; l.href = "https://fonts.googleapis.com/css2?family=" + fam2 + "&display=swap"; };
      document.head.appendChild(l);
    }
    return '"' + name + '", ' + fb;
  }

  /* ---------- terapkan pengaturan ---------- */
  var vars = document.head.appendChild(Object.assign(document.createElement("style"), { id: "kos-vars" }));
  var floralRatio = { src: "", r: 2493 / 900 };

  function applyTheme() {
    var c = [];
    c.push("--b1:" + color("color_bg1"), "--b2:" + color("color_bg2"), "--outer:" + color("color_outer"),
      "--gold:" + color("color_gold"), "--cream:" + color("color_cream"), "--shine:" + color("color_shine"),
      "--rose:" + color("color_rose"), "--note:" + color("color_note"),
      "--line:" + rgba("color_line", .6), "--card:" + rgba("color_card", num("card_opacity", 0, 100) / 100),
      "--key1:" + color("color_key1"), "--key2:" + color("color_key2"), "--key3:" + color("color_key3"), "--keyshade:" + color("color_keyshade"),
      "--glow-rose:" + rgba("color_rose", .25), "--glow-rose2:" + rgba("color_rose", .35), "--glow-cream:" + rgba("color_cream", .6),
      "--font-brand:" + font("font_brand"), "--font-title:" + font("font_title"),
      "--font-number:" + font("font_number"), "--font-body:" + font("font_body"),
      "--size-brand:" + num("size_brand", 12, 120) + "px", "--size-title:" + num("size_title", 20, 160) + "px",
      "--size-board:" + num("size_board", 14, 100) + "px", "--size-key:" + num("size_key", 60, 420) + "px",
      "--size-label:" + num("size_label", 10, 40) + "px");
    var fl = imageUrl(val("img_floral")), bg = imageUrl(val("img_bg"));
    c.push("--fl:" + (fl ? cssUrl(fl) : "none"), "--bg-image:" + (bg ? cssUrl(bg) : "none"));
    vars.textContent = ":root{" + c.join(";") + "}";

    // teks
    document.querySelectorAll("[data-text]").forEach(function (el) {
      var t = val(el.getAttribute("data-text"));
      if (el.textContent !== t) el.textContent = t;
    });
    document.title = val("pageTitle");

    // gambar
    var b = document.body;
    var logo = imageUrl(val("img_logo")), keyImg = imageUrl(val("img_key")), fav = imageUrl(val("favicon"));
    setImg("brandLogo", logo); b.classList.toggle("has-logo", !!logo);
    setImg("keyImg", keyImg); b.classList.toggle("has-keyimg", !!keyImg);
    var fi = document.getElementById("favicon"); if (fi) fi.href = fav || "data:,";
    var lg = document.getElementById("brandLogo"); if (lg) lg.alt = val("brand");

    // saklar
    [["floral", "show_floral"], ["key", "show_key"], ["crown", "show_crown"], ["note", "show_note"],
     ["brand", "show_brand"], ["title", "show_title"], ["anim", "show_anim"]].forEach(function (p) {
      b.classList.toggle("no-" + p[0], !on(p[1]));
    });

    // perbandingan tinggi/lebar ornamen bunga (supaya gambar baru tidak gepeng)
    if (fl && fl !== floralRatio.src) {
      floralRatio.src = fl;
      var im = new Image();
      im.onload = function () { if (im.naturalWidth) { floralRatio.r = im.naturalHeight / im.naturalWidth; layout(); } };
      im.src = fl;
    }
    layout();
    render();
  }
  function setImg(id, src) {
    var el = document.getElementById(id);
    if (el && src && el.getAttribute("src") !== src) el.src = src;
    if (el && !src) el.removeAttribute("src");
  }

  /* ---------- angka per bulan ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function label(k) {
    var p = k.split("-").map(Number);
    return new Date(p[0], p[1] - 1, 1).toLocaleDateString(val("monthLang") === "id" ? "id-ID" : "en-GB", { month: "short", year: "numeric" }).replace(".", "").toUpperCase();
  }
  function fmt(n) { return Number(n).toLocaleString(val("numberFormat") === "id" ? "id-ID" : "en-US"); }
  var CROWN = '<svg class="cr" viewBox="0 0 34 26" fill="currentColor" aria-hidden="true"><path d="M3 22L1 7l8 7 8-11 8 11 8-7-2 15z"/><path d="M4 25h26" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="1" cy="6" r="1.8"/><circle cx="17" cy="2.5" r="1.8"/><circle cx="33" cy="6" r="1.8"/></svg>';
  function render() {
    var c = document.getElementById("chart"); if (!c) return;
    var M = {};
    Object.keys(days || {}).forEach(function (k) {
      if (!/^\d{4}-\d{2}/.test(k)) return;
      var m = k.slice(0, 7); M[m] = (M[m] || 0) + (+days[k] || 0);
    });
    var ks = Object.keys(M).sort();
    if (val("showMonths") !== "all" && ks.length > 1) ks = ks.slice(-1);   // default: hanya bulan terbaru
    var base = ks.length <= 1 ? 170 : ks.length == 2 ? 120 : ks.length == 3 ? 96 : 76;
    c.style.setProperty("--nf", Math.round(base * num("size_number", 40, 160) / 100) + "px");
    c.innerHTML = ks.length
      ? ks.map(function (k) { return '<div class="n">' + CROWN + "<b>" + esc(fmt(M[k])) + "</b><span>" + esc(label(k)) + "</span></div>"; }).join("")
      : '<div class="empty">' + esc(val("emptyText")) + "</div>";
    shrink();
  }
  // angka yang terlalu lebar (mis. di HP) dikecilkan sampai muat di papan
  function shrink() {
    var c = document.getElementById("chart"); if (!c) return;
    c.querySelectorAll(".n b").forEach(function (b) {
      b.style.fontSize = "";
      var room = c.clientWidth - 8, w = b.scrollWidth;
      if (room > 0 && w > room) b.style.fontSize = (parseFloat(getComputedStyle(b).fontSize) * room / w).toFixed(1) + "px";
    });
  }

  /* ---------- penuh layar + skala isi (--k) + ornamen bunga ---------- */
  var mobile = false;
  function fit() {
    var W = innerWidth, H = innerHeight;
    mobile = W < 900 || W / H < 1.15;
    var k = mobile ? Math.min(.95, Math.max(.5, W / 640)) : Math.min(W / 1780, H / 780);
    root.style.setProperty("--k", k.toFixed(4));
    if (document.body) document.body.classList.toggle("mobile", mobile);
    layout(); shrink();
  }
  function layout() {
    var st = document.getElementById("stage"); if (!st) return;
    var W = innerWidth, Hs = Math.max(st.offsetHeight, innerHeight), SH = floralRatio.r || 2.77, n, w;
    if (mobile) { w = Math.max(44, W * .15); n = Math.ceil(Hs / (SH * w)); }
    else {
      var wT = Math.min(300, Math.max(110, W * .152));
      n = Math.max(1, Math.round(Hs / (SH * wT))); w = Hs / (n * SH);
      if (w > wT * 1.15) { w = wT; n = Math.ceil(Hs / (SH * w)); }
    }
    root.style.setProperty("--fl-ratio", "1/" + SH);
    root.style.setProperty("--fcw", w.toFixed(1) + "px");
    document.querySelectorAll(".fc").forEach(function (c) { if (c.children.length != n) c.innerHTML = new Array(n + 1).join("<i></i>"); });
  }
  var tm; addEventListener("resize", function () { clearTimeout(tm); tm = setTimeout(fit, 60); });
  if (window.ResizeObserver) document.addEventListener("DOMContentLoaded", function () {
    var st = document.getElementById("stage"), lastH = 0;
    if (st) new ResizeObserver(function () { if (Math.abs(st.offsetHeight - lastH) > 2) { lastH = st.offsetHeight; layout(); } }).observe(st);
  });

  /* ---------- ambil data ---------- */
  function use(j, fromNet) {
    if (!j || typeof j !== "object") return;
    var s = JSON.stringify({ t: j.theme || {}, d: j.days || {} });
    if (s === lastJson) return;
    lastJson = s;
    theme = j.theme || {}; days = j.days || {};
    if (fromNet) try { localStorage.setItem(CACHE, s); } catch (e) {}
    applyTheme();
  }
  var jn = 0;
  function jsonp(url) {
    return new Promise(function (res, rej) {
      var name = "__kos" + (++jn) + "_" + Date.now(), s = document.createElement("script");
      var t = setTimeout(function () { done(); rej(new Error("timeout")); }, 20000);
      function done() { clearTimeout(t); try { delete window[name]; } catch (e) { window[name] = undefined; } s.remove(); }
      window[name] = function (j) { done(); res(j); };
      s.onerror = function () { done(); rej(new Error("gagal dimuat")); };
      s.src = url + (url.indexOf("?") > -1 ? "&" : "?") + "callback=" + name;
      document.head.appendChild(s);
    });
  }
  function load() {
    if (previewLock) return;
    var u = scriptUrl();
    if (u) {
      var full = u + "?_=" + Date.now();
      fetch(full, { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .catch(function () { return jsonp(full); })      // diblokir browser → muat sebagai script
        .then(function (j) { if (!previewLock && j && j.ok !== false) use(j, true); })
        .catch(function (e) { console.warn("[Keys of Secret] Apps Script tidak bisa dibaca:", e.message); });
    } else {
      // tanpa Apps Script: angka dari data.json di folder yang sama
      fetch("data.json?_=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (!previewLock && j) use({ theme: j.theme || {}, days: j.days || {} }, false); })
        .catch(function () {});
    }
  }

  /* ---------- preview langsung dari admin.html ---------- */
  addEventListener("message", function (e) {
    if (e.source !== window.parent || !e.data || e.data.type !== "kos-preview") return;
    previewLock = true;
    theme = e.data.theme || {}; days = e.data.days || {}; lastJson = "";
    applyTheme();
  });

  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function () { shrink(); });

  /* ---------- mulai ---------- */
  fit();
  if (!PREVIEW) {
    try { var c = JSON.parse(localStorage.getItem(CACHE) || "null"); if (c) { lastJson = JSON.stringify(c); theme = c.t || {}; days = c.d || {}; } } catch (e) {}
  }
  applyTheme();
  if (PREVIEW) { try { parent.postMessage({ type: "kos-ready" }, "*"); } catch (e) {} }
  else { load(); setInterval(function () { if (!document.hidden) load(); }, 60000); }
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) document.querySelectorAll("svg").forEach(function (s) { s.pauseAnimations && s.pauseAnimations(); });
})();
