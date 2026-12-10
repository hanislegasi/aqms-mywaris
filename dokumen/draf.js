// =====================================================================
// PRATONTON DRAF (preview-draf-*.html) — ringkasan borang sebelum hantar.
// Satu sumber untuk 8 produk. Halaman hanya urus log masuk & butang Hantar.
// Semua teks pengguna ditapis (esc) — tiada "undefined", ruangan kosong = "Tiada …".
// =====================================================================
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { pratontonPdf } from "../pratonton-lampiran.js";

const e = (s) => String(s ?? "").replace(/[&<>"'`]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" }[c]));
const ada = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const n = (v) => ada(v) ? e(v) : "-";                     // nilai atau "-"
const nombor = (v) => ada(v) ? e(String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",")) : "-";
const peratus = (v) => ada(v) ? `${e(String(v).replace(/%$/, ""))}%` : "-";

const KOSONG = (teks) => `<p class="text-gray-500 text-sm italic">${teks}</p>`;
const baris = (label, nilai) => `<p><strong>${label}:</strong> ${nilai}</p>`;
const kotak = (isi) => `<div class="border rounded-lg p-3 mb-3 bg-white">${isi}</div>`;
const seksyen = (tajuk, isi) => `
<div class="bg-gray-50 rounded-xl p-5 border">
    <h2 class="text-xl font-bold text-[#153638] mb-3">${tajuk}</h2>
    ${isi}
</div>`;
const senarai = (arr, fn, tiada) => (Array.isArray(arr) && arr.length) ? arr.map(fn).join("") : KOSONG(tiada);

const LABEL = { milikPenuh: "Milik Penuh", perkongsian: "Perkongsian Nama", faraid: "Faraid", hibah: "Hibah", sepencarian: "Harta Sepencarian", wasiat: "Wasiat" };
const lbl = (v) => n(LABEL[v] || v);
const STATUS_WARIS = { bawah18: "Bawah 18 Tahun", oku: "OKU", dewasa: "Dewasa" };

function alamatPenuh(d) {
    const a = [d.alamat1, d.alamat2, [d.poskod, d.bandar].filter(ada).join(" "), d.negeri].filter(ada).join(", ");
    return a || d.alamat || "";
}

// ---------- Bahagian sepunya ----------
function butiran(d, tajuk) {
    return seksyen(tajuk, baris("Nama", n(d.nama)) + baris("No IC", n(d.ic)) + baris("Telefon", n(d.telefon)) + baris("Alamat", n(alamatPenuh(d))));
}

function wasi(d) {
    const rtb = d.pilihanWasi1 === "rtb";
    const w1 = `<p class="text-xs font-bold text-gray-400 mb-2 tracking-wider">WASI PERTAMA${rtb ? " (SYARIKAT AMANAH)" : ""}</p>`
        + baris("Nama", n(d.namaWasi1)) + baris(rtb ? "No Syarikat" : "No IC", n(d.icWasi1))
        + (rtb ? "" : baris("Hubungan", n(d.hubunganWasi1))) + baris("Telefon", n(d.telefonWasi1)) + (rtb ? "" : baris("Emel", n(d.emailWasi1))) + baris("Alamat", n(d.alamatWasi1));
    const w2 = `<p class="text-xs font-bold text-gray-400 mb-2 tracking-wider">WASI KEDUA (GANTIAN)</p>`
        + baris("Nama", n(d.namaWasi2)) + baris("No IC", n(d.icWasi2)) + baris("Hubungan", n(d.hubunganWasi2))
        + baris("Telefon", n(d.telefonWasi2)) + baris("Emel", n(d.emailWasi2)) + baris("Alamat", n(d.alamatWasi2));
    return `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">${kotak(w1)}${kotak(w2)}</div>`;
}

function wasiat13(d) {
    return senarai(d.wasiatSatuPerTiga, (x, i) => kotak(
        `<p><strong>${i + 1}. ${n(x.harta)}</strong></p>` + baris("Bahagian", n(x.bahagian)) + baris("Penerima", n(x.penerima)) + baris("Nota", n(x.nota))
    ), "Tiada Wasiat 1/3 direkodkan.");
}

function pesanan(d) {
    return ada(d.pesananWasiat) ? `<p class="whitespace-pre-wrap">${e(d.pesananWasiat)}</p>` : KOSONG("Tiada pesanan.");
}

