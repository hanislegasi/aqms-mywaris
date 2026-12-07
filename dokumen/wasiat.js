// =====================================================================
// DOKUMEN WASIAT — satu sumber untuk preview, admin-preview & print.
// Halaman memanggil paparDokumenWasiat() selepas data borang dibaca.
// Teks undang-undang & susunan dokumen diubah DI SINI SAHAJA.
// =====================================================================
import { doc, getDoc, getDocs, collection, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const RANGKA = `

                <!-- PAGE 1 (COVER) -->
                <div class="a4-page">
                    <!-- Gunakan fallback imej jika gambar tempatan tiada untuk preview -->
                    <img src="images/wasiat-cover.png" 
                         onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2100&auto=format&fit=crop';" 
                         class="absolute inset-0 w-full h-full object-cover" alt="Cover Wasiat" />
                    

                    <!-- DOC REF -->
                    <p id="docRef" class="absolute top-[5%] left-[8%] text-[#153638] text-xl font-cinzel tracking-widest font-semibold drop-shadow-md">
                        AQMS-WST-2026-001
                    </p>

                    <!-- YEAR -->
                    <p id="tahun" class="absolute top-[5%] right-[8%] text-dark azure text-4xl font-bold font-cinzel tracking-widest drop-shadow-lg">
                        2026
                    </p>

                    <!-- NAMA -->
                    <p id="namaCover" class="absolute top-[56%] left-[11%] text-dark azure text-2xl font-bold uppercase font-cinzel tracking-widest drop-shadow-lg">
                        ALI BIN ABU
                    </p>

                    <!-- IC -->
                    <p id="icCover" class="absolute top-[62%] left-[11%] text-dark azure text-xl font-bold font-cinzel tracking-widest drop-shadow-md">
                        000000-00-0000
                    </p>

                </div>

                <!-- PAGE 2 (ISI KANDUNGAN) -->
                <div class="a4-page p-[18mm]">
                    
                    <div class="border-b-2 border-[#153638] pb-4 mb-10 mt-5">
                        <p id="docRefTOC" class="text-[#153638] text-lg font-bold font-cinzel tracking-widest">
                            DOC REF: -
                        </p>
                    </div>

                    <h2 class="text-xl font-bold text-center text-[#153638] font-cinzel tracking-widest mb-16 underline underline-offset-[12px] decoration-1">
                        ISI KANDUNGAN
                    </h2>

                    <div class="max-w-4xl mx-auto space-y-8 text-lg font-cinzel text-[#153638]">
                        
                        <div class="flex items-end w-full">
                            <span class="font-semibold uppercase tracking-wide whitespace-nowrap">Butiran Pelanggan & Perunding</span>
                            <div class="flex-grow border-b-[3px] border-dotted border-[#153638]/40 mx-4 relative top-[-6px]"></div>
                            <span id="tocMaklumat" class="font-bold">-</span>
                        </div>

                        <div class="w-full space-y-4">
                            <div class="flex items-end w-full">
                                <span class="font-semibold uppercase tracking-wide whitespace-nowrap">Dokumen Wasiat</span>
                                <div class="flex-grow border-b-[3px] border-dotted border-[#153638]/40 mx-4 relative top-[-6px]"></div>
                                <span id="tocWasiat" class="font-bold">-</span>
                            </div>
                            
                            <div class="w-full pl-4 space-y-2">
                                <div class="flex items-end w-full">
                                    <span class="text-[14px] font-medium uppercase tracking-wide whitespace-nowrap opacity-90">• Pelantikan Wasi</span>
                                    <div class="flex-grow border-b-[2px] border-dotted border-[#153638]/30 mx-4 relative top-[-5px]"></div>
                                    <span id="tocWasiat_wasi" class="text-[14px] font-bold">-</span>
                                </div>
                                
                                <div class="flex items-end w-full">
                                    <span class="text-[14px] font-medium uppercase tracking-wide whitespace-nowrap opacity-90">• Wasiat 1/3</span>
                                    <div class="flex-grow border-b-[2px] border-dotted border-[#153638]/30 mx-4 relative top-[-5px]"></div>
                                    <span id="tocWasiat_13" class="text-[14px] font-bold">-</span>
                                </div>
                                
                                <div class="flex items-end w-full">
                                    <span class="text-[14px] font-medium uppercase tracking-wide whitespace-nowrap opacity-90">• Pesanan Kepada Waris</span>
                                    <div class="flex-grow border-b-[2px] border-dotted border-[#153638]/30 mx-4 relative top-[-5px]"></div>
                                    <span id="tocWasiat_pesanan" class="text-[14px] font-bold">-</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- DITIRU DARI HIBAH: Lampiran TOC -->
                        <div class="flex items-end w-full">
                            <span class="font-semibold uppercase tracking-wide whitespace-nowrap">Lampiran</span>
                            <div class="flex-grow border-b-[3px] border-dotted border-[#153638]/40 mx-4 relative top-[-6px]"></div>
                            <span id="tocLampiran" class="font-bold">-</span>
                        </div>

                    </div> <div class="pdf-footer"></div>
                </div>

                <div class="a4-page p-[18mm]">
                    <div class="border-b-2 border-[#153638] pb-4 mb-6 mt-5">
                        <p id="docRef2" class="text-[#153638] text-lg font-bold font-cinzel tracking-widest">
                            DOC REF: -
                        </p>
                    </div>

                    <h2 class="text-xl font-bold text-center text-[#153638] font-cinzel tracking-widest mb-8">
                        MAKLUMAT PELANGGAN & PERUNDING
                    </h2>

                    <div class="space-y-4 text-lg font-cinzel text-[#153638]">
                        <p><strong>Nama:</strong> <span id="namaTable">-</span></p>
                        <p><strong>No. Kad Pengenalan:</strong> <span id="icTable">-</span></p>
                        <p><strong>No. Telefon:</strong> <span id="telefonTable">-</span></p>
                        <p><strong>Alamat:</strong> <span id="alamatTable">-</span></p>
                        <p><strong>Kod Perunding:</strong> <span id="kodTable">-</span></p>
                        <p><strong>No. Telefon Perunding:</strong> <span id="telefonPerundingTable">-</span></p>
                    </div>

                    <div class="pdf-footer"></div>
                </div>

                <div id="sectionWasiat"></div>
                <div id="sectionLampiran"></div>
                
            `;
const TOC_LAMPIRAN = `<div class="flex items-end w-full">
                            <span class="font-semibold uppercase tracking-wide whitespace-nowrap">Lampiran</span>
                            <div class="flex-grow border-b-[3px] border-dotted border-[#153638]/40 mx-4 relative top-[-6px]"></div>
                            <span id="tocLampiran" class="font-bold">-</span>
                        </div>`;
const SEKSYEN_LAMPIRAN = `<div id="sectionLampiran"></div>`;

async function lampiranKeImej(file){
  const res = await fetch(file.fileURL);
  if(!res.ok) throw new Error("Lampiran gagal dimuatkan");
  const blob = await res.blob();
  const isPdf = blob.type === "application/pdf" || (file.fileName || "").toLowerCase().endsWith(".pdf");
  if(!isPdf){
    return [await new Promise((resolve)=>{ const fr = new FileReader(); fr.onloadend = ()=>resolve(fr.result); fr.readAsDataURL(blob); })];
  }
  const pdfjs = await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/legacy/build/pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/legacy/build/pdf.worker.min.mjs";
  const pdf = await pdfjs.getDocument({ data: await blob.arrayBuffer() }).promise;
  const imej = [];
  for(let i = 1; i <= pdf.numPages; i++){
    const page = await pdf.getPage(i);
    const vp = page.getViewport({ scale: 2 });
    const canvas = document.createElement("canvas");
    canvas.width = vp.width; canvas.height = vp.height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    imej.push(canvas.toDataURL("image/jpeg", 0.85));
  }
  return imej;
}

        function autoPaginate() {
            const pages = document.querySelectorAll('.dynamic-page');
            const safeHeight = 900; 

            let pageArray = Array.from(pages);

            for (let i = 0; i < pageArray.length; i++) {
                let page = pageArray[i];

                let children = Array.from(page.childNodes).filter(node => {
                    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() === "") return false;
                    if (node.classList && node.classList.contains('pdf-footer')) return false;
                    return true;
                });

                let measureDiv = document.createElement('div');
                measureDiv.style.width = '100%';
                children.forEach(child => measureDiv.appendChild(child));
                page.insertBefore(measureDiv, page.firstChild);

                if (measureDiv.scrollHeight > safeHeight) {
                    let newPage = document.createElement('div');
                    newPage.className = "a4-page p-[18mm] dynamic-page";
                    
                    let newMeasureDiv = document.createElement('div');
                    newPage.appendChild(newMeasureDiv);
                    
                    let newFooter = document.createElement('div');
                    newFooter.className = "pdf-footer";
                    newPage.appendChild(newFooter);

                    page.parentNode.insertBefore(newPage, page.nextSibling);
                    pageArray.splice(i + 1, 0, newPage); 

                    let allItems = Array.from(measureDiv.childNodes);
                    measureDiv.innerHTML = ''; 
                    let overflowStarted = false;

                    allItems.forEach((item) => {
                        if (!overflowStarted) {
                            measureDiv.appendChild(item);
                            if (measureDiv.scrollHeight > safeHeight) {
                                if (measureDiv.childNodes.length === 1) {
                                    // Biarkan
                                } else {
                                    overflowStarted = true;
                                    measureDiv.removeChild(item); 
                                    newMeasureDiv.appendChild(item); 
                                }
                            }
                        } else {
                            newMeasureDiv.appendChild(item);
                        }
                    });

                    while (newMeasureDiv.firstChild) {
                        newPage.insertBefore(newMeasureDiv.firstChild, newMeasureDiv);
                    }
                    newPage.removeChild(newMeasureDiv);
                }

                while (measureDiv.firstChild) {
                    page.insertBefore(measureDiv.firstChild, measureDiv);
                }
                page.removeChild(measureDiv);
            }
        }

