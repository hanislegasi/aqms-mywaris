// =====================================================================
// PWA: daftar service worker & sokongan butang "Pasang App"
// Elemen dengan atribut data-pasang-app akan dipaparkan bila boleh dipasang.
// =====================================================================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((e) => console.warn("Service worker gagal:", e));
  });
}

let promptPasang = null;
const sudahDipasang = () =>
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const iOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

function paparButang() {
  document.querySelectorAll("[data-pasang-app]:not(.pasang-pil)").forEach((el) => {
    const boleh = !sudahDipasang() && (promptPasang || iOS);
    el.classList.toggle("hidden", !boleh);
    if (boleh && !el.classList.contains("block")) el.classList.add("flex");
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  promptPasang = e;
  paparButang();
});
window.addEventListener("appinstalled", () => { promptPasang = null; paparButang(); });

document.addEventListener("click", async (e) => {
  const butang = e.target.closest("[data-pasang-app]");
  if (!butang) return;
  e.preventDefault();
  if (promptPasang) {
    promptPasang.prompt();
    await promptPasang.userChoice;
    promptPasang = null;
    paparButang();
    paparTerapung();
  } else if (iOS) {
    alert('Untuk pasang di iPhone/iPad: tekan butang Kongsi (kotak dengan anak panah ke atas) di Safari, kemudian pilih "Tambah ke Skrin Utama".');
  }
});

// ---------- Butang terapung "Pasang App" (telefon sahaja) ----------
const KUNCI_TUTUP = "aqmsPasangDitutup";
function ditutupBaruIni() {
  try { return Date.now() - Number(localStorage.getItem(KUNCI_TUTUP) || 0) < 3 * 86400000; } catch (e) { return false; }
}
function binaTerapung() {
  if (document.getElementById("pasangTerapung")) return;
  const el = document.createElement("div");
  el.id = "pasangTerapung";
  el.className = "hidden";
  el.innerHTML = `
    <button type="button" data-pasang-app class="pasang-pil">
      <span class="pasang-ikon"><img src="/icons/icon-192.png" alt="" width="28" height="28"></span>
      <span class="pasang-teks"><strong>Pasang App AQMS</strong><small>Akses pantas dari skrin utama</small></span>
    </button>
    <button type="button" class="pasang-tutup" aria-label="Tutup">&times;</button>`;
  const gaya = document.createElement("style");
  gaya.textContent = `
    #pasangTerapung{position:fixed;left:50%;transform:translateX(-50%);width:min(calc(100vw - 28px),400px);z-index:60;
      display:flex;align-items:center;gap:4px;background:#153638;border:1px solid rgba(228,193,157,.45);border-radius:999px;
      padding:6px 6px 6px 6px;box-shadow:0 10px 25px rgba(0,0,0,.28);animation:pasangMasuk .35s ease-out;box-sizing:border-box}
    #pasangTerapung.hidden{display:none}
    @media (min-width:768px){#pasangTerapung{display:none !important}}
    #pasangTerapung .pasang-pil{flex:1;min-width:0;display:flex;align-items:center;gap:10px;border:0;background:transparent;color:#fff;
      padding:0;cursor:pointer;font-family:inherit;text-align:left;min-height:40px}
    #pasangTerapung .pasang-ikon{width:34px;height:34px;border-radius:999px;overflow:hidden;background:#07363c;display:flex;align-items:center;justify-content:center;flex-shrink:0}
    #pasangTerapung .pasang-ikon img{width:34px;height:34px;object-fit:cover}
    #pasangTerapung .pasang-teks{display:flex;flex-direction:column;line-height:1.25;min-width:0}
    #pasangTerapung .pasang-teks strong{font-size:13px;color:#e4c19d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #pasangTerapung .pasang-teks small{font-size:11px;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #pasangTerapung .pasang-tutup{flex-shrink:0;width:32px;height:32px;border-radius:999px;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:18px;line-height:1;cursor:pointer}
    @keyframes pasangMasuk{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translateX(-50%)}}`;
  document.head.appendChild(gaya);
  document.body.appendChild(el);
  el.querySelector(".pasang-tutup").addEventListener("click", () => {
    try { localStorage.setItem(KUNCI_TUTUP, String(Date.now())); } catch (e) {}
    el.classList.add("hidden");
  });
  aturKedudukan();
}
// Di atas navigasi bawah jika ada
function aturKedudukan() {
  const el = document.getElementById("pasangTerapung");
  if (!el) return;
  const nav = document.querySelector('nav[aria-label="Navigasi utama"]');
  el.style.bottom = nav ? `calc(${nav.offsetHeight + 12}px)` : "calc(18px + env(safe-area-inset-bottom))";
}
function paparTerapung() {
  binaTerapung();
  const el = document.getElementById("pasangTerapung");
  const boleh = !sudahDipasang() && (promptPasang || iOS) && !ditutupBaruIni();
  el.classList.toggle("hidden", !boleh);
  if (boleh) aturKedudukan();
}
window.addEventListener("beforeinstallprompt", () => setTimeout(paparTerapung, 0));
window.addEventListener("appinstalled", () => setTimeout(paparTerapung, 0));
window.addEventListener("resize", aturKedudukan);

document.addEventListener("DOMContentLoaded", () => {
  paparButang();
  // tunggu navigasi bawah dilukis (selepas data dimuatkan)
  setTimeout(paparTerapung, 1500);
});