function waris(d) {
    return senarai(d.waris, (w, i) => kotak(
        `<p><strong>${i + 1}. ${n(w.nama)}</strong></p>` + baris("No IC", n(w.ic)) + baris("Hubungan", n(w.hubungan))
        + baris("Telefon", n(w.telefon)) + baris("Status", n(STATUS_WARIS[w.status] || w.status))
    ), "Tiada senarai waris.");
}

function pemegangAmanah(d) {
    const p = d.pemegangAmanah || {};
    if (p.pilihan === "tidak") return KOSONG("Sama seperti Wasi yang dilantik.");
    if (!ada(p.nama)) return KOSONG("Tiada Pemegang Amanah.");
    return kotak(baris("Nama", n(p.nama)) + baris("No IC", n(p.ic)) + baris("Hubungan", n(p.hubungan)) + baris("Telefon", n(p.telefon)));
}

// ---------- Peribadi: harta & hutang ----------
function penerimaKhas(x) {
    let h = "";
    const pr = (arr, label) => {
        const a = (Array.isArray(arr) ? arr : []).filter(p => ada(p?.nama));
        if (a.length) h += baris(label, a.map(p => `${e(p.nama)}${ada(p.peratus) ? ` (${peratus(p.peratus)})` : ""}`).join(", "));
    };
    pr(x.penerimaHibah, "Penerima Hibah");
    pr(x.penerimaHibahTakAlih, "Penerima Hibah");
    pr(x.penerimaSepencarian, "Penerima Harta Sepencarian");
    pr(x.penerimaSepencarianTakAlih, "Penerima Harta Sepencarian");
    return h;
}

function hartaAlih(d) {
    return senarai(d.hartaAlih, (x, i) => kotak(
        `<p><strong>${i + 1}. ${n(x.nama)}</strong></p>` + baris("No Rujukan", n(x.rujukan)) + baris("Pemilikan", lbl(x.pemilikan))
        + baris("Nilai", n(x.nilai)) + baris("Kategori", lbl(x.kategori)) + penerimaKhas(x)
    ), "Tiada harta alih.");
}

function hartaTakAlih(d) {
    return senarai(d.hartaTakAlih, (x, i) => kotak(
        `<p><strong>${i + 1}. ${n(x.nama)}</strong></p>` + baris("No Geran", n(x.rujukan)) + baris("Pemilikan", lbl(x.pemilikan))
        + baris("Nilai", n(x.nilai)) + baris("Alamat", n(x.alamat)) + baris("Kategori", lbl(x.kategori)) + penerimaKhas(x)
    ), "Tiada harta tak alih.");
}

// Penama/penerima: struktur baru (waris / lain) + struktur lama (medan terus)
function senaraiPenama(jenis, arrWaris, lain, lama) {
    let orang = [];
    if (jenis === "waris") orang = (arrWaris || []);
    else if (jenis === "lain" || lain) orang = lain ? [lain] : [];
    if (!orang.length && lama && ada(lama.nama)) orang = [lama];
    if (!orang.length) return baris("Penama", "-");
    return orang.map((p, i) => `<div class="mt-2 pt-2 border-t">`
        + `<p><strong>${orang.length > 1 ? `Penama ${i + 1}` : "Penama"}:</strong> ${n(p.nama)}</p>`
        + baris("IC", n(p.ic)) + baris("Hubungan", n(p.hubungan)) + baris("Bahagian", peratus(p.bahagian)) + `</div>`).join("");
}

function hartaBerpenama(d) {
    return senarai(d.hartaBerpenama, (x, i) => kotak(
        `<p><strong>${i + 1}. ${n(x.jenis)}</strong></p>` + baris("No Akaun", n(x.akaun))
        + senaraiPenama(x.jenisPenama, x.penamaWaris, x.penamaLain, { nama: x.penama, ic: x.ic, hubungan: x.hubungan, bahagian: x.bahagian })
    ), "Tiada harta berpenama.");
}

function takaful(d) {
    return senarai(d.takaful, (x, i) => kotak(
        `<p><strong>${i + 1}. ${n(x.syarikat)}</strong></p>` + baris("No Polisi", n(x.polisi))
        + senaraiPenama(x.jenisPenerima, x.penerimaWaris, x.penerimaLain, { nama: x.penerima, ic: x.ic, hubungan: x.hubungan, bahagian: x.bahagian })
    ), "Tiada takaful.");
}

