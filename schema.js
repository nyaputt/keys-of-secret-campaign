/* =========================================================
   DAFTAR SEMUA PENGATURAN (dipakai oleh halaman & dashboard)
   Tidak perlu diedit. Nilai di sini = desain awal.
   ========================================================= */
window.KOS_SCHEMA = [
  { group: "Teks", items: [
    { key: "pageTitle",  label: "Judul tab browser", type: "text", def: "The Keys of Secret | Klamby" },
    { key: "brand",      label: "Nama brand (atas)", type: "text", def: "KLAMBY", hint: "Tidak tampil kalau Logo brand diisi di bagian Gambar." },
    { key: "title",      label: "Judul besar, baris 1", type: "text", def: "The Keys of" },
    { key: "titleEm",    label: "Judul besar, kata terakhir", type: "text", def: "Secret" },
    { key: "boardTitle", label: "Judul papan angka", type: "text", def: "Joined the 799K Campaign" },
    { key: "note",       label: "Catatan di bawah papan", type: "textarea", def: "Note: Data di-update H+1. Jika weekend, data di-update di hari Senin." },
    { key: "emptyText",  label: "Teks kalau belum ada angka", type: "text", def: "Belum ada data." },
    { key: "monthLang",  label: "Bahasa nama bulan", type: "select", def: "en", options: [["en", "Inggris (MAY 2026)"], ["id", "Indonesia (MEI 2026)"]] },
    { key: "showMonths", label: "Bulan yang ditampilkan di papan", type: "select", def: "latest", options: [["latest", "Hanya bulan terbaru"], ["all", "Semua bulan berjajar"]] },
    { key: "numberFormat", label: "Format angka", type: "select", def: "en", options: [["en", "1,234 (koma)"], ["id", "1.234 (titik)"]] }
  ]},
  { group: "Warna", items: [
    { key: "color_bg1",   label: "Latar (warna dasar)", type: "color", def: "#533542" },
    { key: "color_bg2",   label: "Latar (cahaya di atas)", type: "color", def: "#7B4E62" },
    { key: "color_outer", label: "Pinggir layar (di luar kanvas)", type: "color", def: "#2B1A23" },
    { key: "color_gold",  label: "Warna utama (brand, judul, label bulan, mahkota)", type: "color", def: "#D4C9B5" },
    { key: "color_cream", label: "Warna terang", type: "color", def: "#F6F1DE" },
    { key: "color_shine", label: "Kilau (efek berkilat)", type: "color", def: "#FFFDF4" },
    { key: "color_rose",  label: "Aksen angka & cahaya", type: "color", def: "#B88099" },
    { key: "color_line",  label: "Garis & bingkai papan", type: "color", def: "#B57F9C" },
    { key: "color_card",  label: "Isi papan angka", type: "color", def: "#3C1E2D" },
    { key: "card_opacity", label: "Ketebalan isi papan (%)", type: "range", def: "30", min: 0, max: 100 },
    { key: "color_note",  label: "Teks catatan", type: "color", def: "#FFFFFF" },
    { key: "color_key1",  label: "Kunci: kilau", type: "color", def: "#FFFDF4" },
    { key: "color_key2",  label: "Kunci: tengah", type: "color", def: "#F6F1DE" },
    { key: "color_key3",  label: "Kunci: bawah", type: "color", def: "#E4DAC4" },
    { key: "color_keyshade", label: "Kunci: bayangan ukiran", type: "color", def: "#A8987C" }
  ]},
  { group: "Font", items: [
    { key: "font_brand",  label: "Font nama brand", type: "font", def: "Sora" },
    { key: "font_title",  label: "Font judul besar & judul papan", type: "font", def: "Sora" },
    { key: "font_number", label: "Font angka & label bulan", type: "font", def: "Sora" },
    { key: "font_body",   label: "Font catatan & teks kecil", type: "font", def: "Plus Jakarta Sans" }
  ]},
  { group: "Ukuran", items: [
    { key: "size_brand",  label: "Nama brand / logo (px)", type: "number", def: "34", min: 12, max: 120 },
    { key: "size_title",  label: "Judul besar (px)", type: "number", def: "66", min: 20, max: 160 },
    { key: "size_board",  label: "Judul papan (px)", type: "number", def: "38", min: 14, max: 100 },
    { key: "size_key",    label: "Tinggi gambar kunci (px)", type: "number", def: "230", min: 60, max: 420 },
    { key: "size_number", label: "Besar angka (%)", type: "number", def: "100", min: 40, max: 160, hint: "100 = otomatis menyesuaikan jumlah bulan." },
    { key: "size_label",  label: "Label bulan (px)", type: "number", def: "16", min: 10, max: 40 }
  ]},
  { group: "Gambar", items: [
    { key: "img_logo",   label: "Logo brand (ganti teks KLAMBY)", type: "image", def: "", hint: "Kosong = pakai teks nama brand. PNG transparan paling bagus." },
    { key: "img_key",    label: "Gambar kunci", type: "image", def: "", hint: "Kosong = kunci emas bawaan (warnanya bisa diatur di bagian Warna)." },
    { key: "img_floral", label: "Ornamen bunga kiri & kanan", type: "image", def: "assets/floral.webp", hint: "Gambar tegak (portrait). Otomatis diulang dari atas ke bawah." },
    { key: "img_bg",     label: "Gambar latar", type: "image", def: "", hint: "Kosong = gradasi warna latar. Ukuran ideal 1920 × 810." },
    { key: "favicon",    label: "Ikon tab browser (favicon)", type: "image", def: "", hint: "Gambar persegi, misalnya 256 × 256." }
  ]},
  { group: "Tampilkan / sembunyikan", items: [
    { key: "show_brand",  label: "Nama brand / logo", type: "toggle", def: "1" },
    { key: "show_key",    label: "Gambar kunci", type: "toggle", def: "1" },
    { key: "show_title",  label: "Judul besar", type: "toggle", def: "1" },
    { key: "show_floral", label: "Ornamen bunga", type: "toggle", def: "1" },
    { key: "show_crown",  label: "Mahkota di atas angka", type: "toggle", def: "1" },
    { key: "show_note",   label: "Catatan di bawah papan", type: "toggle", def: "1" },
    { key: "show_anim",   label: "Animasi (kilau, kunci melayang)", type: "toggle", def: "1" }
  ]}
];
window.KOS_DEFAULTS = (function () {
  var d = {};
  window.KOS_SCHEMA.forEach(function (g) { g.items.forEach(function (it) { d[it.key] = it.def; }); });
  return d;
})();