/**
 * Bina dokumen wasiat dalam #pdfContent.
 * @param {object} o
 * @param o.db            Firestore
 * @param o.userId        uid pelanggan
 * @param o.data          data users/{uid}/wasiat/maklumat
 * @param o.lampiranAsing true = lampiran dalam bahagian sendiri + entri "Lampiran" dalam isi kandungan
 */
export async function paparDokumenWasiat({ db, userId, data, lampiranAsing = false }) {
                        let rangka = RANGKA;
                        if (!lampiranAsing) rangka = rangka.replace(TOC_LAMPIRAN, "").replace(SEKSYEN_LAMPIRAN, "");
                        document.getElementById("pdfContent").innerHTML = rangka;

                        const alamatPenuh = [
                                data.alamat1,
                                data.alamat2,
                                `${data.poskod || ""} ${data.bandar || ""}`.trim(),
                                data.negeri
                            ]
                            .filter(Boolean)
                            .join(", ");
                                                
                        const userDoc = await getDoc(doc(db, "users", userId));

                        const lampiranSnap = await getDocs(collection(db, "users", userId, "wasiatDocuments"));
                                                
                        const userData = userDoc.data();

// =====================================
                        // LOGIK PERUNDING & EJEN AQP (NO TELEFON)
                        // =====================================
                        const consultantCode = userData?.referral || data.consultantCode;
                        let telefonPerundingDisplay = "-";

                        // Fungsi format nombor telefon jadi 012-3456789
                        const formatNoTel = (tel) => {
                            if (!tel || tel === "-") return "-";
                            let cleanTel = tel.replace(/\D/g, ''); // Buang simbol
                            return cleanTel.length > 3 ? cleanTel.substring(0, 3) + '-' + cleanTel.substring(3) : cleanTel;
                        };

                        let consultantData = {};

                        if (consultantCode) {
                            try {
                                const cleanCode = consultantCode.trim();
                                console.log("Mencari perunding dengan consultantNo:", cleanCode);
                                
                                // 1. Cari di koleksi 'consultants' (Untuk AQC / MGAM / AQP Utama)
                                const qConsultant = query(collection(db, "consultantPublic"), where("consultantNo", "==", cleanCode)); 
                                const snapConsultant = await getDocs(qConsultant);
                                
                                if (!snapConsultant.empty) {
                                    consultantData = snapConsultant.docs[0].data();
                                    telefonPerundingDisplay = formatNoTel(consultantData.telefon);
                                    console.log("Berjaya jumpa perunding (Utama):", consultantData);
                                } else {
                                    // 2. Jika tiada, cari di koleksi 'users' (Untuk Ejen / Sub-ejen Institusi AQP)
                                    const qAgent = query(collection(db, "aqpAgentPublic"), where("agentCode", "==", cleanCode));
                                    const snapAgent = await getDocs(qAgent);
                                    
                                    if (!snapAgent.empty) {
                                        const agentData = snapAgent.docs[0].data();
                                        const agentPhone = formatNoTel(agentData.telefon);
                                        
                                        // 3. Tarik nombor telefon Institusi (AQP) yang menaja ejen ini
                                        if (agentData.aqpRef) {
                                            const qAqpUtama = query(collection(db, "consultantPublic"), where("consultantNo", "==", agentData.aqpRef));
                                            const snapAqpUtama = await getDocs(qAqpUtama);
                                            
                                            if (!snapAqpUtama.empty) {
                                                const aqpUtamaData = snapAqpUtama.docs[0].data();
                                                const aqpPhone = formatNoTel(aqpUtamaData.telefon);
                                                
                                                // Gabungkan: No AQP / No Ejen
                                                telefonPerundingDisplay = `${aqpPhone} / ${agentPhone}`;
                                            } else {
                                                telefonPerundingDisplay = agentPhone;
                                            }
                                        } else {
                                            telefonPerundingDisplay = agentPhone;
                                        }
                                        console.log("Berjaya jumpa ejen AQP:", agentData);
                                    } else {
                                        console.warn(`Perunding dengan kod "${cleanCode}" TIDAK WUJUD.`);
                                    }
                                }
                            } catch (error) {
                                console.error("Ralat Firebase:", error);
                            }
                        }

                        const huruf = "abcdefghijklmnopqrstuvwxyz";

                        let bahagianWasiat13 = "";

                        // 1. TAMBAH PENAPIS INI: Buang rekod jika ruangan 'harta' dibiarkan kosong
                        const wasiatSah = (data.wasiatSatuPerTiga || []).filter(item => item.harta && item.harta.trim() !== "");

                        if (wasiatSah.length === 0) {
                            bahagianWasiat13 = `
                            <p>
                                Harta Pusaka saya hendaklah dibahagikan mengikut pembahagian yang dinyatakan di dalam dokumen wasiat ini kepada waris-waris saya yang sah dan layak untuk menerima harta pusaka tersebut. 
                                Senarai waris-waris saya pada masa dokumen wasiat ini dibuat dilampirkan bersama dokumen wasiat ini sebagai <strong>Lampiran A</strong>. 
                                Pembahagian yang saya nyatakan adalah selepas ditolak bahagian <strong>Wasiat 1/3</strong> saya kepada bukan waris seperti yang diperincikan di bawah (jika ada).
                            </p>
                            `;
                        } else {
                            let tableWasiat = `
                            <div style="page-break-inside:avoid;">
                                <table style="width:100%; border-collapse:collapse; font-size:15px; margin-top:10px;">
                                    <thead>
                                        <tr>
                                            <th style="border:1px solid #000; padding:8px; text-align:center; width:10%;">No.</th>
                                            <th style="border:1px solid #000; padding:8px; text-align:center; width:35%;">Jenis Harta</th>
                                            <th style="border:1px solid #000; padding:8px; text-align:center; width:25%;">Nilai / Bahagian</th>
                                            <th style="border:1px solid #000; padding:8px; text-align:center; width:30%;">Penerima</th>
                                        </tr>
                                    </thead>
                                    <tbody>`;
                            
                            let senaraiNotaHTML = "";
                            
                            (data.wasiatSatuPerTiga || []).forEach((item, index) => {
                                let num = index + 1;
                                
                                tableWasiat += `
                                        <tr>
                                            <td style="border:1px solid #000; padding:8px; text-align:center !important;">${num}</td>
                                            <td style="border:1px solid #000; padding:8px;">${item.harta || "-"}</td>
                                            <td style="border:1px solid #000; padding:8px; text-align:right !important;">${item.bahagian || "-"}</td>
                                            <td style="border:1px solid #000; padding:8px; text-align:center !important;">${item.penerima || "-"}</td>
                                        </tr>`;
                                
                                // Kutip nota jika ada
                                if (item.nota && item.nota.trim() !== "") {
                                    senaraiNotaHTML += `<p style="font-size:15px; margin-top:8px; margin-bottom:4px; text-align:justify;"><strong>Nota ${num}:</strong> ${item.nota}</p>`;
                                }
                            });

                            tableWasiat += `
                                    </tbody>
                                </table>
                                ${senaraiNotaHTML !== "" ? `<div style="margin-top:10px; margin-bottom:15px; padding-left:5px;">${senaraiNotaHTML}</div>` : ""}
                            </div>`;

                            bahagianWasiat13 = `
                            <p>
                                Harta Pusaka saya hendaklah dibahagikan mengikut pembahagian yang dinyatakan di dalam dokumen wasiat ini kepada waris-waris saya yang sah dan layak untuk menerima harta pusaka tersebut. 
                                Senarai waris-waris saya pada masa dokumen wasiat ini dibuat dilampirkan bersama dokumen wasiat ini sebagai <strong>Lampiran A</strong>. 
                                Pembahagian yang saya nyatakan adalah selepas ditolak bahagian <strong>Wasiat 1/3</strong> saya kepada bukan waris seperti yang diperincikan di bawah.
                            </p>
                            <p>
                                Adalah ditegaskan bahawa sekiranya nilai bahagian yang dinyatakan di bawah tidak melebihi satu pertiga (1/3) daripada jumlah sebenar Harta Pusaka saya, 
                                ia hendaklah dilaksanakan sepenuhnya. Namun, sekiranya nilai tersebut didapati melebihi kadar satu pertiga (1/3), 
                                maka perlaksanaannya hendaklah dihadkan setakat maksimum 1/3 daripada jumlah sebenar Harta Pusaka saya sahaja.
                            </p>
                            ${tableWasiat}
                            `;
                        }                    
                                                
                        // UPDATE UI
                        document.getElementById("docRef").innerHTML = data.docRef || "-";
                        document.getElementById("docRef2").innerHTML = `DOC REF: ${data.docRef || "-"}`;
                        
                        const approvedDate = data.approvedAt ? new Date(data.approvedAt) : null;
                        document.getElementById("tahun").innerHTML = approvedDate ? approvedDate.getFullYear() : new Date().getFullYear();
                        
                        document.getElementById("namaCover").innerHTML = (data.nama || "-").toUpperCase();
                        document.getElementById("icCover").innerHTML = data.ic || "-";
                                                                        
                        document.getElementById("namaTable").innerHTML = data.nama || "-";
                        document.getElementById("icTable").innerHTML = data.ic || "-";
                        document.getElementById("telefonTable").innerHTML = data.telefon || "-";
                        document.getElementById("alamatTable").innerHTML = alamatPenuh || "-";
                        document.getElementById("kodTable").innerHTML = userData?.referral || "-";
                        document.getElementById("telefonPerundingTable").innerHTML = telefonPerundingDisplay;


                        // ==========================================
                        // LOGIK PECAHAN JADUAL WARIS (PAGINATION)
                        // ==========================================
                        let lampiranWaris = "";
                        const warisArray = data.waris || [];
                        const maxRowsPerWarisPage = 18; // Had maksimum baris waris untuk 1 muka surat

                        if (warisArray.length === 0) {
                            lampiranWaris = "<p>Tiada maklumat waris direkodkan.</p>";
                        } else {
                            for (let i = 0; i < warisArray.length; i += maxRowsPerWarisPage) {
                                let chunk = warisArray.slice(i, i + maxRowsPerWarisPage);
                                
                                let tableHTML = `
                                <table style="width:100%; border-collapse:collapse; font-size:14px; margin-bottom:20px;">
                                    <thead>
                                        <tr style="background-color:#f9fafb;">
                                            <th style="border:1px solid #000; padding:8px; width:35%;">Nama</th>
                                            <th style="border:1px solid #000; padding:8px; width:25%;">No Kad Pengenalan</th>
                                            <th style="border:1px solid #000; padding:8px; width:20%;">Hubungan</th>
                                            <th style="border:1px solid #000; padding:8px; width:20%;">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                `;
                                
                                chunk.forEach(w => {
                                    let statusText = w.status === "bawah18" ? "Bawah 18 Tahun" : w.status === "oku" ? "OKU" : "Dewasa";
                                    tableHTML += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;">${w.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${w.ic || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${w.hubungan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${statusText}</td>
                                    </tr>
                                    `;
                                });
                                tableHTML += `</tbody></table>`;

                                if (i === 0) {
                                    lampiranWaris += tableHTML;
                                } else {
                                    lampiranWaris += `
                                        </div> <!-- Tutup div #lampiranWaris -->
                                        <div class="pdf-footer"></div>
                                    </div> <!-- Tutup .a4-page -->

                                    <div class="a4-page p-[18mm] dynamic-page">
                                        <h2 style="font-family:'Times New Roman', serif; font-size:28px; margin-top:30px; margin-bottom:20px; color:#153638; text-transform:uppercase;">
                                            LAMPIRAN A : SENARAI WARIS (SAMBUNGAN)
                                        </h2>
                                        <div>
                                            ${tableHTML}
                                    `;
                                }
                            }
                        }
                        // ==========================================                    

                        let lampiranPemegangAmanah = `
                        <table style="width:100%; border-collapse:collapse; font-size:14px; page-break-inside: avoid;">
                            <tr>
                                <th style="border:1px solid #000;padding:8px;width:30%;">Perkara</th>
                                <th style="border:1px solid #000;padding:8px;width:70%;">Maklumat</th>
                            </tr>
                            <tr>
                                <td style="border:1px solid #000;padding:8px;">Nama</td>
                                <td style="border:1px solid #000;padding:8px;">${data.pemegangAmanah?.nama || "-"}</td>
                            </tr>
                            <tr>
                                <td style="border:1px solid #000;padding:8px;">No. Kad Pengenalan</td>
                                <td style="border:1px solid #000;padding:8px;">${data.pemegangAmanah?.ic || "-"}</td>
                            </tr>
                            <tr>
                                <td style="border:1px solid #000;padding:8px;">Hubungan</td>
                                <td style="border:1px solid #000;padding:8px;">${data.pemegangAmanah?.hubungan || "-"}</td>
                            </tr>
                            <tr>
                                <td style="border:1px solid #000;padding:8px;">Telefon</td>
                                <td style="border:1px solid #000;padding:8px;">${data.pemegangAmanah?.telefon || "-"}</td>
                            </tr>
                        </table>
                        `;

                        // ==========================================
                        // LOGIK PECAHAN JADUAL HARTA ALIH (PAGINATION)
                        // ==========================================
                        let lampiranHartaAlih = "";
                        const hartaAlihArray = data.hartaAlih || [];
                        const maxRowsPerHartaAlih = 14; 

                        if (hartaAlihArray.length === 0) {
                            lampiranHartaAlih = "<p>Tiada maklumat Harta Alih direkodkan.</p>";
                        } else {
                            for (let i = 0; i < hartaAlihArray.length; i += maxRowsPerHartaAlih) {
                                let chunk = hartaAlihArray.slice(i, i + maxRowsPerHartaAlih);
                                
                                let tableHTML = `
                                <table style="width:100%; border-collapse:collapse; font-size:14px; margin-bottom:20px;">
                                    <thead>
                                        <tr style="background-color:#f9fafb;">
                                            <th style="border:1px solid #000;padding:8px;">Nama Harta</th>
                                            <th style="border:1px solid #000;padding:8px;">Rujukan</th>
                                            <th style="border:1px solid #000;padding:8px;">Nilai</th>
                                            <th style="border:1px solid #000;padding:8px;">Pemilikan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                `;
                                
                                chunk.forEach(item => {
                                    let pemilikanText = "-";
                                    if(item.pemilikan === "milikPenuh") pemilikanText = "Milik Penuh";
                                    if(item.pemilikan === "perkongsian") pemilikanText = "Perkongsian Nama";

                                    tableHTML += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;">${item.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${item.rujukan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:right;">${item.nilai || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${pemilikanText}</td>
                                    </tr>
                                    `;
                                });
                                tableHTML += `</tbody></table>`;

                                if (i === 0) {
                                    lampiranHartaAlih += tableHTML;
                                } else {
                                    // Buka muka surat baru jika senarai lebih dari 14 baris
                                    lampiranHartaAlih += `
                                        </div> <!-- Tutup div penyimpan jadual -->
                                        <div class="pdf-footer"></div>
                                    </div> <!-- Tutup .a4-page -->

                                    <div class="a4-page p-[18mm] dynamic-page">
                                        <h2 style="font-family:'Times New Roman', serif; font-size:28px; margin-top:30px; margin-bottom:20px; color:#153638; text-transform:uppercase;">
                                            LAMPIRAN : SENARAI HARTA ALIH (SAMBUNGAN)
                                        </h2>
                                        <div>
                                            ${tableHTML}
                                    `;
                                }
                            }
                        }

                        // ==========================================
                        // LOGIK PECAHAN JADUAL HARTA TAK ALIH (PAGINATION)
                        // ==========================================
                        let lampiranHartaTakAlih = "";
                        const hartaTakAlihArray = data.hartaTakAlih || [];
                        const maxRowsPerHartaTakAlih = 14; 

                        if (hartaTakAlihArray.length === 0) {
                            lampiranHartaTakAlih = "<p>Tiada maklumat Harta Tak Alih direkodkan.</p>";
                        } else {
                            for (let i = 0; i < hartaTakAlihArray.length; i += maxRowsPerHartaTakAlih) {
                                let chunk = hartaTakAlihArray.slice(i, i + maxRowsPerHartaTakAlih);
                                
                                let tableHTML = `
                                <table style="width:100%; border-collapse:collapse; font-size:14px; margin-bottom:20px;">
                                    <thead>
                                        <tr style="background-color:#f9fafb;">
                                            <th style="border:1px solid #000; padding:8px; width:35%;">Nama</th>
                                            <th style="border:1px solid #000; padding:8px; width:25%;">No Kad Pengenalan</th>
                                            <th style="border:1px solid #000; padding:8px; width:20%;">Hubungan</th>
                                            <th style="border:1px solid #000; padding:8px; width:20%;">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                `;
                                
                                chunk.forEach(item => {
                                    let pemilikanText = item.pemilikan === "perkongsian" ? "Perkongsian Nama" : "Milik Penuh";

                                    tableHTML += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;">${item.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${item.rujukan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:right;">${item.nilai || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;">${pemilikanText}</td>
                                    </tr>
                                    `;
                                });
                                tableHTML += `</tbody></table>`;

                                if (i === 0) {
                                    lampiranHartaTakAlih += tableHTML;
                                } else {
                                    // Buka muka surat baru jika senarai lebih dari 14 baris
                                    lampiranHartaTakAlih += `
                                        </div> <!-- Tutup div penyimpan jadual -->
                                        <div class="pdf-footer"></div>
                                    </div> <!-- Tutup .a4-page -->

                                    <div class="a4-page p-[18mm] dynamic-page">
                                        <h2 style="font-family:'Times New Roman', serif; font-size:28px; margin-top:30px; margin-bottom:20px; color:#153638; text-transform:uppercase;">
                                            LAMPIRAN : SENARAI HARTA TAK ALIH (SAMBUNGAN)
                                        </h2>
                                        <div>
                                            ${tableHTML}
                                    `;
                                }
                            }
                        }
                        
                        function convertToFraction(percentage) {
                            if (!percentage || percentage === 0) return "0 Bahagian";
                            let numerator = percentage;
                            let denominator = 100;
                            const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
                            const divisor = gcd(numerator, denominator);
                            const top = numerator / divisor;
                            const bottom = denominator / divisor;
                            return `${top}/${bottom} Bahagian`;
                        }

                        let lampiranBerpenama = "";
                        if (!data.hartaBerpenama || !data.hartaBerpenama.length) {
                            lampiranBerpenama = "<p>Tiada maklumat Harta Berpenama.</p>";
                        } else {
                            data.hartaBerpenama.forEach((item, index) => {
                                lampiranBerpenama += `
                                <div style="margin-bottom: 20px; page-break-inside: avoid;">
                                <table style="width:100%; border-collapse:collapse; font-size:14px;">
                                    <tr>
                                        <th style="border:1px solid #000;padding:8px;">Jenis</th>
                                        <th style="border:1px solid #000;padding:8px;">No Akaun</th>
                                        <th style="border:1px solid #000;padding:8px;">Penama</th>
                                        <th style="border:1px solid #000;padding:8px;">IC Penama</th>
                                        <th style="border:1px solid #000;padding:8px;">Hubungan</th>
                                        <th style="border:1px solid #000;padding:8px;">Bahagian</th>
                                    </tr>
                                `;

                                if (!item.jenisPenama) {
                                    lampiranBerpenama += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.jenis || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.akaun || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;">${item.penama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.ic || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.hubungan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(item.bahagian)}</td>
                                    </tr>
                                    `;
                                } else if (item.jenisPenama === "waris") {
                                    const penamaList = item.penamaWaris || [];
                                    const rowCount = penamaList.length > 0 ? penamaList.length : 1; 
                                    if (penamaList.length === 0) {
                                        lampiranBerpenama += `
                                        <tr>
                                            <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.jenis || "-"}</td>
                                            <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.akaun || "-"}</td>
                                            <td colspan="4" style="border:1px solid #000;padding:8px;text-align:center;">Tiada Penama Direkodkan</td>
                                        </tr>`;
                                    } else {
                                        penamaList.forEach((w, idx) => {
                                            lampiranBerpenama += `<tr>`;
                                            if (idx === 0) {
                                                lampiranBerpenama += `
                                                <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.jenis || "-"}</td>
                                                <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.akaun || "-"}</td>
                                                `;
                                            }
                                            lampiranBerpenama += `
                                                <td style="border:1px solid #000;padding:8px;">${w.nama || "-"}</td>
                                                <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.ic || "-"}</td>
                                                <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.hubungan || "-"}</td>
                                                <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(w.bahagian)}</td>
                                            </tr>
                                            `;
                                        });
                                    }
                                } else {
                                    lampiranBerpenama += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.jenis || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.akaun || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;">${item.penamaLain?.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.penamaLain?.ic || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.penamaLain?.hubungan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(item.penamaLain?.bahagian)}</td>
                                    </tr>
                                    `;
                                }
                                lampiranBerpenama += `</table></div>`;
                            });
                        }


                        let lampiranTakaful = "";
                        if (!data.takaful || !data.takaful.length) {
                            lampiranTakaful = "<p>Tiada maklumat Takaful.</p>";
                        } else {
                            data.takaful.forEach((item, index) => {
                                lampiranTakaful += `
                                <div style="margin-bottom: 20px; page-break-inside: avoid;">
                                <table style="width:100%; border-collapse:collapse; font-size:14px;">
                                    <tr>
                                        <th style="border:1px solid #000;padding:8px;">Syarikat</th>
                                        <th style="border:1px solid #000;padding:8px;">No Polisi</th>
                                        <th style="border:1px solid #000;padding:8px;">Penerima</th>
                                        <th style="border:1px solid #000;padding:8px;">IC</th>
                                        <th style="border:1px solid #000;padding:8px;">Hubungan</th>
                                        <th style="border:1px solid #000;padding:8px;">Bahagian</th>
                                    </tr>
                                `;

                                if (!item.jenisPenerima) {
                                    lampiranTakaful += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.syarikat || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.polisi || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;">${item.penerima || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.ic || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.hubungan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(item.bahagian)}</td>
                                    </tr>
                                    `;
                                } else if (item.jenisPenerima === "waris") {
                                    const penerimaList = item.penerimaWaris || [];
                                    const rowCount = penerimaList.length > 0 ? penerimaList.length : 1; 

                                    if (penerimaList.length === 0) {
                                        lampiranTakaful += `
                                        <tr>
                                            <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.syarikat || "-"}</td>
                                            <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.polisi || "-"}</td>
                                            <td colspan="4" style="border:1px solid #000;padding:8px;text-align:center;">Tiada Penerima Direkodkan</td>
                                        </tr>`;
                                    } else {
                                        penerimaList.forEach((w, idx) => {
                                            lampiranTakaful += `<tr>`;
                                            if (idx === 0) {
                                                lampiranTakaful += `
                                                <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.syarikat || "-"}</td>
                                                <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.polisi || "-"}</td>
                                                `;
                                            }
                                            lampiranTakaful += `
                                                <td style="border:1px solid #000;padding:8px;">${w.nama || "-"}</td>
                                                <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.ic || "-"}</td>
                                                <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.hubungan || "-"}</td>
                                                <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(w.bahagian)}</td>
                                            </tr>
                                            `;
                                        });
                                    }
                                } else {
                                    lampiranTakaful += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.syarikat || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.polisi || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;">${item.penerimaLain?.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.penerimaLain?.ic || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.penerimaLain?.hubungan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(item.penerimaLain?.bahagian)}</td>
                                    </tr>
                                    `;
                                }
                                lampiranTakaful += `</table></div>`;
                            });
                        }
                                                
                        let lampiranPemiutang = "";
                        if (!data.pemiutang || !data.pemiutang.length) {
                            lampiranPemiutang = "<p>Tiada maklumat pemiutang.</p>";
                        } else {
                            data.pemiutang.forEach((item, index) => {
                                lampiranPemiutang += `
                                <table style="width:100%; border-collapse:collapse; font-size:14px; page-break-inside: avoid; margin-bottom:15px;">
                                    <tr>
                                        <th style="border:1px solid #000; padding:8px; width:35%; text-align:center;">Perkara ${data.pemiutang.length > 1 ? `(${index + 1})` : ""}</th>
                                        <th style="border:1px solid #000; padding:8px; width:65%; text-align:center;">Maklumat</th>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Pemiutang</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.nama || "-"}</td>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Jenis Hutang</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.jenis || "-"}</td>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Baki</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.baki || "-"}</td>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Kaedah Penyelesaian</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.kaedah || "-"}</td>
                                    </tr>
                                </table>
                                `;
                            });
                        }
                                                
                        let lampiranPenghutang = "";
                        if (!data.penghutang || !data.penghutang.length) {
                            lampiranPenghutang = "<p>Tiada maklumat penghutang.</p>";
                        } else {
                            data.penghutang.forEach((item, index) => {
                                lampiranPenghutang += `
                                <table style="width:100%; border-collapse:collapse; font-size:14px; page-break-inside: avoid; margin-bottom:15px;">
                                    <tr>
                                        <th style="border:1px solid #000; padding:8px; width:35%; text-align:center;">Perkara ${data.penghutang.length > 1 ? `(${index + 1})` : ""}</th>
                                        <th style="border:1px solid #000; padding:8px; width:65%; text-align:center;">Maklumat</th>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Penghutang</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.nama || "-"}</td>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Jenis Hutang</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.jenis || "-"}</td>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Baki</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.baki || "-"}</td>
                                    </tr>
                                    <tr>
                                        <td style="border:1px solid #000; padding:8px;">Kaedah Penyelesaian</td>
                                        <td style="border:1px solid #000; padding:8px;">${item.kaedah || "-"}</td>
                                    </tr>
                                </table>
                                `;
                            });
                        }

                        const pesananText = data.pesananWasiat || "Tiada pesanan khusus.";
                        const paragraphs = pesananText.split("\n\n").filter(p => p.trim() !== "");
                        const maxCharsPerPage = 2700;

                        let currentPageLength = 0;
                        let currentPageContent = [];
                        let pagesPesanan = [];

                        paragraphs.forEach(paragraph => {
                            if (currentPageLength + paragraph.length > maxCharsPerPage) {
                                pagesPesanan.push(currentPageContent.join(""));
                                currentPageContent = [];
                                currentPageLength = 0;
                            }
                            currentPageContent.push(`
                                <p style="margin-bottom:12px; line-height:1.6; text-align:justify;">
                                    ${paragraph}
                                </p>
                            `);
                            currentPageLength += paragraph.length;
                        });

                        if(currentPageContent.length){
                            pagesPesanan.push(currentPageContent.join(""));
                        }

                        let pesananHTML = pagesPesanan[0] || "";
                        for(let i=1; i<pagesPesanan.length; i++){
                            pesananHTML += `
                                <div class="pdf-footer"></div>
                                </div>
                                <div class="a4-page p-[18mm]">
                                <h3 style="margin-top:40px; margin-bottom:15px; font-weight:bold;">
                                <strong>6. PESANAN KEPADA WARIS (SAMBUNGAN)</strong>
                                </h3>
                                ${pagesPesanan[i]}
                            `;
                        }
                                                
                        let finalContent = wasiatContent
                            .replaceAll("{{LAMPIRAN_WARIS}}", lampiranWaris)  
                            .replaceAll("{{LAMPIRAN_PEMEGANG_AMANAH}}", lampiranPemegangAmanah)
                            .replaceAll("{{LAMPIRAN_HARTA_ALIH}}", lampiranHartaAlih)
                            .replaceAll("{{LAMPIRAN_HARTA_TAK_ALIH}}", lampiranHartaTakAlih)
                            .replaceAll("{{LAMPIRAN_BERPENAMA}}", lampiranBerpenama)
                            .replaceAll("{{LAMPIRAN_TAKAFUL}}", lampiranTakaful)
                            .replaceAll("{{LAMPIRAN_PEMIUTANG}}", lampiranPemiutang)
                            .replaceAll("{{LAMPIRAN_PENGHUTANG}}", lampiranPenghutang)                            
                            .replaceAll("{{PESANAN_WASIAT}}", pesananHTML)
                            .replaceAll("{{NAMA_PEWASIAT}}", data.nama || "-")
                            .replaceAll("{{NO_IC_PEWASIAT}}", data.ic || "-")
                            .replaceAll("{{ALAMAT_PEWASIAT}}", alamatPenuh || "-")
                            .replaceAll("{{HUBUNGAN_WASI1}}", data.hubunganWasi1 || "-")
                            .replaceAll("{{NAMA_WASI1}}", data.namaWasi1 || "-")
                            .replaceAll("{{NO_IC_WASI1}}", data.icWasi1 || "-")
                            .replaceAll("{{HUBUNGAN_WASI2}}", data.hubunganWasi2 || "-")
                            .replaceAll("{{NAMA_WASI2}}", data.namaWasi2 || "-")
                            .replaceAll("{{NO_IC_WASI2}}", data.icWasi2 || "-")
                            .replaceAll("{{SEKSYEN_WASIAT_13}}", bahagianWasiat13);

                        // 1. Wujudkan pembolehubah lampiranHTML
                        let lampiranHTML = ""; 
                        let hurufLampiran = "I".charCodeAt(0);
                                                
                        for(const doc of lampiranSnap.docs){
                            const file = doc.data();
const senaraiImej = await lampiranKeImej(file);
for(let pg = 0; pg < senaraiImej.length; pg++){
const base64Image = senaraiImej[pg];
                            
                            // 2. Tukar finalContent kepada lampiranHTML dan tambah 'dynamic-page'
                            lampiranHTML += `
                            <div class="a4-page p-[18mm]${lampiranAsing ? " dynamic-page" : ""}">
                                <h2 style="font-family:'Times New Roman', serif; font-size:28px; font-weight:400; margin-top:30px; margin-bottom:20px; color:#153638; text-transform:uppercase;">
                                    LAMPIRAN ${String.fromCharCode(hurufLampiran)} : ${(file.namaLampiran || file.fileName).toUpperCase()}${pg > 0 ? " (SAMBUNGAN)" : ""}
                                </h2>
                                <img src="${base64Image}" style="display:block; max-width:170mm; max-height:220mm; width:auto; height:auto; margin:20px auto; border:1px solid #ccc; object-fit:contain;">
                                <div class="pdf-footer"></div>
                            </div>
                            `;
}
                            hurufLampiran++;
                        }

                                                                       
                        // 4. Masukkan ke dalam DOM
                        if (lampiranAsing) {
                            document.getElementById("sectionWasiat").innerHTML = finalContent;
                            document.getElementById("sectionLampiran").innerHTML = lampiranHTML;
                        } else {
                            document.getElementById("sectionWasiat").innerHTML = finalContent + lampiranHTML;
                        }
                                                
                        autoPaginate();
                          
                        try {
                            const currentDocRef = data.docRef || data.docRefNo || "-";

                            const docRefTOC = document.getElementById("docRefTOC");
                            if (docRefTOC) docRefTOC.innerHTML = `DOC REF: ${currentDocRef}`;

                            const tocMaklumat = document.getElementById("tocMaklumat");
                            if (tocMaklumat) tocMaklumat.innerText = "3";

                            const pages = document.querySelectorAll(".a4-page");
                            pages.forEach((page, index) => {
                                if (index === 0) return; 
                                const pageNum = index + 1;

                                const footer = page.querySelector(".pdf-footer");
                                if (footer) {
                                    footer.innerHTML = `
                                        <span class="footer-docref">${currentDocRef}</span>
                                        <span class="page-number">${pageNum}</span>
                                    `;
                                }

                                if (page.closest("#sectionWasiat")) {
                                    const tocWasiat = document.getElementById("tocWasiat");
                                    if (tocWasiat && tocWasiat.innerText === "-") {
                                        tocWasiat.innerText = pageNum;
                                    }
                                    
                                    const pageText = page.innerText.toUpperCase();
                                    
                                    const tocWasi = document.getElementById("tocWasiat_wasi");
                                    if (tocWasi && tocWasi.innerText === "-" && pageText.includes("PELANTIKAN WASI")) {
                                        tocWasi.innerText = pageNum;
                                    }
                                    
                                    const toc13 = document.getElementById("tocWasiat_13");
                                    if (toc13 && toc13.innerText === "-" && (pageText.includes("WASIAT 1/3") || pageText.includes("SATU PER TIGA"))) {
                                        toc13.innerText = pageNum;
                                    }
                                    
                                    const tocPesanan = document.getElementById("tocWasiat_pesanan");
                                    if (tocPesanan && tocPesanan.innerText === "-" && pageText.includes("PESANAN KEPADA WARIS")) {
                                        tocPesanan.innerText = pageNum;
                                    }
                                }
                                
                                // LOGIK BARU UNTUK KESAN MUKA SURAT LAMPIRAN
                                if (page.closest("#sectionLampiran")) {
                                    const tocLampiran = document.getElementById("tocLampiran");
                                    if (tocLampiran && tocLampiran.innerText === "-") {
                                        tocLampiran.innerText = pageNum;
                                    }
                                }
                            });

                        } catch (e) {
                            console.error("Ralat TOC:", e);
                        }

}
