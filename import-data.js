// =====================================================================
// IMPORT DATA ANTARA BORANG PRODUK (wasiat, hibah, sepencarian, mawaris,
// korporat premium/tunggal/kongsi/zurri)
// - Butang "Import Data" hanya keluar jika borang semasa masih kosong
//   dan pelanggan sudah isi produk lain.
// - Diimport: maklumat peribadi, waris, wasi 1 & 2, pemegang amanah,
//   pesanan wasiat. Harta & bahagian khas perniagaan TIDAK diimport.
// - Data tidak disimpan sehingga pelanggan tekan "Simpan Draf".
// =====================================================================
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const PRODUK = [
    { key: "wasiat", nama: "Wasiat" },
    { key: "hibah", nama: "Hibah" },
    { key: "sepencarian", nama: "Harta Sepencarian" },
    { key: "mawaris", nama: "Mawaris" },
    { key: "corporate", nama: "Mawaris Korporat (Premium)" },
    { key: "corporate_tunggal", nama: "Mawaris Korporat (Milikan Tunggal)" },
    { key: "corporate_kongsi", nama: "Mawaris Korporat (Rakan Kongsi)" },
    { key: "corporate_zurri", nama: "Mawaris Korporat (Wakaf Zurri)" }
];

const STATUS_BORANG_TERKUNCI = ["PENDING_APPROVAL", "PAID", "APPROVED", "COMPLETED"];

function masa(d) {
    const t = d.updatedAt || d.createdAt;
    if (!t) return 0;
    if (typeof t.toMillis === "function") return t.toMillis();
    const n = new Date(t).getTime();
    return isNaN(n) ? 0 : n;
}

function ada(d) {
    return !!(d && (String(d.nama || "").trim() || String(d.ic || "").trim()));
}

function setNilai(id, v) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = v || "";
}

function setPilihan(id, v) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = v || "";
    el.dispatchEvent(new Event("change", { bubbles: true }));
}

function borangAdaData() {
    return ["nama", "ic"].some(id => {
        const el = document.getElementById(id);
        return el && el.value.trim();
    });
}

function isiWaris(senarai) {
    const bekas = document.getElementById("warisContainer");
    const butang = document.getElementById("addWarisBtn");
    if (!bekas || !butang) return;
    bekas.innerHTML = "";
    const baris = (senarai && senarai.length) ? senarai : [{}];
    baris.forEach(w => {
        butang.click(); // guna fungsi tambah waris borang itu sendiri
        const row = bekas.lastElementChild;
        if (!row) return;
        const isi = (sel, v) => { const el = row.querySelector(sel); if (el) el.value = v || ""; };
        isi(".namaWaris, .nacorporate", w.nama);
        isi(".icWaris", w.ic);
        isi(".hubunganWaris", w.hubungan);
        isi(".telefonWaris", w.telefon);
        isi(".tarikhLahirWaris", w.tarikhLahir);
        isi(".alamatWaris", w.alamat);
        isi(".statusWaris", w.status);
        // Maklumkan borang supaya pilihan waris (dropdown) & pemegang amanah dikemas kini
        row.querySelectorAll(".namaWaris, .nacorporate, .hubunganWaris, .statusWaris")
            .forEach(el => el.dispatchEvent(new Event("change", { bubbles: true })));
    });
}

function isiWasi(d) {
    const pilihan = document.getElementById("pilihanWasi1");
    // Jika wasi 1 asal ialah Syarikat Amanah (RTB), jangan salin (RTB dipilih sendiri di borang)
    if (d.pilihanWasi1 !== "rtb") {
        if (pilihan) setPilihan("pilihanWasi1", "lain"); // ini mengosongkan medan, jadi isi selepasnya
        setNilai("namaWasi1", d.namaWasi1);
        setNilai("icWasi1", d.icWasi1);
        setNilai("hubunganWasi1", d.hubunganWasi1);
        setNilai("alamatWasi1", d.alamatWasi1);
        setNilai("telefonWasi1", d.telefonWasi1);
        setNilai("emailWasi1", d.emailWasi1);
    }
    setNilai("namaWasi2", d.namaWasi2);
    setNilai("icWasi2", d.icWasi2);
    setNilai("hubunganWasi2", d.hubunganWasi2);
    setNilai("alamatWasi2", d.alamatWasi2);
    setNilai("telefonWasi2", d.telefonWasi2);
    setNilai("emailWasi2", d.emailWasi2);
}

