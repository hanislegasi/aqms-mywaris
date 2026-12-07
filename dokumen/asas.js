// =====================================================================
// FUNGSI KONGSI DOKUMEN (semua produk)
// =====================================================================

// Jadual maklumat (dahulu "Lampiran A–H") -> "Jadual 1–8".
// Lampiran kini hanya untuk fail yang dimuat naik (gambar / PDF), bermula A.
// Dipanggil pada kandungan wasiat SAHAJA (sebelum lampiran fail ditambah),
// supaya tajuk lampiran fail tidak ikut ditukar.
const NOMBOR = (huruf) => huruf.toUpperCase().charCodeAt(0) - 64; // A=1 ... H=8

export function tukarLampiranKeJadual(html) {
    return String(html || "")
        // Tajuk: "LAMPIRAN A : SENARAI WARIS" -> "JADUAL 1 : SENARAI WARIS"
        .replace(/LAMPIRAN\s+([A-H])\s*:/g, (m, h) => `JADUAL ${NOMBOR(h)} :`)
        // Tajuk sambungan yang tiada huruf
        .replace(/LAMPIRAN\s*:\s*SENARAI HARTA TAK ALIH/g, "JADUAL 4 : SENARAI HARTA TAK ALIH")
        .replace(/LAMPIRAN\s*:\s*SENARAI HARTA ALIH/g, "JADUAL 3 : SENARAI HARTA ALIH")
        // Rujukan dalam ayat: "sebagai Lampiran A" -> "sebagai Jadual 1"
        .replace(/\bLampiran\s+([A-H])\b/g, (m, h) => `Jadual ${NOMBOR(h)}`);
}

// Baris isi kandungan "• Jadual" (diletak selepas "• Pesanan Kepada Waris")
export const TOC_JADUAL = `
                                <div class="flex items-end w-full">
                                    <span class="text-[14px] font-medium uppercase tracking-wide whitespace-nowrap opacity-90">• Jadual</span>
                                    <div class="flex-grow border-b-[2px] border-dotted border-[#153638]/30 mx-4 relative top-[-5px]"></div>
                                    <span id="tocWasiat_jadual" class="text-[14px] font-bold">-</span>
                                </div>`;

// Masukkan baris "• Jadual" selepas baris Pesanan dalam rangka dokumen
// (korporat: selepas baris "Dokumen Wasiat Korporat", id tocWasiat, diinden)
export function tambahTocJadual(rangka, selepasId = "tocWasiat_pesanan", inden = false) {
    const i = rangka.indexOf(`id="${selepasId}"`);
    if (i < 0 || rangka.includes('tocWasiat_jadual')) return rangka;
    const tutup = rangka.indexOf("</div>", i) + "</div>".length; // tutup baris tersebut
    const baris = inden ? `\n                            <div class="pl-6">${TOC_JADUAL}\n                            </div>` : TOC_JADUAL;
    return rangka.slice(0, tutup) + baris + rangka.slice(tutup);
}

// ---------------------------------------------------------------------
// KORPORAT (Premium, Tunggal, Kongsi, Zurri)
//   Jadual 1 : Maklumat Syarikat & Saham
//   Jadual 2 : Senarai Waris
//   Jadual 3 : Maklumat Pemegang Amanah (jika ada)
//   Jadual 4 : Penerima Manfaat Wakaf Zurri (dalam dokumen wakaf)
//              -> jadi Jadual 3 jika tiada Pemegang Amanah (nombor tak melompat)
//   Lampiran A, B, ... : fail yang dimuat naik
// ---------------------------------------------------------------------

// Templat wasiat korporat: isi tajuk kosong halaman Pemegang Amanah
export function tajukPemegangAmanahKorporat(templat) {
    return String(templat || "").replace(
        /(<h2\b[^>]*>)\s*(<\/h2>\s*\{\{LAMPIRAN_PEMEGANG_AMANAH\}\})/,
        "$1\nJADUAL 3 : MAKLUMAT PEMEGANG AMANAH\n$2");
}

// Kandungan wasiat korporat (selepas placeholder diisi)
export function tukarJadualKorporat(html) {
    return String(html || "")
        .replace(/LAMPIRAN\s*:\s*MAKLUMAT SYARIKAT/g, "JADUAL 1 : MAKLUMAT SYARIKAT")
        .replace(/LAMPIRAN\s+A\s*:\s*SENARAI WARIS/g, "JADUAL 2 : SENARAI WARIS");
}

// Dokumen Wakaf Zurri (dalam bahagian mekanisme)
export function tukarJadualWakafZurri(html, nombor = 4) {
    return String(html || "")
        .replace(/LAMPIRAN\s+A\s*:\s*JADUAL PENERIMA MANFAAT WAKAF ZURRI/g, `JADUAL ${nombor} : PENERIMA MANFAAT WAKAF ZURRI`)
        .replace(/Lampiran A \(Jadual Penerima Manfaat Wakaf Zurri\)/g, `Jadual ${nombor} (Penerima Manfaat Wakaf Zurri)`);
}

// Kemas kini isi kandungan Jadual & Lampiran bagi satu muka surat
export function tocJadualLampiran(page, pageNum) {
    const tajuk = Array.from(page.querySelectorAll("h2")).map(h => h.textContent.trim().toUpperCase());
    const tocJadual = document.getElementById("tocWasiat_jadual");
    if (tocJadual && tocJadual.innerText === "-" && tajuk.some(t => t.startsWith("JADUAL"))) {
        tocJadual.innerText = pageNum;
    }
    const tocLampiran = document.getElementById("tocLampiran");
    if (tocLampiran && tocLampiran.innerText === "-" && tajuk.some(t => t.startsWith("LAMPIRAN"))) {
        tocLampiran.innerText = pageNum;
    }
}

// Sembunyikan baris isi kandungan yang tiada muka surat (cth. tiada lampiran fail)
export function sembunyiTocKosong() {
    ["tocLampiran", "tocWasiat_jadual"].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.innerText.trim() === "-") {
            const baris = el.closest(".flex");
            if (baris) baris.style.display = "none";
        }
    });
}
