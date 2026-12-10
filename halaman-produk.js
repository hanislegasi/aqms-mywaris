// =====================================================================
// HALAMAN PRODUK PELANGGAN (wasiat-page.html, hibah-page.html, ... 8 produk)
// Satu sumber untuk semua: profil, kad butang Bayar/Borang/Perbaharui,
// timeline status, kurier diterima, pengesahan mahkamah, terima dokumen.
// Setiap halaman hanya hantar konfigurasi produk (lihat KONFIGURASI di bawah).
// =====================================================================
// 1. Tarik 'db' dan 'auth' dari fail konfigurasi berpusat
import { db, auth } from './firebase.js';

// 2. Tarik fungsi Auth yang berkaitan sahaja (buang getAuth)
import { 
    onAuthStateChanged, 
    signOut 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// 3. Tarik fungsi Firestore yang berkaitan sahaja (buang getFirestore)
import { 
    doc, 
    getDoc, 
    updateDoc, 
    serverTimestamp, 
    collection, 
    getDocs, 
    query, 
    where 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";
import { navMobile } from './aqm-mobile.js';

const e = (s) => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

export const KONFIGURASI = {
  "wasiat": {
    "tajuk": "Wasiat",
    "h1": "my-Wasiat",
    "h2": "Wasiat",
    "kad": "Wasiat",
    "perbaharui": "Perbaharui Wasiat",
    "profil": "Profil Pewasiat",
    "pakej": "Wasiat",
    "hargaAsal": 350,
    "kunciHarga": "wasiatPrice",
    "kunciBayaran": "wasiatPaymentStatus",
    "ikon": "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z",
    "koleksi": "wasiat",
    "slug": "wasiat"
  },
  "hibah": {
    "tajuk": "Hibah",
    "h1": "my-Hibah",
    "h2": "Hibah",
    "kad": "Hibah",
    "perbaharui": "Perbaharui Hibah",
    "profil": "Profil Pehibah",
    "pakej": "Hibah",
    "hargaAsal": 2500,
    "kunciHarga": "hibahPrice",
    "kunciBayaran": "hibahPaymentStatus",
    "ikon": "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z",
    "koleksi": "hibah",
    "slug": "hibah"
  },
  "sepencarian": {
    "tajuk": "Sepencarian",
    "h1": "my-Sepencarian",
    "h2": "Sepencarian",
    "kad": "Sepencarian",
    "perbaharui": "Perbaharui Sepencarian",
    "profil": "Profil Pesepencarian",
    "pakej": "Harta Sepencarian",
    "hargaAsal": 800,
    "kunciHarga": "sepencarianPrice",
    "kunciBayaran": "sepencarianPaymentStatus",
    "ikon": "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z",
    "koleksi": "sepencarian",
    "slug": "sepencarian"
  },
  "mawaris": {
    "tajuk": "Mawaris",
    "h1": "my-Mawaris",
    "h2": "Mawaris",
    "kad": "Mawaris",
    "perbaharui": "Perbaharui Mawaris",
    "profil": "Profil Pemawaris",
    "pakej": "Mawaris",
    "hargaAsal": 3000,
    "kunciHarga": "mawarisPrice",
    "kunciBayaran": "mawarisPaymentStatus",
    "ikon": "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z",
    "koleksi": "mawaris",
    "slug": "mawaris"
  },
  "corporate": {
    "tajuk": "Corporate",
    "h1": "my-Corporate",
    "h2": "Corporate",
    "kad": "Mawaris Korporat",
    "perbaharui": "Perbaharui Mawaris Korporat",
    "profil": "Profil Pewasiat",
    "pakej": "Mawaris Korporat",
    "hargaAsal": 6000,
    "kunciHarga": "corporatePrice",
    "kunciBayaran": "corporatePaymentStatus",
    "ikon": "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z",
    "koleksi": "corporate",
    "slug": "corporate"
  },
  "corporate-tunggal": {
    "tajuk": "Corporate Tunggal | MyWaris",
    "h1": "my-Mawaris Korporat-Sole",
    "h2": "Pakej Korporat (Pemilik Tunggal)",
    "kad": "Mawaris Korporat-Sole",
    "perbaharui": "Perbaharui Mawaris Korporat-Sole",
    "profil": "Profil Pewasiat",
    "pakej": "Mawaris Korporat (Tunggal)",
    "hargaAsal": 1500,
    "kunciHarga": "corporateTunggalPrice",
    "kunciBayaran": "corporateTunggalPaymentStatus",
    "ikon": "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622C17.176 19.29 21 14.591 21 9c0-1.042-.133-2.052-.382-3.016z",
    "koleksi": "corporate_tunggal",
    "slug": "corporate-tunggal"
  },
  "corporate-kongsi": {
    "tajuk": "Corporate Kongsi | MyWaris",
    "h1": "my-Mawaris Korporat-P'ship",
    "h2": "Pakej Korporat (Rakan Kongsi)",
    "kad": "Mawaris Korporat-P'ship",
    "perbaharui": "Perbaharui Mawaris Korporat-P'ship",
    "profil": "Profil Pewasiat",
    "pakej": "Mawaris Korporat (Kongsi)",
    "hargaAsal": 3000,
    "kunciHarga": "corporateKongsiPrice",
    "kunciBayaran": "corporateKongsiPaymentStatus",
    "ikon": "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    "koleksi": "corporate_kongsi",
    "slug": "corporate-kongsi"
  },
  "corporate-zurri": {
    "tajuk": "Corporate Wakaf Zurri | MyWaris",
    "h1": "my-Mawaris Korporat-Wakaf Zurri",
    "h2": "Pakej Korporat (Wakaf Zurri)",
    "kad": "Mawaris Korporat-Wakaf Zurri",
    "perbaharui": "Perbaharui Mawaris Korporat-Wakaf Zurri",
    "profil": "Profil Pewasiat",
    "pakej": "Mawaris Korporat (Wakaf Zurri)",
    "hargaAsal": 1000,
    "kunciHarga": "corporateZurriPrice",
    "kunciBayaran": "corporateZurriPaymentStatus",
    "ikon": "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    "koleksi": "corporate_zurri",
    "slug": "corporate-zurri"
  }
};

export function bukaHalamanProduk(kunci) {
const c = KONFIGURASI[kunci];
document.title = c.tajuk;
document.getElementById("halamanProduk").innerHTML = `<div class="bg-[#153638] text-white px-5 py-6 shadow">
  <div class="flex justify-between items-center">
    <div>
      <h1 class="text-2xl font-bold">${e(c.h1)}</h1>
      <p id="namaUser">Memuatkan...</p>
    </div>
  </div>
</div>

<div class="p-5">
  <a href="dashboard.html" class="inline-block bg-gray-200 hover:bg-gray-300 transition px-5 py-3 rounded-xl mb-5 font-semibold text-gray-700">
    ← Kembali ke Dashboard
  </a>

  <h2 class="font-bold text-xl mb-4 text-[#153638]">${e(c.h2)}</h2>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
    <div id="profileCard" class="hidden md:block h-full">Memuatkan...</div>
    <div id="produkTimeline" class="h-full"></div>
  </div>

  <!-- PANDUAN WARIS & WASI (bonus untuk keluarga) -->
  <a href="panduan-waris.html" class="flex items-center gap-4 bg-white border border-emerald-200 hover:border-[#153638] transition rounded-2xl p-4 mb-6 shadow-sm">
    <span class="w-12 h-12 shrink-0 rounded-xl bg-emerald-50 text-[#153638] flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-6 h-6 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"/></svg></span>
    <span class="flex-1">
      <span class="block font-bold text-[#153638]">Panduan Waris & Wasi</span>
      <span class="block text-sm text-gray-500">Langkah demi langkah urusan pusaka selepas kematian. Kongsikan dengan keluarga anda.</span>
    </span>
    <span class="text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg></span>
  </a>

  <hr class="my-8 hidden md:block">

  <div class="hidden md:flex justify-end gap-3">
    <a href="payment-aqm-receipts.html" class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 flex-shrink-0">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>
      </svg>
      <span>Resit Saya</span>
    </a>

    <button id="logoutBtn" class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold">
      Log Keluar
    </button>
  </div>
</div>
<div id="mNav"></div>`;

// Label status dokumen (Bahasa Melayu)
const LABEL_STATUS = {
  DRAFT: "Draf", DRAFTING: "Draf", UNDER_REVIEW: "Dalam Semakan", PENDING_APPROVAL: "Menunggu Kelulusan",
  PAID: "Telah Dibayar", REJECTED: "Ditolak", APPROVED: "Diluluskan", VERIFIED: "Disahkan Pelanggan",
  PRINTED: "Dicetak", SENT: "Dihantar Kurier", AKAD: "Selesai Akad", STAMPING: "Dalam Pengesahan Mahkamah",
  HANDOVER: "Diserah kepada AQM", RECEIVED: "Selesai (AQM Terima)", COMPLETED: "Selesai"
};
const labelStatus = (s) => LABEL_STATUS[s] || s;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

onAuthStateChanged(auth, async(user) => {
  if(!user){
    window.location.href="login.html";
    return;
  }

  let harga = c.hargaAsal;
  let yuranPengesahan = 5000;

  try {
    const compensationSnap = await getDoc(doc(db, "settings", "compensation"));
    if (compensationSnap.exists()) {
      const compensationData = compensationSnap.data();
      if (compensationData.courtValidationFee !== undefined) yuranPengesahan = Number(compensationData.courtValidationFee) || 5000;
      if (compensationData[c.kunciHarga] !== undefined) {
        harga = compensationData[c.kunciHarga];
      }
    }
  } catch (error) {
    console.error("RALAT FIRESTORE:", error.message);
  }

  const docSnap = await getDoc(doc(db, "users", user.uid));
  if(docSnap.exists()){
    const userData = docSnap.data();

    const consultantQuery = query(
      collection(db, "consultantPublic"),
      where("consultantNo", "==", userData.referral)
    );
    const consultantSnap = await getDocs(consultantQuery);
    let consultantData = {};
    if (!consultantSnap.empty) {
      consultantData = consultantSnap.docs[0].data();
    }
      
    document.getElementById("namaUser").innerHTML = "Selamat datang, " + userData.nama;

    const produkSnap = await getDoc(doc(db, "users", user.uid, c.koleksi, "maklumat"));
    const produkData = produkSnap.exists() ? produkSnap.data() : {};

    let bakiHari = "-";
    if(produkData.expiryDate){
      const today = new Date();
      const expiry = new Date(produkData.expiryDate);
      bakiHari = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    }

    let renewalAlert = "";
    if(bakiHari !== "-" && bakiHari <= 30 && bakiHari > 0){
      renewalAlert = `
        <div class="bg-orange-50 border border-orange-300 rounded-xl p-4 mb-6">
          <h3 class="font-bold text-orange-700">⚠ Keahlian Akan Tamat</h3>
          <p class="mt-1">Keahlian anda akan tamat dalam <strong>${bakiHari} hari</strong>.</p>
          <a href="renewal.html" class="inline-block mt-3 bg-orange-500 text-white px-4 py-2 rounded-lg">Perbaharui Sekarang</a>
        </div>
      `;
    }

    const currentStatus = (produkData.status || "DRAFT").toUpperCase();
    
    // Render Profil Card & Kad Butang
    document.getElementById("profileCard").innerHTML = renewalAlert + `
      <div class="bg-gradient-to-r from-[#153638] to-[#24575a] text-white rounded-2xl p-6 shadow h-full flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <p class="text-sm font-bold uppercase tracking-widest text-white/60">${e(c.profil)}</p>
              <h2 class="text-2xl font-bold mt-2">${userData.nama || "-"}</h2>
            </div>
            <div class="ml-8">
              <div class="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                ${(userData.nama || "U")[0]}
              </div>
            </div>
          </div>

          <div class="mt-5 space-y-3">
            <p class="text-sm font-bold uppercase text-white/50 mb-2">Maklumat Peribadi</p>
            <div class="space-y-3 text-sm">
              <div class="flex justify-between border-b border-white/10 pb-2">
                <span class="text-white/70">Telefon</span>
                <b>${userData.telefon || "-"}</b>
              </div>
              <div class="flex justify-between border-b border-white/10 pb-2">
                <span class="text-white/70">Emel</span>
                <b>${userData.email || "-"}</b>
              </div>
              <div class="flex justify-between border-b border-white/10 pb-2">
                <span class="text-white/70">Alamat</span>
                <b class="text-right max-w-[60%]">
                  ${[produkData.alamat1, produkData.alamat2, `${produkData.poskod || ""} ${produkData.bandar || ""}`.trim(), produkData.negeri].filter(Boolean).join(", ") || "-"}
                </b>
              </div>
            </div>

            <div class="mt-6">
              <p class="text-sm font-bold uppercase text-white/50 mb-2">Maklumat Keahlian</p>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">No. Ahli</span>
                  <b>${userData.memberNo || "-"}</b>
                </div>
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">Tamat Keahlian</span>
                  <b>${produkData.expiryDate ? new Date(produkData.expiryDate).toLocaleDateString("ms-MY") : "-"}</b>
                </div>
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">Baki</span>
                  <b>${bakiHari} Hari</b>
                </div>
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">Status</span>
                  <span class="inline-block px-3 py-1 rounded-full bg-white/20 text-xs">
                    ${bakiHari<=0 ? "KEAHLIAN TAMAT" : userData[c.kunciBayaran]==="paid" ? "AHLI AKTIF" : "PROSPEK"}
                  </span>
                </div>
              </div>
            </div>

            <div class="mt-6">
              <p class="text-sm font-bold uppercase text-white/50 mb-2">Pegawai Perunding</p>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">Nama</span>
                  <b>${consultantData.nama || "-"}</b>
                </div>
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">Telefon</span>
                  <b>${consultantData.telefon || "-"}</b>
                </div>
              </div>
            </div>

            <div class="mt-6">
              <p class="text-sm font-bold uppercase text-white/50 mb-2">Maklumat Dokumen</p>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">No. Dokumen</span>
                  <b>${produkData.docRef || "-"}</b>
                </div>
                <div class="flex justify-between border-b border-white/10 pb-2">
                  <span class="text-white/70">Status Dokumen</span>
                  <b>${labelStatus(currentStatus)}</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- KAD BUTANG PRODUK DAN LIHAT DOKUMEN -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
          <a id="produkButton" href="payment-${c.slug}.html" class="bg-red-600 hover:bg-red-700 text-white border border-white/80 rounded-2xl p-4 flex items-center gap-4 transition shadow-lg">
            <div id="iconBgProduk" class="bg-white/20 p-2.5 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${c.ikon}"/>
              </svg>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <p id="produkTitle" class="font-semibold text-base">${e(c.kad)}</p>
                
                <span id="editIcon"></span>
              </div>
              <p id="produkStatus" class="hidden"></p>
            </div>
          </a>

          <!-- BUTANG LIHAT DOKUMEN (DIASINGKAN SECARA BERSIH) -->
          <a id="btnLihatDokumen" href="preview-${c.slug}.html" class="hidden bg-emerald-600 hover:bg-emerald-700 border border-emerald-500/30 rounded-2xl p-4 flex items-center gap-4 transition">
            <div class="bg-emerald-500/40 p-2.5 rounded-xl">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <span class="font-semibold text-white">Lihat Dokumen</span>
          </a>
        </div>
      </div>
    `;

    // Render Timeline Status
    const done = (status) => {
      const order = ["APPROVED", "VERIFIED", "PRINTED", "SENT", "AKAD", "STAMPING", "HANDOVER", "RECEIVED", "COMPLETED"];
      return order.indexOf(currentStatus) >= order.indexOf(status);
    };

    // Kurier diterima & Pengesahan Mahkamah
    const fmtRM = (n) => "RM" + Number(n || 0).toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const kurierDone = !!produkData.kurierDiterimaDate || done("AKAD");
    const kurierKawalan = (currentStatus === "SENT" && !produkData.kurierDiterimaDate) ? `
        <div class="flex gap-2 mt-2">
          <input type="date" id="kurierDiterimaDate" class="border rounded-lg p-2 flex-1 min-w-0 bg-white/80">
          <button id="btnKurierDiterima" class="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 font-medium transition leading-tight text-center flex-1">Sah Terima Kurier</button>
        </div>` : "";

    // Tarikh serah & terima pertama disimpan sebagai rekod; tarikh baru (selepas pengesahan mahkamah) di sebelahnya
    const duaTarikh = (pertama, baru, siap) => pertama
      ? `${esc(pertama)} <span class="text-xs text-gray-400">(pertama)</span> &nbsp;→&nbsp; ${siap && baru ? esc(baru) : "-"} <span class="text-xs text-gray-400">(selepas pengesahan)</span>`
      : esc(baru || "-");

    const pm = produkData.pengesahanMahkamah || "";
    const pmDibayar = produkData.pengesahanStatus === "PAID";
    const pmBolehPilih = !pmDibayar && ["AKAD", "STAMPING", "HANDOVER", "RECEIVED", "COMPLETED"].includes(currentStatus);
    const pmDone = pm === "TIDAK" || pmDibayar || !!produkData.stampingDate;
    let pmTarikh = "-";
    let pmKawalan = "";
    if (pmDibayar) {
      pmTarikh = "Telah Dibayar";
      pmKawalan = `${fmtRM(produkData.pengesahanJumlah)}${produkData.pengesahanBayaranAt ? " • " + new Date(produkData.pengesahanBayaranAt).toLocaleDateString("ms-MY") : ""}`
        + (produkData.stampingDate
            ? `<br>Diserah kepada peguam: ${esc(produkData.firmaGuaman || produkData.stampingRef || "-")} (${esc(produkData.stampingDate)})`
            : `<br>Menunggu AQC menyerahkan dokumen kepada peguam.`);
    } else if (produkData.stampingDate) {
      // Rekod lama (aliran Stamping)
      pmTarikh = produkData.stampingDate;
      pmKawalan = esc(produkData.firmaGuaman || produkData.stampingRef || "");
    } else if (pmBolehPilih) {
      pmTarikh = pm === "TIDAK" ? "Tidak Diperlukan" : (pm === "YA" ? "Menunggu Bayaran" : "Sila buat pilihan");
      pmKawalan = `
        <div class="flex flex-col sm:flex-row gap-2 mt-2">
          <select id="pilihanPengesahan" class="border rounded-lg p-2 flex-1 min-w-0 bg-white/80">
            <option value="">-- Perlu pengesahan mahkamah? --</option>
            <option value="YA" ${pm === "YA" ? "selected" : ""}>Ya, saya mahu pengesahan mahkamah</option>
            <option value="TIDAK" ${pm === "TIDAK" ? "selected" : ""}>Tidak perlu</option>
          </select>
          <button id="btnSimpanPengesahan" class="bg-[#153638] hover:bg-[#1d4a4d] text-white rounded-lg px-4 py-2 font-medium transition leading-tight text-center whitespace-nowrap">Simpan Pilihan</button>
        </div>
        ${pm === "YA" ? `<button id="btnBayarPengesahan" class="bg-blue-600 hover:bg-blue-700 text-white rounded-lg mt-2 w-full py-2 font-semibold transition">Bayar ${fmtRM(yuranPengesahan)}</button>
        <p class="text-xs text-gray-500 mt-1">Selepas bayaran, AQC anda akan menyerahkan dokumen kepada peguam untuk pengesahan mahkamah.</p>` : ""}
        ${pm === "TIDAK" ? `<p class="text-xs text-gray-500 mt-1">Anda boleh menukar kepada "Ya" bila-bila masa sebelum membuat bayaran.</p>` : ""}`;
    }

    function timelineItem(doneStatus, title, date, extra = "") {
      // Seragamkan paparan tarikh: 2026-11-27 -> 27/11/2026
      date = String(date ?? "").replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, (m, y, mo, d) => `${+d}/${+mo}/${y}`);
      return `
        <div class="flex gap-3 md:gap-4 mb-6">
          <div class="flex flex-col items-center">
            <div class="${doneStatus ? "bg-green-600 text-white" : "bg-gray-200 text-gray-500"} w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold">✓</div>
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-semibold ${doneStatus ? "text-green-700" : "text-gray-500"}">${title}</h4>
            <p class="text-sm text-gray-500">${date}</p>
            <div class="text-sm text-gray-600 mt-1">${extra}</div>
          </div>
        </div>
      `;
    }

    document.getElementById("produkTimeline").innerHTML = `
  <div class="relative overflow-hidden bg-white rounded-2xl shadow p-4 md:p-6 border border-gray-100">
    
    <!-- 1. GAMBAR LATAR BELAKANG -->
    <div class="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none" 
         style="background-image: url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2000');">
    </div>

    <!-- 2. LAPISAN PEMALAP (OVERLAY) -->
    <!-- Tukar bg-white/90 kepada bg-white/80 jika nak gambar nampak lebih jelas, atau bg-white/95 jika nak gambar lebih samar -->
    <div class="absolute inset-0 bg-white/90 backdrop-blur-[2px] pointer-events-none"></div>

    <!-- 3. KANDUNGAN TIMELINE (Guna relative z-10 supaya teks & butang berada di atas gambar) -->
    <div class="relative z-10">
      <h3 class="font-bold text-lg mb-5 text-[#153638]">Garis Masa Status</h3>
      ${timelineItem(done("APPROVED"), "Diluluskan", produkData.approvedAt ? new Date(produkData.approvedAt).toLocaleDateString("ms-MY") : "-")}
      ${timelineItem(done("VERIFIED"), "Disahkan Pelanggan", produkData.verifiedAt ? new Date(produkData.verifiedAt).toLocaleDateString("ms-MY") : "-")}
      ${timelineItem(done("PRINTED"), "Dicetak", produkData.printedAt ? new Date(produkData.printedAt).toLocaleDateString("ms-MY") : "-")}
      ${timelineItem(done("SENT"), "Dihantar Kurier", produkData.sentAt ? new Date(produkData.sentAt).toLocaleDateString("ms-MY") : "-", `Kurier : ${esc(produkData.courier || "-")}<br>No. Tracking : ${esc(produkData.trackingNo || "-")}`)}
      ${timelineItem(kurierDone, "Kurier Diterima", produkData.kurierDiterimaDate || "-", kurierKawalan)}
      ${timelineItem(done("AKAD"), "Selesai Akad", produkData.akadDate || "-", produkData.akadTime || "")}
      ${timelineItem(pmDone, "Pengesahan Mahkamah", pmTarikh, pmKawalan)}
      ${timelineItem(done("HANDOVER"), "Diserah kepada AQM", duaTarikh(produkData.serahPertamaDate, produkData.handoverDate, done("HANDOVER")), (produkData.serahPertamaDate && !done("HANDOVER")) ? "" : esc(produkData.handoverRemarks || ""))}
      ${timelineItem(done("RECEIVED"), "Selesai (AQM Terima)", duaTarikh(produkData.terimaPertamaDate, produkData.receivedDate, done("RECEIVED")), currentStatus === "HANDOVER" ? `
        <div class="flex gap-2 mt-2">
          <input type="date" id="receivedDate" class="border rounded-lg p-2 flex-1 min-w-0 bg-white/80">
          <button id="confirmReceived" class="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 font-medium transition leading-tight text-center flex-1">Sah Terima</button>
        </div>
      ` : "")}
    </div>

  </div>
`;

    // LOGIK PEMBAYARAN & SEMAKAN BUTTON LIHAT DOKUMEN
    const lihatDokumenBtn = document.getElementById("btnLihatDokumen");

    if (userData[c.kunciBayaran] === "paid") {
      if (bakiHari <= 0) {
        // JIKA KEAHLIAN TAMAT
        document.getElementById("produkButton").href = "renewal.html";
        document.getElementById("produkTitle").innerText = c.perbaharui;
        
        const statusEl = document.getElementById("produkStatus");
        statusEl.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 inline text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c1.657 0 3-1.343 3-3V7a3 3 0 10-6 0v1c0 1.657 1.343 3 3 3zm-6 0h12a1 1 0 011 1v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7a1 1 0 011-1z"/>
          </svg> Keahlian Tamat
        `;
        
        statusEl.classList.remove("hidden");
        statusEl.classList.add("text-sm", "text-amber-600", "mt-1");

        if (lihatDokumenBtn) {
          lihatDokumenBtn.classList.add("hidden");
          lihatDokumenBtn.style.display = "none";
        }
      } else {
        // JIKA SUDAH BAYAR DAN AKTIF
        document.getElementById("produkButton").href = `${c.slug}.html`;
        document.getElementById("produkTitle").innerText = "Isi / Kemas Kini Borang"; 
        
        // --- KOD TUKAR WARNA BUTANG & IKON ---
        document.getElementById("produkButton").className = "bg-white text-green-700 hover:bg-gray-50 rounded-2xl p-4 flex items-center gap-4 transition shadow-md border border-gray-100";
        
        // NOTA PENTING: Pastikan ID ini sama dengan HTML anda (contoh: iconBgCorporate atau iconBg)
        const iconBg = document.getElementById("iconBgProduk");
        if(iconBg) iconBg.className = "bg-green-100 p-2.5 rounded-xl text-green-700";
        // -------------------------------------
        
        document.getElementById("editIcon").innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.862 4.487a2.25 2.25 0 113.182 3.182L8.25 19.463 4.5 20.25l.787-3.75L16.862 4.487z"/>
          </svg>
        `;

        // SEMAK SAMA ADA DOKUMEN TELAH APPROVED
        if (currentStatus === "APPROVED" || done("APPROVED")) {
          if (lihatDokumenBtn) {
            lihatDokumenBtn.classList.remove("hidden");
            lihatDokumenBtn.style.display = "flex";
          }
        } else {
          if (lihatDokumenBtn) {
            lihatDokumenBtn.classList.add("hidden");
            lihatDokumenBtn.style.display = "none";
          }
        }
      }
    } else {
      // JIKA BELUM BAYAR (PROSPEK)
      document.getElementById("produkButton").href = `payment-${c.slug}.html`;
      document.getElementById("produkTitle").innerText = `Bayar RM${Number(harga).toLocaleString('en-MY')}`; 
      
      const statusEl = document.getElementById("produkStatus");
      statusEl.innerText = "";
      statusEl.classList.add("hidden"); 

      if (lihatDokumenBtn) {
        lihatDokumenBtn.classList.add("hidden");
        lihatDokumenBtn.style.display = "none";
      }
    }

    const receiveBtn = document.getElementById("confirmReceived");
    if(receiveBtn){
      receiveBtn.onclick = async()=>{
        const receivedDate = document.getElementById("receivedDate").value;
        if(!receivedDate){
          alert("Sila pilih tarikh.");
          return;
        }

        await updateDoc(doc(db, "users", user.uid, c.koleksi, "maklumat"), {
          receivedDate,
          status:"RECEIVED",
          receivedUpdatedAt:serverTimestamp()
        });

        alert("Dokumen berjaya disahkan diterima.");
        location.reload();
      };
    }


    // Navigasi bawah (mobile): Borang & Dokumen untuk produk ini
    const dibayarM = userData[c.kunciBayaran] === "paid";
    const tamatM = bakiHari !== "-" && bakiHari <= 0;
    document.getElementById("mNav").innerHTML = navMobile("", {
      borang: dibayarM ? (tamatM ? "renewal.html" : `${c.slug}.html`) : null,
      dokumen: dibayarM && !tamatM && done("APPROVED") ? `preview-${c.slug}.html` : null
    });

    // Sah terima kurier
    const btnKurier = document.getElementById("btnKurierDiterima");
    if (btnKurier) {
      btnKurier.onclick = async () => {
        const tarikh = document.getElementById("kurierDiterimaDate").value;
        if (!tarikh) { alert("Sila pilih tarikh."); return; }
        btnKurier.disabled = true;
        try {
          await updateDoc(doc(db, "users", user.uid, c.koleksi, "maklumat"), { kurierDiterimaDate: tarikh, kurierDiterimaAt: serverTimestamp() });
          alert("Penerimaan kurier berjaya disahkan.");
          location.reload();
        } catch (e) {
          console.error(e);
          alert("Gagal menyimpan: " + e.message);
          btnKurier.disabled = false;
        }
      };
    }

    // Pilihan pengesahan mahkamah (pelanggan)
    const btnSimpanPM = document.getElementById("btnSimpanPengesahan");
    if (btnSimpanPM) {
      btnSimpanPM.onclick = async () => {
        const pilihan = document.getElementById("pilihanPengesahan").value;
        if (!pilihan) { alert("Sila pilih Ya atau Tidak."); return; }
        btnSimpanPM.disabled = true;
        try {
          await updateDoc(doc(db, "users", user.uid, c.koleksi, "maklumat"), { pengesahanMahkamah: pilihan, pengesahanDipilihAt: serverTimestamp() });
          location.reload();
        } catch (e) {
          console.error(e);
          alert("Gagal menyimpan pilihan: " + e.message);
          btnSimpanPM.disabled = false;
        }
      };
    }

    // Bayar pengesahan mahkamah (harga sebenar dikira di server)
    const btnBayarPM = document.getElementById("btnBayarPengesahan");
    if (btnBayarPM) {
      btnBayarPM.onclick = async () => {
        if (!confirm(`Teruskan bayaran pengesahan mahkamah ${fmtRM(yuranPengesahan)}?`)) return;
        btnBayarPM.disabled = true;
        btnBayarPM.textContent = "Menghubungi sistem pembayaran...";
        try {
          const ciptaBil = httpsCallable(getFunctions(auth.app, "asia-southeast1"), "createToyyibpayBill");
          const res = await ciptaBil({
            nama: userData.nama || "Pelanggan AQM",
            email: userData.email || "tiada@email.com",
            telefon: userData.telefon || "0100000000",
            pakej: `Pengesahan Mahkamah - ${c.pakej}`,
            harga: yuranPengesahan,
            uid: user.uid
          });
          window.location.href = res.data.paymentUrl;
        } catch (e) {
          console.error(e);
          alert("Gagal menghubungi sistem pembayaran. Sila cuba lagi.");
          btnBayarPM.disabled = false;
          btnBayarPM.textContent = `Bayar ${fmtRM(yuranPengesahan)}`;
        }
      };
    }

  } // docSnap.exists()
}); // onAuthStateChanged

document.getElementById("logoutBtn").addEventListener("click", async()=>{
  try{
    await signOut(auth);
    localStorage.clear();
    sessionStorage.clear();
    window.location.replace("index.html");
  } catch(error){
    console.log(error);
  }
});
}