function isiPemegangAmanah(p) {
    if (!p || !p.pilihan) return;
    setPilihan("pilihanPemegangAmanah", p.pilihan);
    if (p.pilihan !== "ya") return;
    setPilihan("jenisPemegangAmanah", p.jenis);
    setNilai("namaPemegangAmanahPasangan", p.nama);
    setNilai("namaPemegangAmanah", p.nama);
    setNilai("icPemegangAmanah", p.ic);
    setNilai("hubunganPemegangAmanah", p.hubungan);
    setNilai("telefonPemegangAmanah", p.telefon);
}

function importData(d) {
    setNilai("nama", d.nama);
    setNilai("ic", d.ic);
    setNilai("alamat1", d.alamat1);
    setNilai("alamat2", d.alamat2);
    setNilai("poskod", d.poskod);
    setNilai("bandar", d.bandar);
    setNilai("negeri", d.negeri);
    setNilai("telefon", d.telefon);
    isiWaris(d.waris);
    isiWasi(d);
    setNilai("pesananWasiat", d.pesananWasiat);
    isiPemegangAmanah(d.pemegangAmanah);
}

function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export async function pasangImportData({ db, uid, produk }) {
    try {
        const form = document.getElementById("wasiatForm");
        if (!form || !uid) return;

        // 1. Borang semasa mesti masih kosong & belum dihantar/dibayar
        const sendiri = await getDoc(doc(db, "users", uid, produk, "maklumat"));
        if (sendiri.exists()) {
            const s = sendiri.data();
            if (ada(s) || STATUS_BORANG_TERKUNCI.includes(s.status)) return;
        }

        // 2. Cari produk lain yang sudah diisi
        const hasil = await Promise.all(PRODUK.filter(p => p.key !== produk).map(async p => {
            const snap = await getDoc(doc(db, "users", uid, p.key, "maklumat"));
            return snap.exists() && ada(snap.data()) ? { ...p, data: snap.data() } : null;
        }));
        const sumber = hasil.filter(Boolean).sort((a, b) => masa(b.data) - masa(a.data));
        if (!sumber.length) return;

        // 3. Papar kad import di atas borang
        const kad = document.createElement("div");
        kad.id = "kadImportData";
        kad.className = "bg-green-50 border border-green-300 rounded-xl p-4 mb-4";
        const pilihanHtml = sumber.length > 1
            ? `<select id="importSumber" class="w-full border border-green-300 rounded-lg p-3 mt-3 bg-white">
                 ${sumber.map((s, i) => `<option value="${i}">${esc(s.nama)}</option>`).join("")}
               </select>`
            : `<p class="text-sm text-gray-700 mt-1">Sumber: <b>${esc(sumber[0].nama)}</b></p>`;
        kad.innerHTML = `
            <p class="font-bold text-green-800">Anda sudah mengisi borang lain.</p>
            <p class="text-sm text-gray-700 mt-1">Import maklumat peribadi, waris, wasi dan pemegang amanah supaya tidak perlu isi semula. Harta tidak diimport.</p>
            ${pilihanHtml}
            <button type="button" id="btnImportData" class="mt-3 bg-green-700 text-white px-4 py-2 rounded-lg font-semibold">Import Data</button>`;
        form.insertAdjacentElement("afterbegin", kad);

        document.getElementById("btnImportData").addEventListener("click", () => {
            const idx = Number(document.getElementById("importSumber")?.value || 0);
            const pilih = sumber[idx];
            if (borangAdaData() && !confirm("Maklumat yang sudah ada dalam borang ini akan diganti. Teruskan?")) return;
            importData(pilih.data);
            kad.className = "bg-yellow-50 border border-yellow-300 rounded-xl p-4 mb-4";
            kad.innerHTML = `<p class="font-bold text-yellow-800">Data diimport daripada ${esc(pilih.nama)}.</p>
                <p class="text-sm text-gray-700 mt-1">Sila semak. Data belum disimpan; tekan <b>Simpan Draf</b> bila siap.</p>`;
        });
    } catch (e) {
        console.error("Import data tidak dapat dipasang:", e);
    }
}
