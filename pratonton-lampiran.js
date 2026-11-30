// =====================================================================
// PRATONTON LAMPIRAN PDF DALAM BORANG
// Ganti pembaca PDF Chrome (iframe) dengan gambar muka surat pertama,
// sama gaya dengan dokumen akhir. Semua muka surat: butang "Buka".
// pdf.js hanya dimuat bila ada lampiran PDF.
// =====================================================================
const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/legacy/build/pdf.min.mjs";
const PDFJS_WORKER = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/legacy/build/pdf.worker.min.mjs";
let pdfjsJanji = null;

function muatPdfjs() {
    if (!pdfjsJanji) {
        pdfjsJanji = import(PDFJS).then(p => { p.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; return p; });
    }
    return pdfjsJanji;
}

async function lukisMukaPertama(url) {
    const pdfjs = await muatPdfjs();
    const res = await fetch(url);
    if (!res.ok) throw new Error("Lampiran gagal dimuatkan");
    const pdf = await pdfjs.getDocument({ data: await res.arrayBuffer() }).promise;
    const page = await pdf.getPage(1);
    const asal = page.getViewport({ scale: 1 });
    const skala = Math.min(1.5, 1000 / asal.width); // cukup tajam, tidak berat
    const vp = page.getViewport({ scale: skala });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(vp.width);
    canvas.height = Math.floor(vp.height);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
    const hasil = { src: canvas.toDataURL("image/jpeg", 0.85), jumlah: pdf.numPages };
    pdf.destroy();
    return hasil;
}

export async function pratontonPdf(bekas) {
    if (!bekas) return;
    const senarai = bekas.querySelectorAll(".pratontonPdf[data-url]");
    for (const el of senarai) {
        const url = el.dataset.url;
        try {
            const { src, jumlah } = await lukisMukaPertama(url);
            if (!el.isConnected) continue; // senarai sudah dimuat semula
            el.className = "relative";
            el.innerHTML = `<img src="${src}" class="w-full max-h-[480px] object-contain rounded-lg border bg-white" alt="Muka surat 1">
                ${jumlah > 1 ? `<span class="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">1 / ${jumlah} muka surat</span>` : ""}`;
        } catch (e) {
            console.error("Pratonton PDF gagal:", e);
            if (!el.isConnected) continue;
            el.className = "w-full rounded-lg border bg-white p-4 text-sm text-gray-600";
            el.innerHTML = `Pratonton tidak dapat dipaparkan. Tekan <a href="${url}" target="_blank" class="text-[#153638] font-semibold underline">Buka</a> untuk melihat fail.`;
        }
    }
}