function hutang(arr, tiada) {
    return senarai(arr, (x, i) => kotak(
        `<p><strong>${i + 1}. ${n(x.nama)}</strong></p>` + baris("Jenis Hutang", n(x.jenis)) + baris("Baki Hutang", n(x.baki)) + baris("Kaedah Penyelesaian", n(x.kaedah))
    ), tiada);
}

// ---------- Korporat ----------
const MEKANISME = { buysell: "Buy-Sell Agreement (Perjanjian Jual Beli Saham)", hibah: "Hibah Saham Mutlak", wakafzurri: "Wakaf Saham Zurri (Pewarisan Keturunan)" };
const JENIS_WAKAF = { munjiz: "Wakaf Serta-Merta (Munjiz)", muallaq: "Wakaf Selepas Kematian (Mu'allaq)" };
const HARTA_WAKAF = { ain: "Wakaf Saham Penuh ('Ain)", manfaah: "Wakaf Hasil/Dividen Sahaja (Manfaah)" };

function syarikat(d) {
    const list = Array.isArray(d.senaraiSyarikat) && d.senaraiSyarikat.length ? d.senaraiSyarikat : (ada(d.namaSyarikat) ? [d] : []);
    if (!list.length) return KOSONG("Tiada syarikat direkodkan.");
    return list.map((s, i) => {
        let h = `<div class="mb-5 p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h4 class="font-bold text-[#153638] text-lg border-b pb-2 mb-3">Syarikat ${i + 1}: ${n(s.namaSyarikat)}</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm mb-4">
                ${baris("No. Pendaftaran (SSM)", n(s.noSsm || s.noPendaftaran))}
                ${baris("Jumlah Saham Keseluruhan", `${nombor(s.jumlahSaham)} Unit`)}
                <p class="md:col-span-2"><strong>Alamat Berdaftar:</strong> ${n(s.alamatSyarikat)}</p>
                ${baris("Saham Milik Pewasiat", `${nombor(s.sahamPewasiat)} Unit`)}
                ${baris("Status Pemilikan", s.statusPemilikan === "rakankongsi" ? "Dimiliki Bersama Rakan Kongsi" : "Pemilik Tunggal")}
                <p class="md:col-span-2 text-blue-700 mt-2"><strong>Mekanisme Agihan:</strong> ${n(MEKANISME[s.mekanismeAgihan])}</p>
            </div>`;
        if (s.mekanismeAgihan === "buysell") {
            const rk = Array.isArray(s.rakanKongsiList) && s.rakanKongsiList.length ? s.rakanKongsiList
                : (ada(s.namaPartner) ? [{ nama: s.namaPartner, ic: s.icPartner, saham: s.sahamPartner }] : []);
            h += `<div class="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <p class="font-bold text-blue-800 border-b border-blue-200 pb-2 mb-2">Maklumat Rakan Kongsi</p>
                ${rk.length ? rk.map((r, j) => `<p class="text-sm mb-1">${j + 1}. <strong>${n(r.nama)}</strong> (${n(r.ic)}) - ${nombor(r.saham)} Unit</p>`).join("") : KOSONG("Tiada rakan kongsi dimasukkan.")}
            </div>`;
        } else if (s.mekanismeAgihan === "hibah") {
            const p = s.penerimaHibahSaham || [];
            h += `<div class="p-4 bg-green-50 border border-green-200 rounded-xl">
                <p class="font-bold text-green-800 border-b border-green-200 pb-2 mb-2">Penerima Hibah Saham</p>
                ${p.length ? p.map((x, j) => `<p class="text-sm mb-1">${j + 1}. <strong>${n(x.nama)}</strong> (${peratus(x.peratus)})</p>`).join("") : KOSONG("Tiada penerima dimasukkan.")}
            </div>`;
        } else if (s.mekanismeAgihan === "wakafzurri") {
            const p = s.penerimaWakafZurri || [];
            const nazir = typeof s.nazir === "object" && s.nazir ? s.nazir : { nama: s.nazir };
            h += `<div class="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                <p class="font-bold text-purple-800 border-b border-purple-200 pb-2 mb-2">Maklumat Wakaf Zurri</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm mb-4">
                    ${baris("Kuat Kuasa", n(JENIS_WAKAF[s.jenisWakafZurri] || s.jenisWakafZurri))}
                    ${baris("Jenis Harta", n(HARTA_WAKAF[s.jenisHartaWakafZurri] || s.jenisHartaWakafZurri))}
                    <p class="md:col-span-2"><strong>Nazir Dicadangkan:</strong> ${n(nazir.nama)}${ada(nazir.ic) ? ` (${e(nazir.ic)})` : ""}</p>
                </div>
                <p class="font-bold text-purple-800 border-b border-purple-200 pb-2 mb-2">Penerima Manfaat Wakaf Saham Zurri</p>
                ${p.length ? p.map((x, j) => `<p class="text-sm mb-1">${j + 1}. <strong>${n(x.nama)}</strong>${ada(x.hubungan) ? ` – ${e(x.hubungan)}` : ""} (${n(x.generasi || x.peratus)})</p>`).join("") : KOSONG("Tiada penerima dimasukkan.")}
            </div>`;
        }
        return h + `</div>`;
    }).join("");
}

