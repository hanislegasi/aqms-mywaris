// =====================================================================
// HALAMAN BAYARAN PRODUK (payment-wasiat.html ... payment-corporate-zurri.html)
// Satu sumber untuk 8 produk: kad harga, akad T&C, cipta bil Billplz.
// Harga sebenar tetap dikira di server (kiraHargaSebenar); nilai di sini
// hanya untuk paparan. Ubah label/harga asal dalam KONFIGURASI sahaja.
// =====================================================================
// 1. Tarik 'db' dan 'auth' dari fail konfigurasi berpusat
import { db, auth } from './firebase.js';

// 2. Tarik fungsi Auth
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// 3. Tarik fungsi Firestore (Hanya yang diperlukan untuk panggil data)
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 4. TAMBAHAN: Tarik fungsi pemanggil Backend ToyyibPay
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";

export const KONFIGURASI = {
  "wasiat": {
    "tajuk": "Pembayaran",
    "h1": "Wasiat",
    "label": "Wasiat",
    "dokumen": "Wasiat",
    "hargaAsal": 350,
    "kunciHarga": "wasiatPrice",
    "kunciBayaran": "wasiatPaymentStatus",
    "pakej": "Wasiat"
  },
  "hibah": {
    "tajuk": "Pembayaran",
    "h1": "Hibah",
    "label": "Hibah",
    "dokumen": "Hibah",
    "hargaAsal": 2500,
    "kunciHarga": "hibahPrice",
    "kunciBayaran": "hibahPaymentStatus",
    "pakej": "Hibah"
  },
  "sepencarian": {
    "tajuk": "Pembayaran",
    "h1": "Sepencarian",
    "label": "Sepencarian",
    "dokumen": "Sepencarian",
    "hargaAsal": 800,
    "kunciHarga": "sepencarianPrice",
    "kunciBayaran": "sepencarianPaymentStatus",
    "pakej": "Sepencarian"
  },
  "mawaris": {
    "tajuk": "Pembayaran",
    "h1": "Mawaris",
    "label": "Mawaris",
    "dokumen": "Mawaris",
    "hargaAsal": 3000,
    "kunciHarga": "mawarisPrice",
    "kunciBayaran": "mawarisPaymentStatus",
    "pakej": "Mawaris"
  },
  "corporate": {
    "tajuk": "Pembayaran",
    "h1": "Corporate",
    "label": "Corporate",
    "dokumen": "Corporate",
    "hargaAsal": 6000,
    "kunciHarga": "corporatePrice",
    "kunciBayaran": "corporatePaymentStatus",
    "pakej": "Korporat"
  },
  "corporate-tunggal": {
    "tajuk": "Pembayaran Corporate Tunggal",
    "h1": "Corporate Tunggal",
    "label": "Corporate<br>(Pemilik Tunggal)",
    "dokumen": "Corporate Tunggal",
    "hargaAsal": 1500,
    "kunciHarga": "corporateTunggalPrice",
    "kunciBayaran": "corporateTunggalPaymentStatus",
    "pakej": "Korporat Tunggal"
  },
  "corporate-kongsi": {
    "tajuk": "Pembayaran Corporate Kongsi",
    "h1": "Corporate Kongsi",
    "label": "Corporate<br>(Rakan Kongsi)",
    "dokumen": "Corporate Kongsi",
    "hargaAsal": 3000,
    "kunciHarga": "corporateKongsiPrice",
    "kunciBayaran": "corporateKongsiPaymentStatus",
    "pakej": "Korporat Kongsi"
  },
  "corporate-zurri": {
    "tajuk": "Pembayaran Corporate Wakaf Zurri",
    "h1": "Corporate Wakaf Zurri",
    "label": "Corporate<br>(Wakaf Zurri)",
    "dokumen": "Corporate Wakaf Zurri",
    "hargaAsal": 1000,
    "kunciHarga": "corporateZurriPrice",
    "kunciBayaran": "corporateZurriPaymentStatus",
    "pakej": "Korporat Zurri"
  }
};

