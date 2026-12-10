// =====================================================================
// BORANG KORPORAT (corporate.html, corporate-tunggal.html,
//                  corporate-kongsi.html, corporate-zurri.html)
// Satu sumber untuk 4 borang. Asas: borang Premium (paling lengkap).
// Beza antara produk dalam KONFIGURASI: label, status pemilikan (pilih /
// tetap), mekanisme agihan, dan medan syarikat yang disimpan.
// =====================================================================
import { db, auth, storage } from './firebase.js';
    import { pasangImportData } from './import-data.js';
    import { pratontonPdf } from './pratonton-lampiran.js';
    import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
    import { doc, setDoc, getDoc, collection, addDoc, getDocs, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
    import { ref, uploadBytes, getDownloadURL, deleteObject } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const e = (s) => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

export const KONFIGURASI = {
  "corporate": {
    "kunci": "corporate",
    "draf": "corporate",
    "tajuk": "Corporate | MyWaris",
    "h1": "Pakej Corporate",
    "sub": "Lengkapkan maklumat wasiat perniagaan anda",
    "seksyen3": "Maklumat Syarikat (Boleh lebih dari 1)",
    "tajukSyarikat": "Maklumat Syarikat Korporat",
    "labelJumlahSaham": "Jumlah Saham Syarikat",
    "contohSaham": "Cth: 50,000",
    "contohLampiran": "Contoh: Sijil SSM / Perjanjian Buy-Sell",
    "labelHibah": "Senarai Penerima Hibah Saham Syarikat",
    "ain": "Saham syarikat itu sendiri menjadi harta wakaf dan dibekukan selama-lamanya — tidak boleh dijual, digadai atau dilupuskan (melainkan proses istibdal diluluskan MAIN). Majlis Agama Islam Negeri menjadi pemegang amanah rasmi ke atas saham tersebut. PERHATIAN: jika syarikat anda turut ada Perjanjian Beli-Jual Saham (Buy-Sell Agreement) ke atas saham yang SAMA, pilihan ini akan bercanggah dengan kewajipan jual-beli dalam perjanjian tersebut.",
    "manfaah": "Saham syarikat KEKAL boleh diurus, dipindah milik atau dijual seperti biasa (termasuk di bawah Perjanjian Beli-Jual Saham jika ada). Hanya hasil/dividen yang terjana daripada saham tersebut disalurkan kepada zurriah anda selama-lamanya sebagai wakaf. Pilihan ini serasi sepenuhnya dengan Buy-Sell Agreement dan disyorkan bagi syarikat yang mempunyai lebih daripada seorang pemegang saham.",
    "status": null,
    "susunanStatus": [
      "rakankongsi",
      "tunggal"
    ],
    "mekanismeTetap": null,
    "buangMedan": []
  },
  "corporate-tunggal": {
    "kunci": "corporate_tunggal",
    "draf": "tunggal",
    "tajuk": "Corporate Tunggal | MyWaris",
    "h1": "Pakej Corporate (Pemilik Tunggal)",
    "sub": "Lengkapkan maklumat wasiat perniagaan milik tunggal anda",
    "seksyen3": "Maklumat Syarikat (Milik Tunggal)",
    "tajukSyarikat": "Maklumat Syarikat (Milik Tunggal)",
    "labelJumlahSaham": "Jumlah Saham Keseluruhan",
    "contohSaham": "Cth: 100,000",
    "contohLampiran": "Contoh: Sijil SSM / Geran",
    "labelHibah": "Senarai Penerima Hibah Saham",
    "ain": "Saham syarikat itu sendiri menjadi harta wakaf dan dibekukan selama-lamanya — tidak boleh dijual, digadai atau dilupuskan (melainkan proses istibdal diluluskan MAIN). Majlis Agama Islam Negeri menjadi pemegang amanah rasmi ke atas saham tersebut.",
    "manfaah": "Saham syarikat KEKAL boleh diurus, dipindah milik atau dijual seperti biasa. Hanya hasil/dividen yang terjana daripada saham tersebut disalurkan kepada zurriah anda selama-lamanya sebagai wakaf.",
    "status": "tunggal",
    "susunanStatus": [
      "tunggal"
    ],
    "mekanismeTetap": null,
    "buangMedan": [
      "rakanKongsiList"
    ]
  },
  "corporate-kongsi": {
    "kunci": "corporate_kongsi",
    "draf": "kongsi",
    "tajuk": "Corporate Kongsi | MyWaris",
    "h1": "Pakej Corporate (Rakan Kongsi)",
    "sub": "Lengkapkan maklumat wasiat perniagaan milik bersama rakan kongsi anda",
    "seksyen3": "Maklumat Syarikat (Rakan Kongsi)",
    "tajukSyarikat": "Maklumat Syarikat (Rakan Kongsi)",
    "labelJumlahSaham": "Jumlah Saham Keseluruhan",
    "contohSaham": "Cth: 50,000",
    "contohLampiran": "Contoh: Sijil SSM / Perjanjian Buy-Sell",
    "labelHibah": "Senarai Penerima Hibah Saham Syarikat",
    "ain": "Saham syarikat itu sendiri menjadi harta wakaf dan dibekukan selama-lamanya — tidak boleh dijual, digadai atau dilupuskan (melainkan proses istibdal diluluskan MAIN). Majlis Agama Islam Negeri menjadi pemegang amanah rasmi ke atas saham tersebut. PERHATIAN: jika syarikat anda turut ada Perjanjian Beli-Jual Saham (Buy-Sell Agreement) ke atas saham yang SAMA, pilihan ini akan bercanggah dengan kewajipan jual-beli dalam perjanjian tersebut.",
    "manfaah": "Saham syarikat KEKAL boleh diurus, dipindah milik atau dijual seperti biasa (termasuk di bawah Perjanjian Beli-Jual Saham jika ada). Hanya hasil/dividen yang terjana daripada saham tersebut disalurkan kepada zurriah anda selama-lamanya sebagai wakaf. Pilihan ini serasi sepenuhnya dengan Buy-Sell Agreement dan disyorkan bagi syarikat yang mempunyai lebih daripada seorang pemegang saham.",
    "status": "rakankongsi",
    "susunanStatus": [
      "rakankongsi"
    ],
    "mekanismeTetap": null,
    "buangMedan": [
      "penerimaHibahSaham"
    ]
  },
  "corporate-zurri": {
    "kunci": "corporate_zurri",
    "draf": "zurri",
    "tajuk": "Corporate Wakaf Zurri | MyWaris",
    "h1": "Pakej Corporate (Wakaf Zurri)",
    "sub": "Lengkapkan maklumat pewarisan saham perniagaan secara Wakaf Zurri",
    "seksyen3": "Maklumat Syarikat (Boleh lebih dari 1)",
    "tajukSyarikat": "Maklumat Syarikat (Wakaf Zurri)",
    "labelJumlahSaham": "Jumlah Saham Syarikat",
    "contohSaham": "Cth: 50,000",
    "contohLampiran": "Contoh: Sijil SSM / Geran",
    "labelHibah": "Senarai Penerima Hibah Saham Syarikat",
    "ain": "Saham syarikat itu sendiri menjadi harta wakaf dan dibekukan selama-lamanya — tidak boleh dijual, digadai atau dilupuskan (melainkan proses istibdal diluluskan MAIN). Majlis Agama Islam Negeri menjadi pemegang amanah rasmi ke atas saham tersebut. PERHATIAN: jika syarikat anda turut ada Perjanjian Beli-Jual Saham (Buy-Sell Agreement) ke atas saham yang SAMA, pilihan ini akan bercanggah dengan kewajipan jual-beli dalam perjanjian tersebut.",
    "manfaah": "Saham syarikat KEKAL boleh diurus, dipindah milik atau dijual seperti biasa (termasuk di bawah Perjanjian Beli-Jual Saham jika ada). Hanya hasil/dividen yang terjana daripada saham tersebut disalurkan kepada zurriah anda selama-lamanya sebagai wakaf. Pilihan ini serasi sepenuhnya dengan Buy-Sell Agreement dan disyorkan bagi syarikat yang mempunyai lebih daripada seorang pemegang saham.",
    "status": null,
    "susunanStatus": [
      "tunggal",
      "rakankongsi"
    ],
    "mekanismeTetap": "wakafzurri",
    "buangMedan": [
      "rakanKongsiList",
      "penerimaHibahSaham"
    ]
  }
};

// Mekanisme agihan yang dibenarkan ikut status pemilikan
const MEKANISME = {
    rakankongsi: [["buysell", "Buy-Sell Agreement (Jual Beli Saham)"], ["wakafzurri", "Wakaf Saham Zurri (Bahagian Pewasiat Sahaja)"]],
    tunggal: [["hibah", "Hibah Saham (Kepada Waris)"], ["wakafzurri", "Wakaf Saham Zurri"]]
};
const LABEL_STATUS = { rakankongsi: "Dimiliki Bersama Rakan Kongsi", tunggal: "Dimiliki Oleh Saya Seorang (Pemilik Tunggal)" };

export function bukaBorangKorporat(kunci) {
const c = KONFIGURASI[kunci];
document.title = c.tajuk;

// Status pemilikan: dropdown (Premium/Zurri) atau tetap & tersorok (Tunggal/Kongsi)
function pilihanStatus(dipilih) {
    if (c.status) return `<select class="statusPemilikan hidden"><option value="${c.status}" selected>${LABEL_STATUS[c.status]}</option></select>`;
    return `<select class="statusPemilikan w-full border rounded-lg p-3 mb-3 font-semibold text-[#153638] bg-blue-50">
                <option value="">Pilih Status Pemilikan Syarikat</option>
                ${c.susunanStatus.map(s => `<option value="${s}" ${dipilih === s ? 'selected' : ''}>${LABEL_STATUS[s]}</option>`).join("\n                ")}
            </select>`;
}

document.getElementById("borangKorporat").innerHTML = `

  <!-- HEADER -->
  <div class="bg-[#153638] text-white p-5 shadow">
    <h1 class="text-2xl font-bold">${e(c.h1)}</h1>
    <p class="text-gray-200">${e(c.sub)}</p>
  </div>

  <a href="dashboard.html" class="block text-center bg-gray-200 hover:bg-gray-300 transition text-gray-700 py-3 rounded-lg font-semibold">
    ← Kembali ke Dashboard
  </a>
  
  <!-- FORM -->
  <div class="max-w-3xl mx-auto p-5">
    <form id="wasiatForm" class="bg-white p-6 rounded-2xl shadow space-y-6">

      <!-- PENGUMUMAN STATUS -->
      <div id="statusNotice" class="hidden bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg text-yellow-800 text-sm font-semibold mb-4">
        Borang ini telah dihantar/dibayar tetapi anda masih boleh mengemaskini maklumat Draf.
      </div>

      <!-- SECTION 1: BUTIRAN PEWASIAT -->
      <div>
        <h2 class="font-bold text-xl mb-4">Section 1 : Butiran Pewasiat</h2>
        <div class="space-y-4">
          <input type="text" id="nama" placeholder="Nama Penuh" class="w-full border rounded-lg p-3">
          <input type="text" id="ic" placeholder="No Kad Pengenalan" class="w-full border rounded-lg p-3">
          <input id="alamat1" type="text" placeholder="Alamat Baris 1 (No. Rumah, Nama Jalan)" class="w-full border rounded-lg p-3">
          <input id="alamat2" type="text" placeholder="Alamat Baris 2 (Taman, Kampung, Apartment)" class="w-full border rounded-lg p-3 mt-4">
          <div class="grid grid-cols-3 gap-4 mt-4">
            <input id="poskod" type="text" placeholder="Poskod" class="w-full border rounded-lg p-3">
            <input id="bandar" type="text" placeholder="Bandar" class="w-full border rounded-lg p-3">
            <select id="negeri" class="w-full border rounded-lg p-3">
              <option value="" selected disabled>Negeri</option>
              <option>Johor</option><option>Kedah</option><option>Kelantan</option>
              <option>Melaka</option><option>Negeri Sembilan</option><option>Pahang</option>
              <option>Perak</option><option>Perlis</option><option>Pulau Pinang</option>
              <option>Sabah</option><option>Sarawak</option><option>Selangor</option>
              <option>Terengganu</option><option>WP Kuala Lumpur</option>
              <option>WP Labuan</option><option>WP Putrajaya</option>
            </select>
          </div>
          <input type="text" id="telefon" placeholder="No Telefon" class="w-full border rounded-lg p-3">
        </div>
      </div>

      <!-- SECTION 2: SENARAI WARIS -->
      <div>
        <h2 class="font-bold text-xl mb-4">Section 2 : Senarai Waris</h2>
        <div id="warisContainer"></div>
        <button type="button" id="addWarisBtn" class="bg-[#153638] text-white px-4 py-2 rounded-lg">+ Tambah Waris</button>
      </div>

      <!-- SECTION 3: MAKLUMAT KORPORAT DINAMIK -->
      <div>
        <h2 class="font-bold text-xl mb-4">Section 3 : ${e(c.seksyen3)}</h2>
        <div id="syarikatUtamaContainer" class="space-y-6"></div>
        <button type="button" id="addSyarikatUtamaBtn" class="mt-4 w-full bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-3 rounded-xl font-bold">+ Tambah Syarikat Baru</button>
      </div>

      <hr class="my-6 border-gray-200">

  <!-- MAKLUMAT WASI PERTAMA -->
      <h3 class="font-semibold mb-3 text-[#153638] text-lg">Maklumat Wasi Pertama</h3>
      
      <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 shadow-sm">
          <label class="block font-semibold text-blue-900 mb-2">Pilih Wasi / Pentadbir Pertama</label>
          <select id="pilihanWasi1" class="w-full border border-blue-300 rounded-lg p-3 bg-white font-semibold text-[#153638] focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer">
              <option value="">-- Sila Pilih --</option>
              <option value="rtb">Syarikat Amanah (Disyorkan)</option>
              <option value="pasangan">Pasangan (Tarik data automatik)</option>
              <option value="lain">Individu / Syarikat Lain (Isi manual)</option>
          </select>
      </div>

      <!-- PAPARAN INFO SYARIKAT AMANAH -->
      <div id="wasi1RTBSection" class="hidden bg-[#153638] text-white border border-[#0f2729] rounded-xl p-6 mb-4 shadow-lg">
          <p class="text-sm font-bold text-[#a6c4c5] border-b border-[#2a5a5d] pb-2 mb-4 uppercase tracking-wider">Maklumat Syarikat Amanah</p>
          <div class="space-y-3 text-base">
              <p><strong>Nama:</strong> <span id="paparNamaWasi">Memuatkan...</span></p>
              <p><strong>No. Pendaftaran:</strong> <span id="paparNoWasi">Memuatkan...</span></p>
              <p><strong>Alamat:</strong> <span id="paparAlamatWasi">Memuatkan...</span></p>
              <p><strong>Telefon:</strong> <span id="paparTelefonWasi">Memuatkan...</span></p>
          </div>
          <div class="mt-5 bg-white text-red-600 rounded-lg p-4 border-l-4 border-red-600 shadow-sm">
              <p class="text-base font-bold leading-relaxed" id="paparNotaWasi">*NOTA PENTING: Kos pelantikan tambahan akan dikenakan. Maklumat akan dimasukkan secara automatik ke dalam dokumen anda.</p>
          </div>
      </div>

      <!-- KOTAK MANUAL (INDIVIDU / SYARIKAT LAIN) -->
      <div id="wasi1ManualSection" class="hidden bg-gray-50 border border-gray-200 rounded-xl p-5 mb-4 shadow-sm">
          <h3 class="font-bold text-gray-800 mb-4 border-b pb-2">Maklumat Wasi Individu</h3>
          
          <!-- BORANG INPUT WASI 1 -->
          <div id="wasi1BorangSection" class="space-y-3 pt-2">
              <input type="text" id="namaWasi1" placeholder="Nama Penuh" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#153638] outline-none">
              <input type="text" id="icWasi1" placeholder="No IC / Passport" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#153638] outline-none">
              <input type="text" id="hubunganWasi1" placeholder="Hubungan (Cth: Suami / Isteri / Adik)" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#153638] outline-none">
              <textarea id="alamatWasi1" rows="2" placeholder="Alamat Penuh" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#153638] outline-none"></textarea>
              <input type="text" id="telefonWasi1" placeholder="No Telefon" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#153638] outline-none">
              <input type="email" id="emailWasi1" placeholder="Emel (untuk makluman pelantikan wasi)" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#153638] outline-none">
          </div>
      </div>

      <hr class="my-6 border-gray-200">
      
      <!-- MAKLUMAT WASI KEDUA -->
      <div id="wasi2Section" class="hidden">
          <h3 class="font-semibold mb-2">Maklumat Wasi Kedua (Wasi Gantian)</h3>
          <p class="text-xs text-gray-500 mb-3">Sila lantik individu lain sebagai ganti sekiranya Wasi Pertama gagal/tidak dapat bertindak.</p>
          <input type="text" id="namaWasi2" placeholder="Nama Wasi Kedua" class="w-full border rounded-lg p-3 mb-3">
          <input type="text" id="icWasi2" placeholder="No IC" class="w-full border rounded-lg p-3 mb-3">
          <input type="text" id="hubunganWasi2" placeholder="Hubungan" class="w-full border rounded-lg p-3 mb-3">
          <textarea id="alamatWasi2" rows="2" placeholder="Alamat" class="w-full border rounded-lg p-3 mb-3"></textarea>
          <input type="text" id="telefonWasi2" placeholder="No Telefon" class="w-full border rounded-lg p-3 mb-3">
          <input type="email" id="emailWasi2" placeholder="Emel (untuk makluman pelantikan wasi)" class="w-full border rounded-lg p-3 mb-4">
      </div>

      <!-- SECTION 4: WASIAT 1/3 -->
      <div>
        <h2 class="font-bold text-xl mb-4">Section 4 : Wasiat 1/3</h2>
        <div id="wasiatContainer"></div>
        <button type="button" id="addWasiatBtn" class="bg-[#153638] text-white px-4 py-2 rounded-lg">+ Tambah Wasiat 1/3</button>
      </div>
            
      <!-- SECTION 5: PESANAN WASIAT -->
      <div>
        <h2 class="font-bold text-xl mb-4">Section 5 : Pesanan Wasiat</h2>
        <textarea id="pesananWasiat" rows="5" placeholder="Taip atau paste pesanan wasiat di sini..." class="w-full border rounded-lg p-3"></textarea>
      </div>     

      <!-- SECTION 6: PEMEGANG AMANAH -->
      <div id="sectionPemegangAmanah" class="hidden border-t pt-6">
        <h2 class="font-bold text-xl mb-4 text-orange-600">Maklumat Tambahan: Pemegang Amanah (Waris Bawah 18/OKU)</h2>
        <div class="border border-orange-200 bg-orange-50 rounded-xl p-4 space-y-3">
          <p class="text-sm text-gray-700 font-semibold">Terdapat waris bawah umur 18 tahun atau OKU. Sila lantik Pemegang Amanah untuk menjaga bahagian mereka.</p>
          <select id="pilihanPemegangAmanah" class="w-full border rounded-lg p-3">
            <option value="">Pilih</option>
            <option value="tidak">Sama seperti Wasi di atas</option>
            <option value="ya">Lantik Pemegang Amanah Berbeza</option>
          </select>
          <div id="pemegangAmanahDetail" class="hidden space-y-3 mt-3">
            <select id="jenisPemegangAmanah" class="w-full border rounded-lg p-3">
              <option value="">Pilih Kategori</option>
              <option value="pasangan">Pasangan</option>
              <option value="lain">Orang Lain</option>
            </select>
            <div id="pemegangAmanahPasangan" class="hidden mt-3">
              <select id="namaPemegangAmanahPasangan" class="w-full border rounded-lg p-3">
                <option value="">Pilih Pasangan</option>
              </select>
            </div>
            <div id="pemegangAmanahLain" class="hidden space-y-3 mt-3">
              <input type="text" id="namaPemegangAmanah" class="w-full border rounded-lg p-3" placeholder="Nama">
              <input type="text" id="icPemegangAmanah" class="w-full border rounded-lg p-3" placeholder="No IC">
              <input type="text" id="hubunganPemegangAmanah" class="w-full border rounded-lg p-3" placeholder="Hubungan">
              <input type="text" id="telefonPemegangAmanah" class="w-full border rounded-lg p-3" placeholder="No Telefon">
            </div>
          </div>
        </div>
      </div>
            
      <!-- LAMPIRAN -->
      <div class="space-y-3 border-t pt-6">
        <h2 class="text-xl font-bold text-[#153638]">Lampiran Dokumen</h2>
        <div class="mb-3">
          <label class="block font-medium mb-1">Nama Lampiran</label>
          <input type="text" id="namaLampiran" class="w-full border rounded-lg p-2 mb-3" placeholder="${e(c.contohLampiran)}">
        </div>
        <input type="file" id="fileInput" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" class="w-full border rounded-lg p-3 bg-gray-50">
        <button type="button" id="uploadBtn" class="bg-[#153638] hover:bg-[#1d4a4d] transition text-white px-5 py-3 rounded-lg">Muat Naik Lampiran</button>
        <div id="fileList" class="space-y-2 mt-4"></div>
      </div>
            
      <!-- BUTTONS -->
      <div class="space-y-4 pt-6">
        <button type="submit" id="submitBtn" class="w-full bg-[#153638] hover:bg-[#1d4a4d] transition text-white py-3 rounded-lg font-semibold shadow-lg">Simpan Draf</button>
        <a href="preview-draf-${c.draf}.html" class="block text-center bg-gray-800 hover:bg-gray-900 transition text-white py-3 rounded-lg font-semibold shadow-lg">Preview Draf →</a>
      </div>   
      
      <!-- STATUS -->
      <p id="status" class="text-center text-green-600 font-medium"></p>
    </form>
  </div>

  <!-- FIREBASE SCRIPT -->
  `;

let currentUser = null;
    let documentStatus = null;

    let cajRTBServer = 100; 
    let syarikatAmanahDetails = {
        nama: "Rakyat Trustee Berhad",
        noPendaftaran: "1462142-U",
        alamat: "Suite 1, Tingkat 24, Menara TH Selborn, 153 Jln Tun Razak, 50400 Kuala Lumpur",
        telefon: "+603 2602 2722"
    };

    window.formatRM = function(input) {
        let val = input.value;
        if (val.trim() === "") return;
        let adaHurufLain = /[a-zA-Z]/.test(val.replace(/[rRmM\s,.]/g, ''));
        if (val.includes('%') || val.includes('/') || adaHurufLain) return;
        let numStr = val.replace(/[^0-9.]/g, '');
        if (numStr !== "") {
            let parts = numStr.split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            input.value = "RM " + parts.join('.');
        } else {
            input.value = "";
        }
    };

    window.formatSaham = function(input) {
        let val = input.value;
        if (val.trim() === "") return;
        let numStr = val.replace(/[^0-9]/g, '');
        if (numStr !== "") {
            input.value = numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        } else {
            input.value = "";
        }
    };

    // --- TAMBAH DATA INI SUPAYA BORANG BOLEH BACA ---
    window.wakafZurriOptionsMeta = {
        jenisWakaf: [
            { value: 'munjiz', penerangan: 'Wakaf berkuat kuasa sebaik sahaja dokumen ini ditandatangani, semasa anda masih hidup. Harta terus keluar daripada milik peribadi anda dari tarikh itu. TIDAK tertakluk had 1/3 pusaka (sebab bukan wasiat) dan TIDAK boleh ditarik balik. Sesuai jika anda mahu kepastian penuh sekarang dan tidak perlukan persetujuan waris kelak.' },
            { value: 'muallaq', penerangan: 'Wakaf hanya berkuat kuasa selepas anda meninggal dunia. Dari segi hukum ia dianggap sebagai wasiat, maka TERTAKLUK had satu pertiga (1/3) nilai bersih pusaka anda dan memerlukan persetujuan waris-waris yang sah jika penerima manfaat turut layak menerima Faraid. Sesuai jika anda mahu terus mengawal/menikmati harta tersebut semasa hayat.' }
        ],
        jenisHartaWakaf: [
            { value: 'ain', penerangan: c.ain },
            { value: 'manfaah', penerangan: c.manfaah }
        ]
    };

    // --- Fungsi papar penerangan wakaf secara live ---
    window.kemasKiniPeneranganWakaf = function(el, kategori) {
        if (!window.wakafZurriOptionsMeta) return;
        const val = el.value;
        const targetP = el.parentElement.querySelector('.penerangan-teks');
        if (!targetP) return;
        
        if (!val) {
            targetP.innerHTML = "";
            return;
        }
        
        const optionData = window.wakafZurriOptionsMeta[kategori].find(opt => opt.value === val);
        if (optionData) {
            targetP.innerHTML = `<strong>Penerangan:</strong> ${optionData.penerangan}`;
        }
    };
    
    // =====================================
    // FUNGSI DINAMIK SYARIKAT (MULTI-COMPANY)
    // =====================================
    function addSyarikatToDOM(item = {}) {
        const syarikatHTML = `
        <div class="syarikat-item bg-gray-50 border-2 border-gray-200 rounded-xl p-5 relative">
            <button type="button" class="padamSyarikatBtn absolute top-3 right-3 bg-red-100 hover:bg-red-200 text-red-700 text-xs px-3 py-1 rounded-md transition font-bold">Padam Syarikat</button>
            <h3 class="font-bold mb-3 text-[#153638] text-lg">${e(c.tajukSyarikat)}</h3>
            
            <input type="text" class="namaSyarikat w-full border rounded-lg p-3 mb-3 bg-white" placeholder="Nama Syarikat (Sdn Bhd)" value="${item.namaSyarikat || ''}">
            <input type="text" class="noSsm w-full border rounded-lg p-3 mb-3 bg-white" placeholder="No. Pendaftaran Syarikat (SSM)" value="${item.noSsm || ''}">
            <textarea class="alamatSyarikat w-full border rounded-lg p-3 mb-3 bg-white" rows="2" placeholder="Alamat Berdaftar Syarikat">${item.alamatSyarikat || ''}</textarea>
            <input type="text" class="namaWakilSyarikat w-full border rounded-lg p-3 mb-3 bg-white" placeholder="Nama Pengarah / Setiausaha Syarikat (Wakil Tandatangan)" value="${item.namaWakilSyarikat || ''}">
            
            <div class="grid grid-cols-2 gap-4 mb-5">
                <div>
                    <label class="text-xs font-semibold text-gray-500 ml-1 block mb-1">${e(c.labelJumlahSaham)}</label>
                    <input type="text" class="jumlahSaham w-full border rounded-lg p-3 bg-white" placeholder="Cth: 100,000" oninput="formatSaham(this)" value="${item.jumlahSaham || ''}">
                </div>
                <div>
                    <label class="text-xs font-semibold text-gray-500 ml-1 block mb-1">Saham Milik Pewasiat</label>
                    <input type="text" class="sahamPewasiat w-full border rounded-lg p-3 bg-white" placeholder="${e(c.contohSaham)}" oninput="formatSaham(this)" value="${item.sahamPewasiat || ''}">
                </div>
            </div>

            ${pilihanStatus(item.statusPemilikan)}

            <div class="mekanismeSection hidden mb-3">
                <select class="mekanismeAgihan w-full border rounded-lg p-3 font-semibold text-orange-700 bg-orange-50">
                    <option value="">Pilih Mekanisme Pewarisan Saham</option>
                </select>
            </div>

            <div class="buySellSection hidden mb-3 p-5 border border-blue-200 bg-blue-50 rounded-xl space-y-4">
                <p class="text-sm font-bold text-blue-800 border-b border-blue-200 pb-2">Maklumat Rakan Kongsi</p>
                <div class="rakanKongsiContainer"></div>
                <button type="button" class="addRakanKongsiBtn w-full bg-blue-600 hover:bg-blue-700 transition text-white px-3 py-2 rounded-lg mt-2">+ Tambah Rakan Kongsi</button>
            </div>

            <div class="hibahSahamSection hidden mb-3 p-4 border border-green-200 bg-green-50 rounded-xl">
                <label class="text-sm font-bold text-green-800 mb-3 block border-b border-green-200 pb-2">${e(c.labelHibah)}</label>
                <div class="hibahSahamContainer"></div>
                <div class="flex gap-2 mt-3">
                    <button type="button" class="addPenerimaHibahSahamBtn bg-green-600 hover:bg-green-700 transition text-white px-3 py-2 rounded-lg flex-1">+ Tambah Penerima Hibah</button>
                    <button type="button" class="deletePenerimaHibahSahamBtn bg-red-600 hover:bg-red-700 transition text-white px-3 py-2 rounded-lg">Padam Penerima</button>
                </div>
            </div>

<div class="wakafZurriSection hidden mb-3 p-5 border border-purple-200 bg-purple-50 rounded-xl space-y-4">
                <p class="font-bold text-purple-800 border-b border-purple-200 pb-2 mb-2">Maklumat Wakaf Zurri</p>
                
                <!-- Pilihan Majlis Agama Negeri -->
                <div>
                    <label class="text-sm font-semibold text-gray-600 block mb-1">Majlis Agama Islam Negeri (MAIN)</label>
                    <select class="negeriMainWakaf w-full border rounded-lg p-3 font-semibold text-purple-900 bg-white">
                        <option value="">-- Pilih Majlis Agama Islam Negeri --</option>
                        <option value="Johor" ${item.negeriMainWakaf === 'Johor' ? 'selected' : ''}>Majlis Agama Islam Negeri Johor (MAINJ)</option>
                        <option value="Kedah" ${item.negeriMainWakaf === 'Kedah' ? 'selected' : ''}>Majlis Agama Islam Negeri Kedah (MAIK)</option>
                        <option value="Kelantan" ${item.negeriMainWakaf === 'Kelantan' ? 'selected' : ''}>Majlis Agama Islam dan Adat Istiadat Melayu Kelantan (MAIK)</option>
                        <option value="Melaka" ${item.negeriMainWakaf === 'Melaka' ? 'selected' : ''}>Majlis Agama Islam Melaka (MAIM)</option>
                        <option value="Negeri Sembilan" ${item.negeriMainWakaf === 'Negeri Sembilan' ? 'selected' : ''}>Majlis Agama Islam Negeri Sembilan (MAINS)</option>
                        <option value="Pahang" ${item.negeriMainWakaf === 'Pahang' ? 'selected' : ''}>Majlis Ugama Islam dan Adat Resam Melayu Pahang (MUIP)</option>
                        <option value="Perak" ${item.negeriMainWakaf === 'Perak' ? 'selected' : ''}>Majlis Agama Islam dan Adat Melayu Perak (MAIPk)</option>
                        <option value="Perlis" ${item.negeriMainWakaf === 'Perlis' ? 'selected' : ''}>Majlis Agama Islam dan Adat Istiadat Melayu Perlis (MAIPs)</option>
                        <option value="Pulau Pinang" ${item.negeriMainWakaf === 'Pulau Pinang' ? 'selected' : ''}>Majlis Agama Islam Negeri Pulau Pinang (MAINPP)</option>
                        <option value="Sabah" ${item.negeriMainWakaf === 'Sabah' ? 'selected' : ''}>Majlis Ugama Islam Sabah (MUIS)</option>
                        <option value="Sarawak" ${item.negeriMainWakaf === 'Sarawak' ? 'selected' : ''}>Majlis Islam Sarawak (MIS)</option>
                        <option value="Selangor" ${item.negeriMainWakaf === 'Selangor' ? 'selected' : ''}>Majlis Agama Islam Selangor (MAIS)</option>
                        <option value="Terengganu" ${item.negeriMainWakaf === 'Terengganu' ? 'selected' : ''}>Majlis Agama Islam dan Adat Melayu Terengganu (MAIDAM)</option>
                        <option value="Wilayah Persekutuan" ${item.negeriMainWakaf === 'Wilayah Persekutuan' ? 'selected' : ''}>Majlis Agama Islam Wilayah Persekutuan (MAIWP)</option>
                    </select>
                </div>

                <!-- Pilihan Jenis Wakaf -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="text-sm font-semibold text-gray-600 block mb-1">Jenis Kuat Kuasa Wakaf</label>
                        <select class="jenisWakafZurri w-full border rounded-lg p-3 font-semibold text-purple-900 bg-white" onchange="kemasKiniPeneranganWakaf(this, 'jenisWakaf')">
                            <option value="">-- Pilih Jenis Kuat Kuasa --</option>
                            <option value="munjiz" ${item.jenisWakafZurri === 'munjiz' ? 'selected' : ''}>Wakaf Serta-Merta (Munjiz)</option>
                            <option value="muallaq" ${item.jenisWakafZurri === 'muallaq' ? 'selected' : ''}>Wakaf Selepas Kematian (Mu'allaq)</option>
                        </select>
                        <p class="penerangan-teks text-xs italic text-gray-500 mt-2 text-justify leading-relaxed"></p>
                    </div>
                    <div>
                        <label class="text-sm font-semibold text-gray-600 block mb-1">Jenis Harta Wakaf</label>
                        <select class="jenisHartaWakafZurri w-full border rounded-lg p-3 font-semibold text-purple-900 bg-white" onchange="kemasKiniPeneranganWakaf(this, 'jenisHartaWakaf')">
                            <option value="">-- Pilih Harta Wakaf --</option>
                            <option value="ain" ${item.jenisHartaWakafZurri === 'ain' ? 'selected' : ''}>Wakaf Saham Penuh ('Ain)</option>
                            <option value="manfaah" ${item.jenisHartaWakafZurri === 'manfaah' ? 'selected' : ''}>Wakaf Hasil/Dividen Sahaja (Manfaah)</option>
                        </select>
                        <p class="penerangan-teks text-xs italic text-gray-500 mt-2 text-justify leading-relaxed"></p>
                    </div>
                </div>

                <!-- Input Nazir Wakaf -->
                <div class="border border-purple-300 bg-white rounded-xl p-4 mt-3">
                    <p class="font-bold text-purple-700 mb-3">Maklumat Nazir Wakaf Dicadangkan</p>
                    <div class="grid grid-cols-2 gap-3 mb-3">
                        <input type="text" class="namaNazir w-full border rounded-lg p-3" placeholder="Nama Nazir" value="${item.nazir?.nama || ''}">
                        <input type="text" class="icNazir w-full border rounded-lg p-3" placeholder="No K/P Nazir" value="${item.nazir?.ic || ''}">
                    </div>
                    <textarea class="alamatNazir w-full border rounded-lg p-3" rows="2" placeholder="Alamat Nazir">${item.nazir?.alamat || ''}</textarea>
                </div>

                <!-- Senarai Zurriah -->
                <p class="font-bold text-purple-800 mt-4 block border-b border-purple-200 pb-2">Senarai Penerima Manfaat Wakaf Saham Zurri</p>
                <div class="wakafZurriContainer"></div>
                <div class="flex gap-2 mt-3">
                    <button type="button" class="addPenerimaWakafZurriBtn bg-purple-600 hover:bg-purple-700 transition text-white px-3 py-3 rounded-lg flex-1 font-semibold">+ Tambah Penerima Manfaat</button>
                    <button type="button" class="deletePenerimaWakafZurriBtn bg-red-600 hover:bg-red-700 transition text-white px-4 py-3 rounded-lg font-semibold">Padam Penerima</button>
                </div>
                </div>
            </div>`;
            
        document.getElementById("syarikatUtamaContainer").insertAdjacentHTML("beforeend", syarikatHTML);
        const newBlock = document.getElementById("syarikatUtamaContainer").lastElementChild;

        // Auto Populate nested data if exists
        if(item.rakanKongsiList && item.rakanKongsiList.length > 0) {
            item.rakanKongsiList.forEach(rk => addRakanKongsiToContainer(newBlock.querySelector('.rakanKongsiContainer'), rk));
        } else if (item.namaPartner) {
             addRakanKongsiToContainer(newBlock.querySelector('.rakanKongsiContainer'), {nama: item.namaPartner, ic: item.icPartner, alamat: item.alamatPartner, saham: item.sahamPartner});
        }
        if(item.penerimaHibahSaham && item.penerimaHibahSaham.length > 0) {
            item.penerimaHibahSaham.forEach(ph => addHibahSahamToContainer(newBlock.querySelector('.hibahSahamContainer'), ph));
        }
        if(item.penerimaWakafZurri && item.penerimaWakafZurri.length > 0) {
            item.penerimaWakafZurri.forEach(pw => addWakafZurriToContainer(newBlock.querySelector('.wakafZurriContainer'), pw));
        }

        // Produk dengan mekanisme tetap (Zurri): terus papar seksyen wakaf
        if(c.mekanismeTetap) {
            newBlock.querySelector('.mekanismeAgihan').innerHTML = `<option value="${c.mekanismeTetap}" selected></option>`;
            newBlock.querySelector('.wakafZurriSection').classList.remove('hidden');
            setTimeout(() => {
                const jwSelect = newBlock.querySelector('.jenisWakafZurri');
                if (jwSelect && jwSelect.value) kemasKiniPeneranganWakaf(jwSelect, 'jenisWakaf');
                const hwSelect = newBlock.querySelector('.jenisHartaWakafZurri');
                if (hwSelect && hwSelect.value) kemasKiniPeneranganWakaf(hwSelect, 'jenisHartaWakaf');
            }, 50);
            return;
        }

        // Trigger change to load dropdown mechanisms
        const statusSelect = newBlock.querySelector('.statusPemilikan');
        if(statusSelect.value) {
            statusSelect.dispatchEvent(new Event('change', {bubbles:true}));
            setTimeout(() => {
                const mekSelect = newBlock.querySelector('.mekanismeAgihan');
                mekSelect.value = item.mekanismeAgihan || '';
                mekSelect.dispatchEvent(new Event('change', {bubbles:true}));
                
                // AUTO TRIGGER PENERANGAN WAKAF
                const jwSelect = newBlock.querySelector('.jenisWakafZurri');
                if (jwSelect && jwSelect.value) kemasKiniPeneranganWakaf(jwSelect, 'jenisWakaf');
                
                const hwSelect = newBlock.querySelector('.jenisHartaWakafZurri');
                if (hwSelect && hwSelect.value) kemasKiniPeneranganWakaf(hwSelect, 'jenisHartaWakaf');
            }, 50);
        }
    }

    document.getElementById("addSyarikatUtamaBtn").addEventListener("click", () => addSyarikatToDOM());

    // NESTED COMPONENTS FUNCTIONS
    function addRakanKongsiToContainer(container, item = {}) {
        const html = `
        <div class="border border-blue-300 bg-white rounded-xl p-4 space-y-3 mb-3 rakanKongsiRow">
            <input type="text" class="w-full border rounded-lg p-3 namaPartnerRow" placeholder="Nama Rakan Kongsi" value="${item.nama || ''}">
            <input type="text" class="w-full border rounded-lg p-3 icPartnerRow" placeholder="No IC Rakan Kongsi" value="${item.ic || ''}">
            <textarea rows="2" class="w-full border rounded-lg p-3 alamatPartnerRow" placeholder="Alamat Rakan Kongsi">${item.alamat || ''}</textarea>
            <input type="text" class="w-full border rounded-lg p-3 sahamPartnerRow" placeholder="Bilangan Saham Milik Rakan Kongsi" value="${item.saham || ''}" oninput="formatSaham(this)">
            <button type="button" class="deleteRakanKongsiBtn bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm mt-1">Padam</button>
        </div>`;
        container.insertAdjacentHTML("beforeend", html);
    }

    function addHibahSahamToContainer(container, item = {}) {
        const html = `
        <div class="grid grid-cols-12 gap-3 mb-3 penerimaHibahSahamRow">
            <select class="col-span-9 w-full border rounded-lg p-3 namaPenerimaHibahSaham" data-selected="${item.nama || ''}">
                <option value="">Pilih Waris</option>
            </select>
            <input type="number" class="col-span-3 w-full border rounded-lg p-3 peratusHibahSaham" placeholder="%" value="${item.peratus || ''}">
        </div>`;
        container.insertAdjacentHTML("beforeend", html);
        populateWarisDropdowns();
    }

    function addWakafZurriToContainer(container, item = {}) {
        const html = `
        <div class="grid grid-cols-12 gap-3 mb-3 penerimaWakafZurriRow">
            <select class="col-span-8 w-full border rounded-lg p-3 namaPenerimaWakafZurri" data-selected="${item.nama || ''}">
                <option value="">Pilih Waris</option>
            </select>
            <input type="text" class="col-span-4 w-full border rounded-lg p-3 generasiWakafZurri" placeholder="Cth: Generasi 1" value="${item.generasi || ''}">
        </div>`;
        container.insertAdjacentHTML("beforeend", html);
        populateWarisDropdowns();
    }

    // DELEGATED EVENT LISTENERS FOR DYNAMIC COMPANY BLOCK
    document.addEventListener("change", function(e){
        // Logic for Dropdown Status Pemilikan
        if(e.target.classList.contains("statusPemilikan") && !c.mekanismeTetap) {
            const block = e.target.closest('.syarikat-item');
            const mekSect = block.querySelector(".mekanismeSection");
            const mekSel = block.querySelector(".mekanismeAgihan");
            
            mekSel.innerHTML = '<option value="">Pilih Mekanisme Pewarisan Saham</option>';
            mekSect.classList.add("hidden");
            block.querySelector(".buySellSection").classList.add("hidden");
            block.querySelector(".hibahSahamSection").classList.add("hidden");
            block.querySelector(".wakafZurriSection").classList.add("hidden");

            const pilihan = MEKANISME[e.target.value] || [];
            if(pilihan.length){
                mekSect.classList.remove("hidden");
                pilihan.forEach(([nilai, label]) => { mekSel.innerHTML += `<option value="${nilai}">${label}</option>`; });
            }
        }
        
        // Logic for Dropdown Mekanisme
        if(e.target.classList.contains("mekanismeAgihan")) {
            const block = e.target.closest('.syarikat-item');
            block.querySelector(".buySellSection").classList.add("hidden");
            block.querySelector(".hibahSahamSection").classList.add("hidden");
            block.querySelector(".wakafZurriSection").classList.add("hidden");

            if(e.target.value === "buysell"){
                block.querySelector(".buySellSection").classList.remove("hidden");
                if(block.querySelector(".rakanKongsiContainer").children.length === 0) {
                    addRakanKongsiToContainer(block.querySelector(".rakanKongsiContainer"));
                }
            } else if(e.target.value === "hibah"){
                block.querySelector(".hibahSahamSection").classList.remove("hidden");
                if(block.querySelector(".hibahSahamContainer").children.length === 0) {
                    addHibahSahamToContainer(block.querySelector(".hibahSahamContainer"));
                }
            } else if(e.target.value === "wakafzurri"){
                block.querySelector(".wakafZurriSection").classList.remove("hidden");
                if(block.querySelector(".wakafZurriContainer").children.length === 0) {
                    addWakafZurriToContainer(block.querySelector(".wakafZurriContainer"));
                }
            }
        }

        // Logic for Waris Changes
        if(e.target.classList.contains("statusWaris")) checkPemegangAmanah();
        if(e.target.classList.contains("nacorporate") || e.target.classList.contains("hubunganWaris")){
            populateWarisDropdowns();
        }
    });

    document.addEventListener("click", function(e){
        // Butang Padam Syarikat
        if(e.target.classList.contains("padamSyarikatBtn")){
            if(confirm("Padam syarikat ini?")) e.target.closest(".syarikat-item").remove();
        }
        // Butang Tambah/Padam dalam Syarikat
        if(e.target.classList.contains("addRakanKongsiBtn")){
            addRakanKongsiToContainer(e.target.closest('.syarikat-item').querySelector('.rakanKongsiContainer'));
        }
        if(e.target.classList.contains("deleteRakanKongsiBtn")){
            e.target.closest(".rakanKongsiRow").remove();
        }
        if(e.target.classList.contains("addPenerimaHibahSahamBtn")){
            addHibahSahamToContainer(e.target.closest('.syarikat-item').querySelector('.hibahSahamContainer'));
        }
        if(e.target.classList.contains("deletePenerimaHibahSahamBtn")){
            const c = e.target.closest('.syarikat-item').querySelector('.hibahSahamContainer');
            if(c.lastElementChild) c.lastElementChild.remove();
        }
        if(e.target.classList.contains("addPenerimaWakafZurriBtn")){
            addWakafZurriToContainer(e.target.closest('.syarikat-item').querySelector('.wakafZurriContainer'));
        }
        if(e.target.classList.contains("deletePenerimaWakafZurriBtn")){
            const c = e.target.closest('.syarikat-item').querySelector('.wakafZurriContainer');
            if(c.lastElementChild) c.lastElementChild.remove();
        }
        // Wasiat Row
        if(e.target.classList.contains("deleteRowBtn")){
            e.target.closest(".border").remove();
            populateWarisDropdowns();
            checkPemegangAmanah();
        }
    });

    // =====================================
    // ON AUTH STATE CHANGED (LOAD DATA)
    // =====================================
    onAuthStateChanged(auth, async(user)=>{
      if(!user){
        window.location.href = "login.html";
        return;
      }
      currentUser = user;
      pasangImportData({ db, uid: user.uid, produk: c.kunci });
      loadFiles();

      try {
          const settingsSnap = await getDoc(doc(db, "settings", "compensation")); 
          if(settingsSnap.exists()) {
              const sData = settingsSnap.data();
              if(sData.cajRTB) cajRTBServer = sData.cajRTB;
              if(sData.namaSyarikatAmanah) syarikatAmanahDetails.nama = sData.namaSyarikatAmanah;
              if(sData.noSyarikatAmanah) syarikatAmanahDetails.noPendaftaran = sData.noSyarikatAmanah;
              if(sData.alamatSyarikatAmanah) syarikatAmanahDetails.alamat = sData.alamatSyarikatAmanah;
              if(sData.telefonSyarikatAmanah) syarikatAmanahDetails.telefon = sData.telefonSyarikatAmanah;
          }
      } catch (err) {}

      const paparNamaWasi = document.getElementById("paparNamaWasi");
      if(paparNamaWasi) {
          paparNamaWasi.innerText = syarikatAmanahDetails.nama;
          document.getElementById("paparNoWasi").innerText = syarikatAmanahDetails.noPendaftaran;
          document.getElementById("paparAlamatWasi").innerText = syarikatAmanahDetails.alamat;
          document.getElementById("paparTelefonWasi").innerText = syarikatAmanahDetails.telefon;
          const notaWasi = document.getElementById("paparNotaWasi");
          if(notaWasi) notaWasi.innerText = `*NOTA PENTING: Kos pelantikan tambahan sebanyak RM${cajRTBServer} akan dikenakan. Maklumat ${syarikatAmanahDetails.nama} akan dimasukkan secara automatik ke dalam dokumen anda.`;
          const optionRtb = document.querySelector("#pilihanWasi1 option[value='rtb']");
          if(optionRtb) optionRtb.innerText = `Syarikat Amanah (${syarikatAmanahDetails.nama}) - Disyorkan`;
      }

      const docSnap = await getDoc(doc(db, "users", currentUser.uid, c.kunci, "maklumat"));
      if(docSnap.exists()){
        const data = docSnap.data();
        documentStatus = data.status || null;
        
        if (documentStatus === "PENDING_APPROVAL" || documentStatus === "PAID" || documentStatus === "COMPLETED") {
            document.getElementById("statusNotice").classList.remove("hidden");
        }

        document.getElementById("nama").value = data.nama || "";
        document.getElementById("ic").value = data.ic || "";
        document.getElementById("alamat1").value = data.alamat1 || "";
        document.getElementById("alamat2").value = data.alamat2 || "";
        document.getElementById("poskod").value = data.poskod || "";
        document.getElementById("bandar").value = data.bandar || "";
        document.getElementById("negeri").value = data.negeri || "";
        document.getElementById("telefon").value = data.telefon || "";
        
        document.getElementById("warisContainer").innerHTML = "";
        if(data.waris && data.waris.length > 0){
          data.waris.forEach(item => addWarisToDOM(item));
        } else {
          addWarisToDOM(); 
        }

        // MUAT NAIK SYARIKAT
        document.getElementById("syarikatUtamaContainer").innerHTML = "";
        if(data.senaraiSyarikat && data.senaraiSyarikat.length > 0){
            data.senaraiSyarikat.forEach(sykt => addSyarikatToDOM(sykt));
        } else if (data.namaSyarikat) {
            // Sokongan utk data lama (Single Company)
            addSyarikatToDOM({
                namaSyarikat: data.namaSyarikat, noSsm: data.noSsm, alamatSyarikat: data.alamatSyarikat, namaWakilSyarikat: data.namaWakilSyarikat,
                jumlahSaham: data.jumlahSaham, sahamPewasiat: data.sahamPewasiat, statusPemilikan: data.statusPemilikan, mekanismeAgihan: data.mekanismeAgihan,
                rakanKongsiList: data.rakanKongsiList, namaPartner: data.namaPartner, icPartner: data.icPartner, alamatPartner: data.alamatPartner, sahamPartner: data.sahamPartner,
                penerimaHibahSaham: data.penerimaHibahSaham, penerimaWakafZurri: data.penerimaWakafZurri
            });
        } else {
            addSyarikatToDOM();
        }
        
        populateWarisDropdowns();
        
          // ==========================================
        // ISI SEMULA MAKLUMAT WASI (DARI DATABASE)
        // ==========================================
        if (data.pilihanWasi1 === "pasangan" || data.pilihanWasi1 === "lain") {
            document.getElementById("pilihanWasi1").value = data.pilihanWasi1;
            document.getElementById("namaWasi1").value = data.namaWasi1 || "";
            document.getElementById("icWasi1").value = data.icWasi1 || "";
            document.getElementById("hubunganWasi1").value = data.hubunganWasi1 || "";
            document.getElementById("alamatWasi1").value = data.alamatWasi1 || "";
            document.getElementById("telefonWasi1").value = data.telefonWasi1 || "";
            document.getElementById("emailWasi1").value = data.emailWasi1 || "";
        } else if (data.pilihanWasi1 === "rtb") {
            document.getElementById("pilihanWasi1").value = "rtb";
        }
        
        // PENTING: "Trigger" butang dropdown secara automatik supaya sistem buka kotak yang betul
        const eventDropdown = new Event('change');
        if (document.getElementById("pilihanWasi1")) {
            document.getElementById("pilihanWasi1").dispatchEvent(eventDropdown);
        }
        
        // Isi Wasi 2 (Gantian)
        document.getElementById("namaWasi2").value = data.namaWasi2 || "";
        document.getElementById("icWasi2").value = data.icWasi2 || "";
        document.getElementById("hubunganWasi2").value = data.hubunganWasi2 || "";
        document.getElementById("alamatWasi2").value = data.alamatWasi2 || "";
        document.getElementById("telefonWasi2").value = data.telefonWasi2 || "";
        document.getElementById("emailWasi2").value = data.emailWasi2 || "";

        document.getElementById("pesananWasiat").value = data.pesananWasiat || "";
        
        document.getElementById("wasiatContainer").innerHTML = "";
        if(data.wasiatSatuPerTiga && data.wasiatSatuPerTiga.length > 0){
          data.wasiatSatuPerTiga.forEach(item=>addWasiatToDOM(item));
        }

        if(data.pemegangAmanah){
          document.getElementById("pilihanPemegangAmanah").value = data.pemegangAmanah.pilihan || "";
          document.getElementById("pilihanPemegangAmanah").dispatchEvent(new Event("change"));
          document.getElementById("jenisPemegangAmanah").value = data.pemegangAmanah.jenis || "";
          document.getElementById("jenisPemegangAmanah").dispatchEvent(new Event("change"));
          document.getElementById("namaPemegangAmanahPasangan").value = data.pemegangAmanah.nama || "";
          document.getElementById("namaPemegangAmanah").value = data.pemegangAmanah.nama || "";
          document.getElementById("icPemegangAmanah").value = data.pemegangAmanah.ic || "";
          document.getElementById("hubunganPemegangAmanah").value = data.pemegangAmanah.hubungan || "";
          document.getElementById("telefonPemegangAmanah").value = data.pemegangAmanah.telefon || "";
        }
        
      } else {
        addWarisToDOM(); 
        addWasiatToDOM();
        addSyarikatToDOM();
        document.getElementById("pilihanWasi1")?.dispatchEvent(new Event("change")); // ganti toggleWasi1() yang tidak wujud 
      }
    }); 

// ==========================================
// WASI TOGGLE LOGIC (DIKEMASKINI)
// ==========================================
const pilihanWasi1 = document.getElementById("pilihanWasi1");
const wasi1RTBSection = document.getElementById("wasi1RTBSection");
const wasi1ManualSection = document.getElementById("wasi1ManualSection");
const wasi1BorangSection = document.getElementById("wasi1BorangSection");
const wasi2Section = document.getElementById("wasi2Section");

// ELEMEN INPUT WASI 1
const namaWasi1 = document.getElementById("namaWasi1");
const icWasi1 = document.getElementById("icWasi1");
const hubunganWasi1 = document.getElementById("hubunganWasi1");
const alamatWasi1 = document.getElementById("alamatWasi1");
const telefonWasi1 = document.getElementById("telefonWasi1");

if (pilihanWasi1) {
    // Tambah huruf 'e' di dalam kurungan function(e)
    pilihanWasi1.addEventListener("change", function(e) {
        // 1. Reset dan sembunyikan semua kotak
        wasi1RTBSection.classList.add("hidden");
        wasi1ManualSection.classList.add("hidden");
        if(wasi2Section) wasi2Section.classList.add("hidden");
        
        // 2. Jika RTB
        if (this.value === "rtb") {
            wasi1RTBSection.classList.remove("hidden");
            
            // Kosongkan form input
            namaWasi1.value = "";
            icWasi1.value = "";
            hubunganWasi1.value = "";
            alamatWasi1.value = "";
            telefonWasi1.value = "";
            
            // HANYA keluar pop-up JIKA manusia yang klik (e.isTrusted) DAN status BUKAN PAID
            if (e.isTrusted && documentStatus !== "PAID") {
                alert(`NOTIS PELANTIKAN ${syarikatAmanahDetails.nama.toUpperCase()}\n\nHarap maklum dengan terma berikut:\n\n1. Caj pelantikan tambahan sebanyak RM${cajRTBServer} akan dikenakan.\n2. Kos pentadbiran pusaka akan dikenakan oleh pihak Syarikat Amanah berdasarkan peratusan nilai harta pada waktu urusan tuntutan pusaka kelak.`);
            }
        }
        // 3. Jika Pasangan ATAU Penama Lain
        else if (this.value === "pasangan" || this.value === "lain") {
            wasi1ManualSection.classList.remove("hidden");
            wasi1BorangSection.classList.remove("hidden");
            if(wasi2Section) wasi2Section.classList.remove("hidden");

           // Jika Pasangan (Tarik data auto dari Senarai Waris)
            if (this.value === "pasangan") {
                const namaWarisElems = document.querySelectorAll(".nacorporate");
                const icWarisElems = document.querySelectorAll(".icWaris");
                const hubunganWarisElems = document.querySelectorAll(".hubunganWaris");
                const telWarisElems = document.querySelectorAll(".telefonWaris");
                const alamatWarisElems = document.querySelectorAll(".alamatWaris");

                let indexPasangan = -1;

                // Cari jika ada waris yang hubungannya adalah suami / isteri
                for (let i = 0; i < hubunganWarisElems.length; i++) {
                    let hub = hubunganWarisElems[i].value.toLowerCase();
                    if (hub.includes("isteri") || hub.includes("suami") || hub.includes("pasangan")) {
                        indexPasangan = i;
                        break;
                    }
                }

                if (indexPasangan !== -1) {
                    // Berjaya jumpa! Tarik data waris tersebut
                    namaWasi1.value = namaWarisElems[indexPasangan].value || "";
                    icWasi1.value = icWarisElems[indexPasangan].value || "";
                    hubunganWasi1.value = hubunganWarisElems[indexPasangan].value || "Pasangan"; 
                    alamatWasi1.value = alamatWarisElems[indexPasangan].value || ""; 
                    telefonWasi1.value = telWarisElems[indexPasangan].value || ""; 
                    
                    // Kunci kotak
                    [namaWasi1, icWasi1, hubunganWasi1, alamatWasi1, telefonWasi1].forEach(el => {
                        el.readOnly = true;
                        el.classList.add("bg-gray-100", "cursor-not-allowed");
                    });
                } else {
                    // Jika tak jumpa rekod pasangan dalam senarai waris
                    alert("Tiada rekod Suami/Isteri dijumpai di bahagian 'Senarai Waris'.\n\nSila tambah mereka di Senarai Waris terlebih dahulu, atau pilih 'Individu Lain' jika anda mahu menaip secara manual.");
                    
                    // Reset dropdown
                    this.value = "";
                    wasi1ManualSection.classList.add("hidden");
                    wasi1BorangSection.classList.add("hidden");
                }
            }
            // Jika Lain (Buka semula kunci untuk edit manual)
            else {
                namaWasi1.value = "";
                icWasi1.value = "";
                hubunganWasi1.value = "";
                alamatWasi1.value = "";
                telefonWasi1.value = "";
                
                [namaWasi1, icWasi1, hubunganWasi1, alamatWasi1, telefonWasi1].forEach(el => {
                    el.readOnly = false;
                    el.classList.remove("bg-gray-100", "cursor-not-allowed");
                });
            }
        }
    });
}

    // WASIAT 1/3 & WARIS FUNCTIONS
    function addWasiatToDOM(item = {}){
        const html = `
        <div class="border rounded-xl p-4 space-y-3 mb-4">
            <input type="text" class="hartaWasiat w-full border rounded-lg p-3" placeholder="Butiran Harta" value="${item.harta || ''}">
            <input type="text" class="bahagianWasiat w-full border rounded-lg p-3" placeholder="Bahagian (RM atau %)" value="${item.bahagian || ''}" oninput="formatRM(this)">
            <input type="text" class="penerimaWasiat w-full border rounded-lg p-3" placeholder="Penerima" value="${item.penerima || ''}">
            <textarea class="notaWasiat w-full border rounded-lg p-3" placeholder="Nota">${item.nota || ''}</textarea>
            <button type="button" class="deleteRowBtn bg-red-600 text-white px-3 py-2 rounded-lg mt-3">Padam Wasiat</button>
        </div>`;
        document.getElementById("wasiatContainer").insertAdjacentHTML("beforeend", html);
    }

    function addWarisToDOM(item = {}){
        const html = `
        <div class="border rounded-xl p-4 space-y-3 mb-4">
            <input type="text" class="nacorporate w-full border rounded-lg p-3" placeholder="Nama Waris" value="${item.nama || ''}">
            <input type="text" class="icWaris w-full border rounded-lg p-3" placeholder="No IC" value="${item.ic || ''}">
            <input type="text" class="hubunganWaris w-full border rounded-lg p-3" placeholder="Hubungan" value="${item.hubungan || ''}">
            <input type="text" class="telefonWaris w-full border rounded-lg p-3" placeholder="No Telefon" value="${item.telefon || ''}">
            <div class="flex items-center gap-3">
                <label class="w-32 font-medium text-gray-700">Tarikh Lahir</label>
                <input type="date" class="tarikhLahirWaris flex-1 border rounded-lg p-3" value="${item.tarikhLahir || ''}">
            </div>
            <textarea class="alamatWaris w-full border rounded-lg p-3" placeholder="Alamat">${item.alamat || ''}</textarea>
            <select class="statusWaris w-full border rounded-lg p-3">
                <option value="">Status Waris</option>
                <option value="dewasa" ${item.status==="dewasa"?"selected":""}>Dewasa</option>
                <option value="bawah18" ${item.status==="bawah18"?"selected":""}>Bawah 18 Tahun</option>
                <option value="oku" ${item.status==="oku"?"selected":""}>OKU</option>
            </select>
            <button type="button" class="deleteRowBtn bg-red-600 text-white px-3 py-2 rounded-lg">Padam</button>
        </div>`;
        document.getElementById("warisContainer").insertAdjacentHTML("beforeend", html);
        populateWarisDropdowns();
        checkPemegangAmanah();
    }

    document.getElementById("addWasiatBtn").addEventListener("click", () => addWasiatToDOM());
    document.getElementById("addWarisBtn").addEventListener("click", () => addWarisToDOM());

    function populateWarisDropdowns(){
        const waris = [];
        document.querySelectorAll(".nacorporate").forEach((item,index)=>{
            waris.push({ nama: item.value, hubungan: document.querySelectorAll(".hubunganWaris")[index].value });
        });

        document.querySelectorAll(".namaPenerimaHibahSaham, .namaPenerimaWakafZurri").forEach(select => {
            const currentVal = select.getAttribute("data-selected") || select.value;
            select.innerHTML = `<option value="">Pilih Waris</option>`;
            waris.forEach(w => { if(w.nama) select.innerHTML += `<option value="${w.nama}" ${currentVal===w.nama?'selected':''}>${w.nama} (${w.hubungan})</option>`; });
        });

        const selectPasangan = document.getElementById("namaPemegangAmanahPasangan");
        if(selectPasangan){
            const currentValPasangan = selectPasangan.value;
            selectPasangan.innerHTML = `<option value="">Pilih Pasangan</option>`;
            waris.forEach(w=>{
                if(w.nama && (w.hubungan.toLowerCase().includes("isteri") || w.hubungan.toLowerCase().includes("suami"))){
                    selectPasangan.innerHTML += `<option value="${w.nama}">${w.nama} (${w.hubungan})</option>`;
                }
            });
            selectPasangan.value = currentValPasangan;
        }
    }

    function checkPemegangAmanah(){
        let perluAmanah = false;
        document.querySelectorAll(".statusWaris").forEach(select => { if(select.value === "bawah18" || select.value === "oku") perluAmanah = true; });
        const section = document.getElementById("sectionPemegangAmanah");
        perluAmanah ? section.classList.remove("hidden") : section.classList.add("hidden");
    }

    document.getElementById("pilihanPemegangAmanah").addEventListener("change",function(){
        this.value === "ya" ? document.getElementById("pemegangAmanahDetail").classList.remove("hidden") : document.getElementById("pemegangAmanahDetail").classList.add("hidden");
    });

    document.getElementById("jenisPemegangAmanah").addEventListener("change",function(){
        document.getElementById("namaPemegangAmanah").value = "";
        document.getElementById("icPemegangAmanah").value = "";
        document.getElementById("hubunganPemegangAmanah").value = "";
        document.getElementById("telefonPemegangAmanah").value = "";  
        if(this.value==="lain"){
            document.getElementById("namaPemegangAmanah").readOnly = false;
            document.getElementById("icPemegangAmanah").readOnly = false;
            document.getElementById("hubunganPemegangAmanah").readOnly = false;
            document.getElementById("telefonPemegangAmanah").readOnly = false;
            document.getElementById("pemegangAmanahLain").classList.remove("hidden");
            document.getElementById("pemegangAmanahPasangan").classList.add("hidden");
        } else if(this.value==="pasangan"){
            document.getElementById("namaPemegangAmanah").readOnly = true;
            document.getElementById("icPemegangAmanah").readOnly = true;
            document.getElementById("hubunganPemegangAmanah").readOnly = true;
            document.getElementById("telefonPemegangAmanah").readOnly = true;
            document.getElementById("pemegangAmanahPasangan").classList.remove("hidden");
            document.getElementById("pemegangAmanahLain").classList.add("hidden");
        } else {
            document.getElementById("pemegangAmanahPasangan").classList.add("hidden");
            document.getElementById("pemegangAmanahLain").classList.add("hidden");
        }
    });

    document.getElementById("namaPemegangAmanahPasangan").addEventListener("change",function(){
        const namaDipilih = this.value;
        const index = [...document.querySelectorAll(".nacorporate")].findIndex(x => x.value === namaDipilih);
        if(index < 0) return;
        document.getElementById("namaPemegangAmanah").value = document.querySelectorAll(".nacorporate")[index]?.value || "";
        document.getElementById("icPemegangAmanah").value = document.querySelectorAll(".icWaris")[index]?.value || "";
        document.getElementById("hubunganPemegangAmanah").value = document.querySelectorAll(".hubunganWaris")[index]?.value || "";
        document.getElementById("telefonPemegangAmanah").value = document.querySelectorAll(".telefonWaris")[index]?.value || "";
    });   

    // FILES (UPLOAD & DELETE)
    async function loadFiles(){
      const snapshot = await getDocs(collection(db, "users", currentUser.uid, `${c.kunci}Documents`));
      let html = "";
      snapshot.forEach((docSnap)=>{
        const data = docSnap.data();
        html += `
        <div id="doc-${docSnap.id}" class="bg-gray-100 p-4 rounded-xl space-y-3">
          <div class="flex justify-between items-center">
            <p class="text-sm font-medium text-gray-700">${data.namaLampiran || data.fileName}</p>
            <div class="flex items-center gap-3">
              <a href="${data.fileURL}" target="_blank" class="text-[#153638] font-semibold text-sm">Buka</a>
              <button type="button" class="deleteFileBtn bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-lg" data-id="${docSnap.id}" data-filename="${data.fileName}">Padam</button>
            </div>
          </div>
          ${data.fileName.toLowerCase().endsWith(".pdf") ? `<div class="pratontonPdf w-full rounded-lg border bg-white p-4 text-sm text-gray-400" data-url="${data.fileURL}">Memuatkan pratonton...</div>` : `<img src="${data.fileURL}" class="w-full rounded-lg border">`}
        </div>`;
      });
      document.getElementById("fileList").innerHTML = html || `<p class="text-xs text-gray-400">Tiada lampiran dimuat naik.</p>`;
      pratontonPdf(document.getElementById("fileList"));
    }

    document.getElementById("uploadBtn").addEventListener("click", async()=>{
      const fileInput = document.getElementById("fileInput");
      const namaLampiranInput = document.getElementById("namaLampiran");
      const file = fileInput.files[0];
      const namaLampiran = namaLampiranInput.value.trim();
      if(!namaLampiran) return alert("Sila masukkan Nama Lampiran.");
      if(!file) return alert("Sila pilih fail.");

  // Semak jenis & saiz fail
  const JENIS_OK = ["application/pdf","image/jpeg","image/png"];
  const sambungan = file.name.split(".").pop().toLowerCase();
  if(!JENIS_OK.includes(file.type) && !["pdf","jpg","jpeg","png"].includes(sambungan)){
    alert("Jenis fail tidak diterima. Sila muat naik PDF, JPG atau PNG sahaja.");
    return;
  }
  if(file.size > 50 * 1024 * 1024){
    alert("Saiz fail melebihi 50 MB. Sila kecilkan fail dan cuba lagi.");
    return;
  }
  const namaStorage = Date.now() + "_" + file.name.replace(/[\/#?]/g, "_");
  const btnUpload = document.getElementById("uploadBtn");
  const teksAsalBtn = btnUpload.textContent;
  btnUpload.disabled = true;
  btnUpload.textContent = "Memuat naik...";
  btnUpload.classList.add("opacity-60","cursor-wait");

      try{
        const storageRef = ref(storage, `${c.kunci}/` + currentUser.uid + "/" + namaStorage);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        await addDoc(collection(db, "users", currentUser.uid, `${c.kunci}Documents`), {
            fileName: namaStorage, namaAsal: file.name, namaLampiran: namaLampiran || file.name, fileURL: downloadURL, createdAt: new Date()
        });
        namaLampiranInput.value = ""; fileInput.value = "";
        await loadFiles();
      } catch(error){
        alert("Gagal muat naik: " + error.message);
      } finally{
    btnUpload.disabled = false;
    btnUpload.textContent = teksAsalBtn;
    btnUpload.classList.remove("opacity-60","cursor-wait");
  }
    });

    document.getElementById("fileList").addEventListener("click", async (e) => {
      if (e.target.classList.contains("deleteFileBtn")) {
        const docId = e.target.getAttribute("data-id");
        const fileName = e.target.getAttribute("data-filename");
        if (!confirm("Padam lampiran ini?")) return;
        try {
          await deleteDoc(doc(db, "users", currentUser.uid, `${c.kunci}Documents`, docId));
          await deleteObject(ref(storage, `${c.kunci}/` + currentUser.uid + "/" + fileName)).catch(e => { if (e.code !== "storage/object-not-found") throw e; });
          document.getElementById(`doc-${docId}`)?.remove();
        } catch (error) {
          alert("Gagal memadam fail: " + error.message);
        }
      }
    });

// SIMPAN DRAF ACTION
    document.getElementById("wasiatForm").addEventListener("submit", async(e)=>{
        e.preventDefault();
        
        const submitBtn = document.getElementById("submitBtn");
        submitBtn.disabled = true;
        submitBtn.innerText = "Menyimpan Maklumat...";

        try {
            // 1. Kutip Wasiat 1/3
            const wasiatSatuPerTiga = [];
            document.querySelectorAll(".hartaWasiat").forEach((item,index)=>{
                wasiatSatuPerTiga.push({
                    harta: document.querySelectorAll(".hartaWasiat")[index].value,
                    bahagian: document.querySelectorAll(".bahagianWasiat")[index].value,
                    penerima: document.querySelectorAll(".penerimaWasiat")[index].value,
                    nota: document.querySelectorAll(".notaWasiat")[index].value
                });
            });

            // 2. Kutip Waris
            const warisList = [];
            document.querySelectorAll(".nacorporate").forEach((item,index)=>{
                warisList.push({
                    nama: document.querySelectorAll(".nacorporate")[index].value,
                    ic: document.querySelectorAll(".icWaris")[index].value,
                    hubungan: document.querySelectorAll(".hubunganWaris")[index].value,
                    telefon: document.querySelectorAll(".telefonWaris")[index].value,
                    tarikhLahir: document.querySelectorAll(".tarikhLahirWaris")[index].value,
                    alamat: document.querySelectorAll(".alamatWaris")[index].value,
                    status: document.querySelectorAll(".statusWaris")[index].value
                });
            });          

            // 3. KUTIP SENARAI SYARIKAT (ARRAY)
            const senaraiSyarikat = [];
            document.querySelectorAll(".syarikat-item").forEach(block => {
                const rakanKongsiList = [];
                block.querySelectorAll(".rakanKongsiRow").forEach(row => {
                    rakanKongsiList.push({
                        nama: row.querySelector(".namaPartnerRow").value,
                        ic: row.querySelector(".icPartnerRow").value,
                        alamat: row.querySelector(".alamatPartnerRow").value,
                        saham: row.querySelector(".sahamPartnerRow").value
                    });
                });

                const penerimaHibahSaham = [];
                block.querySelectorAll(".penerimaHibahSahamRow").forEach(row => {
                    penerimaHibahSaham.push({
                        nama: row.querySelector(".namaPenerimaHibahSaham").value,
                        peratus: row.querySelector(".peratusHibahSaham").value
                    });
                });
                
                const penerimaWakafZurri = [];
                block.querySelectorAll(".penerimaWakafZurriRow").forEach(row => {
                    const selectEl = row.querySelector(".namaPenerimaWakafZurri");
                    const selectedText = selectEl.options[selectEl.selectedIndex]?.text || "";
                    const matchHubungan = selectedText.match(/\(([^)]+)\)/);
                    
                    penerimaWakafZurri.push({
                        nama: selectEl.value,
                        generasi: row.querySelector(".generasiWakafZurri").value,
                        hubungan: matchHubungan ? matchHubungan[1] : ""
                    });
                });

               senaraiSyarikat.push({
                    namaSyarikat: block.querySelector(".namaSyarikat").value,
                    noSsm: block.querySelector(".noSsm").value,
                    alamatSyarikat: block.querySelector(".alamatSyarikat").value,
                    namaWakilSyarikat: block.querySelector(".namaWakilSyarikat").value,
                    jumlahSaham: block.querySelector(".jumlahSaham").value,
                    sahamPewasiat: block.querySelector(".sahamPewasiat").value,
                    statusPemilikan: block.querySelector(".statusPemilikan").value,
                    mekanismeAgihan: block.querySelector(".mekanismeAgihan").value,
                    rakanKongsiList: rakanKongsiList,
                    penerimaHibahSaham: penerimaHibahSaham,
                    penerimaWakafZurri: penerimaWakafZurri,
                    
                    // --- DATA BARU WAKAF ZURRI ---
                    negeriMainWakaf: block.querySelector(".negeriMainWakaf")?.value || "", // <--- TAMBAH BARIS INI
                    jenisWakafZurri: block.querySelector(".jenisWakafZurri")?.value || "",
                    jenisHartaWakafZurri: block.querySelector(".jenisHartaWakafZurri")?.value || "",
                    nazir: {
                        nama: block.querySelector(".namaNazir")?.value || "",
                        ic: block.querySelector(".icNazir")?.value || "",
                        alamat: block.querySelector(".alamatNazir")?.value || ""
                    }
                });
                // Buang medan yang tiada dalam produk ini (kekal sama seperti borang asal)
                c.buangMedan.forEach(k => delete senaraiSyarikat[senaraiSyarikat.length - 1][k]);
            }); // <-- Tutup forEach syarikat-item

            // 4. Kutip Maklumat Wasi
const pilihanWasi1Val = document.getElementById("pilihanWasi1").value;
let finalNamaWasi1, finalIcWasi1, finalHubunganWasi1, finalAlamatWasi1, finalTelefonWasi1, finalEmailWasi1 = "";

if (pilihanWasi1Val === "rtb") {
    // JIKA PILIH SYARIKAT AMANAH
    finalNamaWasi1 = syarikatAmanahDetails.nama;
    finalIcWasi1 = syarikatAmanahDetails.noPendaftaran;
    finalHubunganWasi1 = "Syarikat Amanah";
    finalAlamatWasi1 = syarikatAmanahDetails.alamat;
    finalTelefonWasi1 = syarikatAmanahDetails.telefon;

} else {
    // JIKA PILIH PASANGAN ATAU PENAMA LAIN
    // Sistem akan kutip data dari kotak input (sama ada diisi manual atau auto-fill)
    finalNamaWasi1 = document.getElementById("namaWasi1").value.trim();
    finalIcWasi1 = document.getElementById("icWasi1").value.trim();
    finalHubunganWasi1 = document.getElementById("hubunganWasi1").value.trim();
    finalAlamatWasi1 = document.getElementById("alamatWasi1").value.trim();
    finalTelefonWasi1 = document.getElementById("telefonWasi1").value.trim();
    finalEmailWasi1 = document.getElementById("emailWasi1").value.trim();
}

// Alamat Pewasiat (Kekal sama)
const alamat1 = document.getElementById("alamat1").value.trim();
const alamat2 = document.getElementById("alamat2").value.trim();
const poskod = document.getElementById("poskod").value.trim();
const bandar = document.getElementById("bandar").value.trim();
const negeri = document.getElementById("negeri").value.trim();
          
            // 5. Hantar ke Firestore
            await setDoc(doc(db, "users", currentUser.uid, c.kunci, "maklumat"), {
                nama: document.getElementById("nama").value,
                ic: document.getElementById("ic").value,
                alamat1: alamat1, alamat2: alamat2, poskod: poskod, bandar: bandar, negeri: negeri,
                alamat: [alamat1, alamat2, `${poskod} ${bandar}`.trim(), negeri].filter(Boolean).join(", "),
                telefon: document.getElementById("telefon").value,
                
                senaraiSyarikat: senaraiSyarikat, // Array Data Syarikat
                
                pilihanWasi1: document.getElementById("pilihanWasi1").value,
    namaWasi1: finalNamaWasi1,
    icWasi1: finalIcWasi1,
    hubunganWasi1: finalHubunganWasi1,
    alamatWasi1: finalAlamatWasi1,
    telefonWasi1: finalTelefonWasi1,
    emailWasi1: finalEmailWasi1, // RTB: kosong (tidak diemel)
                
                namaWasi2: document.getElementById("namaWasi2").value,
                icWasi2: document.getElementById("icWasi2").value,
                hubunganWasi2: document.getElementById("hubunganWasi2").value,
                alamatWasi2: document.getElementById("alamatWasi2").value,
                telefonWasi2: document.getElementById("telefonWasi2").value,
                emailWasi2: document.getElementById("emailWasi2").value.trim(),
                
                wasiatSatuPerTiga: wasiatSatuPerTiga,  
                pesananWasiat: document.getElementById("pesananWasiat").value,  
                waris: warisList,      
                
                pemegangAmanah: {
                    pilihan: document.getElementById("pilihanPemegangAmanah").value,
                    jenis: document.getElementById("jenisPemegangAmanah").value,
                    nama: document.getElementById("namaPemegangAmanah")?.value || "",
                    ic: document.getElementById("icPemegangAmanah")?.value || "",
                    hubungan: document.getElementById("hubunganPemegangAmanah")?.value || "",
                    telefon: document.getElementById("telefonPemegangAmanah")?.value || ""
                },              
              
                createdAt: new Date(),
                updatedAt: new Date()
            }, { merge: true });

            document.getElementById("status").innerHTML = "Maklumat berjaya disimpan.";
            submitBtn.innerText = "Simpan Draf";
            submitBtn.disabled = false;
            
            setTimeout(() => { document.getElementById("status").innerHTML = ""; }, 3000);

        } catch(error) {
            console.error("Ralat Submit:", error);
            alert("Ralat semasa menyimpan: " + error.message);
            submitBtn.innerText = "Simpan Draf";
            submitBtn.disabled = false;
        }
    });
    
    document.addEventListener('input', function (e) {
        let target = e.target;
        if (target.tagName !== 'INPUT') return;
        let val = target.value;
        let identifier = (target.id || target.className).toLowerCase();

        if (target.classList.contains('namaSyarikat') || target.id === 'namaSyarikat') {
            target.value = val.toUpperCase();
        } else if (identifier.includes('nama') || identifier.includes('penama') || identifier.includes('nacorporate')) {
            target.value = val.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
        }

        if (identifier.includes('ic') || identifier.includes('kad pengenalan')) {
            let cleanVal = val.replace(/\D/g, '');
            let formatted = '';
            if (cleanVal.length > 0) formatted += cleanVal.substring(0, 6);
            if (cleanVal.length > 6) formatted += '-' + cleanVal.substring(6, 8);
            if (cleanVal.length > 8) formatted += '-' + cleanVal.substring(8, 12);
            target.value = formatted;
        } 
        else if (identifier.includes('ssm')) {
            target.value = val.replace(/[^0-9-a-zA-Z]/g, '').toUpperCase();
        }

        if (identifier.includes('telefon') || identifier.includes('phone') || identifier.includes('tel')) {
            let cleanVal = val.replace(/\D/g, '');
            let formatted = '';
            if (cleanVal.length > 0) formatted += cleanVal.substring(0, 3);
            if (cleanVal.length > 3) formatted += '-' + cleanVal.substring(3, 11);
            target.value = formatted;
        }
    });
}