// ---------- Lampiran ----------
async function lampiran(db, uid, koleksi) {
    const snap = await getDocs(collection(db, "users", uid, koleksi));
    if (snap.empty) return KOSONG("Tiada lampiran dimuat naik.");
    let h = "";
    snap.forEach(dk => {
        const f = dk.data();
        const nama = f.namaLampiran || f.fileName || "Lampiran";
        const url = String(f.fileURL || "");
        const selamat = /^https:\/\//i.test(url) || /^http:\/\/localhost/i.test(url) ? url : "";
        const pdf = String(f.fileName || url).toLowerCase().split("?")[0].endsWith(".pdf");
        h += `<div class="bg-gray-100 p-4 rounded-xl space-y-3">
            <div class="flex justify-between items-center gap-3">
                <p class="text-sm font-medium text-gray-700 break-all">${e(nama)}</p>
                ${selamat ? `<a href="${e(selamat)}" target="_blank" rel="noopener" class="text-[#153638] font-semibold hover:underline shrink-0">Buka</a>` : ""}
            </div>
            ${!selamat ? "" : pdf
                ? `<div class="pratontonPdf w-full rounded-lg border bg-white p-4 text-sm text-gray-500" data-url="${e(selamat)}">Memuatkan pratonton PDF...</div>`
                : `<img src="${e(selamat)}" class="w-full max-h-[480px] object-contain rounded-lg border bg-white" alt="${e(nama)}">`}
        </div>`;
    });
    return h;
}

/**
 * Papar ringkasan draf dalam #drafIsi.
 * @param o.jenis   "peribadi" | "korporat"
 * @param o.koleksi koleksi lampiran, cth "wasiatDocuments"
 */
export async function paparDraf({ db, uid, data, jenis, koleksi }) {
    const d = data || {};
    let h = "";
    if (jenis === "korporat") {
        h += butiran(d, "1. Butiran Pewasiat");
        h += seksyen("2. Senarai Waris", waris(d));
        h += seksyen("3. Maklumat Syarikat & Mekanisme Agihan", syarikat(d));
        h += seksyen("4. Pelantikan Wasi", wasi(d));
        h += seksyen("5. Wasiat 1/3", wasiat13(d));
        h += seksyen("6. Pesanan Wasiat", pesanan(d));
        h += seksyen("7. Pemegang Amanah", pemegangAmanah(d));
    } else {
        h += butiran(d, "1. Butiran Pewasiat");
        h += seksyen("2. Pelantikan Wasi", wasi(d));
        h += seksyen("3. Wasiat 1/3", wasiat13(d));
        h += seksyen("4. Pesanan Wasiat", pesanan(d));
        h += seksyen("5. Senarai Waris", waris(d));
        h += seksyen("6. Pemegang Amanah", pemegangAmanah(d));
        h += seksyen("7A. Harta Alih", hartaAlih(d));
        h += seksyen("7B. Harta Tak Alih", hartaTakAlih(d));
        h += seksyen("7C. Harta Berpenama", hartaBerpenama(d));
        h += seksyen("7D. Takaful", takaful(d));
        h += seksyen("8A. Pemiutang", hutang(d.pemiutang, "Tiada pemiutang."));
        h += seksyen("8B. Penghutang", hutang(d.penghutang, "Tiada penghutang."));
    }
    h += `<div><h2 class="text-2xl font-bold text-[#153638] mb-4">Lampiran Dokumen</h2>
        <div id="lampiranList" class="space-y-3">${await lampiran(db, uid, koleksi)}</div></div>`;
    const bekas = document.getElementById("drafIsi");
    bekas.innerHTML = h;
    pratontonPdf(bekas); // tak perlu tunggu
}