export function bukaHalamanBayaran(kunci) {
const c = KONFIGURASI[kunci];
document.title = c.tajuk;
document.getElementById("halamanBayaran").innerHTML = `
<!-- KAD PEMBAYARAN UTAMA -->
<div class="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl z-10">
    <h1 class="text-3xl font-bold text-[#153638] mb-2">${c.h1}</h1>
    <p class="text-gray-500 mb-8">Bayaran Pendaftaran</p>
    
    <div class="bg-gray-100 rounded-2xl p-5 mb-8">
        <div class="flex justify-between mb-3">
            <span>Produk</span>
            <span class="font-semibold text-right">${c.label}</span>
        </div>
        <div class="flex justify-between items-center">
            <span>Jumlah</span>
            <!-- ID ditambah supaya JavaScript boleh tukar harga ni nanti -->
            <span id="displayAmount" class="text-2xl font-bold text-[#153638]">
                Memuatkan...
            </span>
        </div>
    </div>
    
    <button id="payBtn" class="w-full bg-[#153638] hover:bg-[#1d4a4d] transition text-white py-4 rounded-2xl font-semibold disabled:opacity-50">
        Bayar Sekarang
    </button>
</div>

<!-- POP-UP MODAL TERMA & SYARAT (T&C) / AKAD -->
<div id="tncModal" class="fixed inset-0 bg-black/70 hidden items-center justify-center z-50 p-3 sm:p-6 backdrop-blur-md">
    <div class="bg-white max-w-4xl w-full rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[88vh] border border-gray-100 modal-enter">
        
        <!-- Tajuk Header -->
        <div class="border-b border-gray-100 pb-4 mb-4 flex justify-between items-center">
            <div>
                <h2 class="text-xl sm:text-2xl font-bold text-[#153638]">Terma, Syarat & Akad Perkhidmatan</h2>
                <p class="text-xs sm:text-sm text-gray-500 mt-0.5">Sila baca dan fahami akad perkhidmatan sebelum meneruskan pembayaran</p>
            </div>
            <span class="bg-[#153638]/10 text-[#153638] text-xs font-semibold px-3 py-1 rounded-full hidden sm:inline-block">
                Akad Jual Beli / Perkhidmatan
            </span>
        </div>
        
        <!-- Kotak T&C Boleh Scroll (Lebih Besar di Desktop) -->
        <div class="flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6 rounded-2xl text-sm sm:text-base text-gray-700 border border-gray-200/80 space-y-4 shadow-inner">
            
            <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-900 text-sm sm:text-base leading-relaxed">
                <p class="font-bold text-emerald-950 mb-1 flex items-center gap-2">
                    <svg class="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Lafaz Akad Perkhidmatan:
                </p>
                <p class="italic font-serif">
                    "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Saya dengan ini bersetuju melanggan / membeli perkhidmatan penyediaan dokumen ${c.dokumen} ini mengikut kadar bayaran yang ditetapkan. Saya mengesahkan bahawa saya telah memahami sepenuhnya terma, skop perkhidmatan, dan maklumat yang telah diterangkan oleh Perunding (Consultant) dengan jelas dan tanpa sebarang paksaan."
                </p>
            </div>

            <div>
                <p class="font-bold text-[#153638] mb-1">1. Pengenalan & Persetujuan Akad</p>
                <p class="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    Dengan meneruskan pembayaran ini, anda secara rasminya mengikat akad perkhidmatan bersama pihak pengurusan. Anda mengesahkan bahawa perkhidmatan ini dibeli atas dasar suka sama suka (taraadin) selepas mendapat pencerahan yang mencukupi daripada Perunding bertugas.
                </p>
            </div>

            <div>
                <p class="font-bold text-[#153638] mb-1">2. Skop Perkhidmatan & Ketelusan</p>
                <p class="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    Perkhidmatan ini merangkumi penyediaan, penyimpanan, dan penyemakan dokumen ${c.dokumen} mengikut garis panduan Syariah dan undang-undang yang berkuat kuasa. Sebarang penambahan atau pindaannya adalah tertakluk kepada terma dan syarat perkhidmatan semasa.
                </p>
            </div>

            <div>
                <p class="font-bold text-[#153638] mb-1">3. Polisi Bayaran & Yuran Perkhidmatan</p>
                <p class="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    Semua pembayaran yuran pendaftaran dan perkhidmatan yang telah disahkan adalah muktamad (non-refundable) bagi menampung kos pentadbiran, penyediaan dokumen, dan khidmat nasihat perundingan yang telah dilaksanakan.
                </p>
            </div>

            <div>
                <p class="font-bold text-[#153638] mb-1">4. Tempoh Keahlian & Pembaharuan Tahunan</p>
                <p class="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    Keahlian dan perkhidmatan simpanan dokumen ini berkuat kuasa selama satu (1) tahun dari tarikh pendaftaran. Pembaharuan tahunan diperlukan untuk memastikan rekod dan dokumen anda kekal aktif di dalam sistem pengurusan kami.
                </p>
            </div>

            <div>
                <p class="font-bold text-[#153638] mb-1">5. Pengesahan & Kejujuran Maklumat</p>
                <p class="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    Anda bertanggungjawab sepenuhnya untuk memastikan segala maklumat peribadi, waris, dan harta yang diberikan adalah benar, tepat, serta patuh Syariah demi kelancaran urusan di masa hadapan.
                </p>
            </div>

        </div>
        
        <!-- Butang Tindakan -->
        <div class="pt-4 mt-2 border-t border-gray-100 flex flex-col-reverse sm:flex-row gap-3">
            <button id="cancelTncBtn" type="button" class="w-full sm:w-1/3 bg-gray-100 text-gray-700 hover:bg-gray-200 py-3.5 rounded-xl font-semibold transition text-sm sm:text-base text-center">
                Batal
            </button>
            <button id="agreeBtn" type="button" class="w-full sm:w-2/3 bg-[#153638] text-white hover:bg-[#1d4a4d] py-3.5 rounded-xl font-semibold transition shadow-lg shadow-[#153638]/20 flex items-center justify-center gap-2 text-sm sm:text-base">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span>Saya Faham & Bersetuju dengan Akad</span>
            </button>
        </div>

    </div>
</div>
`;

let currentUser = null;
let saleAmount = c.hargaAsal; // Fallback jika DB tiada

// =====================================================================
// A. TUNGGU USER LOG IN DAN AMBIL HARGA SEBENAR DARI FIREBASE
// =====================================================================
onAuthStateChanged(auth, async (user) => {
    if(!user){
        window.location.href = "login.html";
        return;
    }
    currentUser = user;

    try {
        const compensationSnap = await getDoc(doc(db, "settings", "compensation"));
        
        if (compensationSnap.exists()) {
            const compData = compensationSnap.data();
            if (compData[c.kunciHarga] !== undefined) {
                saleAmount = compData[c.kunciHarga];
            }
        }
        
        // Format nombor jadi cantik: RM 350.00
        const formattedPrice = Number(saleAmount).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        document.getElementById("displayAmount").innerText = "RM " + formattedPrice;
        
    } catch (error) {
        console.error("Gagal ambil harga:", error);
        const formattedPrice = Number(saleAmount).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        document.getElementById("displayAmount").innerText = "RM " + formattedPrice;
    }
});

// =====================================================================
// B. KAWALAN MODAL POP-UP T&C
// =====================================================================
const payBtn = document.getElementById("payBtn");
const tncModal = document.getElementById("tncModal");
const cancelTncBtn = document.getElementById("cancelTncBtn");
const agreeBtn = document.getElementById("agreeBtn");

payBtn.addEventListener("click", () => {
    tncModal.classList.remove("hidden");
    tncModal.classList.add("flex");
});

cancelTncBtn.addEventListener("click", () => {
    tncModal.classList.add("hidden");
    tncModal.classList.remove("flex");
});

// =====================================================================
// C. HANTAR DATA KE TOYYIBPAY BILA SETUJU AKAD
// =====================================================================
agreeBtn.addEventListener("click", async () => {
    agreeBtn.disabled = true;
    agreeBtn.innerHTML = "Menjana Invois Pembayaran...";
    cancelTncBtn.disabled = true;

    try {
        // Semak status pelanggan dahulu (jangan benar bayar dua kali)
        const userSnap = await getDoc(doc(db, "users", currentUser.uid));
        const userData = userSnap.data();

        if (userData[c.kunciBayaran] === "paid") {
            alert("Pembayaran telah direkodkan sebelum ini.");
            window.location.href = "dashboard.html";
            return;
        }

        // 1. Bersihkan nilai harga (buang huruf "RM", koma, atau jarak jika ada di database)
        let hargaBersih = parseFloat(String(saleAmount).replace(/[^0-9.]/g, ''));
        
        // 2. Kawalan keselamatan: Jika data dari database rosak atau 0, guna harga lalai
        if (isNaN(hargaBersih) || hargaBersih < 1) {
            hargaBersih = c.hargaAsal; 
        }

        // 3. Susun data untuk dihantar ke backend ToyyibPay
        const dataPelanggan = {
            nama: userData.nama || "Pelanggan AQMS", 
            email: userData.email || "tiada@email.com",
            telefon: userData.telefon || "0100000000", // Toyyibpay lebih suka format 01X...
            pakej: c.pakej, // nama pakej yang dikenali Cloud Function (kiraHargaSebenar)
            harga: hargaBersih, // <--- Gunakan harga yang telah dibersihkan
            uid: currentUser.uid
        };

        // Panggil fungsi Cloud Function yang kita buat tadi
        const functions = getFunctions(auth.app, 'asia-southeast1');
        const createToyyibpayBill = httpsCallable(functions, 'createToyyibpayBill');
        const result = await createToyyibpayBill(dataPelanggan);
                
        // Terima link invois rasmi dan bawa pelanggan ke ToyyibPay
        window.location.href = result.data.paymentUrl;

    } catch (error) {
        agreeBtn.disabled = false;
        agreeBtn.innerHTML = "Saya Faham & Bersetuju dengan Akad";
        cancelTncBtn.disabled = false;
        console.error(error);
        alert("Sistem sedang sibuk. Sila cuba sebentar lagi.");
    }
});
}
