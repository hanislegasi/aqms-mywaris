// =====================================================================
// DOKUMEN MAWARIS — satu sumber untuk preview, admin-preview & print.
// Halaman memanggil paparDokumenMawaris() selepas data borang dibaca.
// Teks undang-undang & susunan dokumen diubah DI SINI SAHAJA.
// =====================================================================
import { doc, getDoc, getDocs, collection, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { tukarLampiranKeJadual, tambahTocJadual, tocJadualLampiran, sembunyiTocKosong, seragamkanJadual } from "./asas.js";

const RANGKA = `

                <!-- PAGE 1 (COVER) -->
<div id="wrapper">
                
                <div class="a4-page">
                    <!-- Gunakan fallback imej jika gambar tempatan tiada untuk preview -->
                    <img src="images/mawaris-cover.png" 
                         onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2100&auto=format&fit=crop';" 
                         class="absolute inset-0 w-full h-full object-cover" alt="Cover Wasiat" />
                    

                    

                    <!-- DOC REF -->
                    <p id="docRef" class="absolute top-[5%] left-[8%] text-[#153638] text-xl font-cinzel tracking-widest font-semibold drop-shadow-md">
                        AQMS-MAW-2026-001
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

                <!-- Dokumen Wasiat (Utama & Sub) -->
        <div class="w-full space-y-4">
            <div class="flex items-end w-full">
                <span class="font-semibold uppercase tracking-wide whitespace-nowrap">Dokumen Wasiat</span>
                <div class="flex-grow border-b-[3px] border-dotted border-[#153638]/40 mx-4 relative top-[-6px]"></div>
                <span id="tocWasiat" class="font-bold">-</span>
            </div>
            
            <!-- Senarai Sub Wasiat -->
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

<!-- Dokumen Sepencarian -->
        <div class="w-full space-y-4">
            <div class="font-semibold uppercase tracking-wide">Dokumen Deklarasi Harta Sepencarian:</div>
            
            <!-- Tempat kosong untuk senarai penerima dimasukkan secara dinamik oleh JS -->
            <div id="tocSepencarian" class="space-y-4 pl-6">
                <!-- JavaScript akan masukkan senarai penerima di sini secara automatik -->
            </div>
        </div>
        
        <!-- Dokumen Hibah (Pecahan Mengikut Penerima) -->
        <div class="w-full space-y-4">
            <div class="font-semibold uppercase tracking-wide">Dokumen Pengisytiharan Hibah:</div>
            
            <!-- Tempat kosong untuk senarai penerima dimasukkan secara dinamik oleh JS -->
            <div id="tocHibahList" class="space-y-4 pl-6">
                <!-- JavaScript akan masukkan senarai penerima di sini secara automatik -->
            </div>
        </div>

        <div class="flex items-end w-full">
            <span class="font-semibold uppercase tracking-wide whitespace-nowrap">Lampiran</span>
            <div class="flex-grow border-b-[3px] border-dotted border-[#153638]/40 mx-4 relative top-[-6px]"></div>
            <span id="tocLampiran" class="font-bold">-</span>
        </div>

    </div>
    
    <div class="pdf-footer"></div>
</div>

<!-- PAGE 3 (MAKLUMAT PELANGGAN & PERUNDING) -->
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

<!-- BAHAGIAN KANDUNGAN DINAMIK (WASIAT & HIBAH) -->
<div id="sectionWasiat"></div>
<div id="sectionSepencarian"></div>   
<div id="sectionHibah"></div>
<div id="sectionLampiran"></div>

</div>  
                
`;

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
 * Bina dokumen dalam #pdfContent.
 * @param o.db      Firestore
 * @param o.userId  uid pelanggan
 * @param o.data    data users/{uid}/mawaris/maklumat
 */
export async function paparDokumenMawaris({ db, userId, data }) {
document.getElementById("pdfContent").innerHTML = tambahTocJadual(RANGKA);

const alamatPenuh = [
        data.alamat1,
        data.alamat2,
        `${data.poskod || ""} ${data.bandar || ""}`.trim(),
        data.negeri
    ]
    .filter(Boolean)
    .join(", ");
                        
const userDoc = await getDoc(
    doc(db, "users", userId)
);

const userData = userDoc.data();

                        
const warisMap = {};

(data.waris || []).forEach(w => {

    warisMap[(w.nama || "").trim()] = w;

});                     

function groupHibahByRecipient(data){

    const grouped = {};

    function addProperty(item, jenis){

       const senaraiPenerima =
    item.penerimaHibah ||
    item.penerimaHibahTakAlih ||
    [];

if(!senaraiPenerima.length) return;

senaraiPenerima.forEach(penerima=>{

            const nama = penerima.nama?.trim();

            if(!nama) return;

            if(!grouped[nama]){

    const info = warisMap[nama] || {};

    grouped[nama] = {

        nama,

        ic: info.ic || "",
        hubungan: info.hubungan || "",
        alamat: info.alamat || "",
        tarikhLahir: info.tarikhLahir || "",
        telefon: info.telefon || "",
        peratus: penerima.peratus || "",
        
        status: info.status || "",
        pemegangAmanah: data.pemegangAmanah || {},
            
        hartaAlih: [],
        hartaTakAlih: []

    };

}

            

            grouped[nama][jenis].push({

                namaHarta:item.nama || "-",
                rujukan:item.rujukan || "-",
                nilai:item.nilai || "-",
                alamat: item.alamat || "-", // <-- TAMBAH BARIS INI
                pemilikan:item.pemilikan || "-",
                kategori:item.kategori || "-",
                peratus:penerima.peratus || "-"

            });

        });

    }

    (data.hartaAlih || []).forEach(item=>{
        addProperty(item,"hartaAlih");
    });

    (data.hartaTakAlih || []).forEach(item=>{
        addProperty(item,"hartaTakAlih");
    });

    return grouped;

}
                        
                        
const lampiranSnap =
await getDocs(
collection(
db,
"users",
userId,
"mawarisDocuments"
)
);
                        
const groupedHibah = groupHibahByRecipient(data);
                        
                        
function groupSepencarianByRecipient(data){

    const grouped = {};

    function addProperty(item, jenis){

       const senaraiPenerima =
    item.penerimaSepencarian ||
    item.penerimaSepencarianTakAlih ||
    [];

if(!senaraiPenerima.length) return;

console.log(item);
console.log(item.penerimaSepencarian);
console.log(item.penerimaSepencarianTakAlih);
console.log(Array.isArray(item.penerimaSepencarian));
console.log(Array.isArray(item.penerimaSepencarianTakAlih));
        
senaraiPenerima.forEach(penerima=>{

            const nama = penerima.nama?.trim();

            if(!nama) return;

            if(!grouped[nama]){

    const info = warisMap[nama] || {};

    grouped[nama] = {

        nama,

        ic: info.ic || "",
        hubungan: info.hubungan || "",
        alamat: info.alamat || "",
        tarikhLahir: info.tarikhLahir || "",
        telefon: info.telefon || "",
        peratus: penerima.peratus || "",
        
        status: info.status || "",
        pemegangAmanah: data.pemegangAmanah || {},
            
        hartaAlih: [],
        hartaTakAlih: []

    };

}

            

            grouped[nama][jenis].push({

                namaHarta:item.nama || "-",
                rujukan:item.rujukan || "-",
                nilai:item.nilai || "-",
                alamat: item.alamat || "-", // <-- TAMBAH BARIS INI
                pemilikan:item.pemilikan || "-",
                kategori:item.kategori || "-",
                peratus:penerima.peratus || "-"

            });

        });

    }

    (data.hartaAlih || []).forEach(item=>{
        addProperty(item,"hartaAlih");
    });

    (data.hartaTakAlih || []).forEach(item=>{
        addProperty(item,"hartaTakAlih");
    });

    return grouped;

}
                        
                        

const sepencarianLampiranSnap =
await getDocs(
collection(
db,
"users",
userId,
"sepencarianDocuments"
)
);
                        


const groupedSepencarian = groupSepencarianByRecipient(data);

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

// 2. TUKAR SYARAT INI: Check wasiatSah.length, bukan data.wasiatSatuPerTiga.length
if (wasiatSah.length === 0) {
    // KES 1: JIKA TIADA DATA WASIAT 1/3 (Ayat pendek sahaja)
    bahagianWasiat13 = `
    <p>
        Harta Pusaka saya hendaklah dibahagikan mengikut pembahagian yang dinyatakan di dalam dokumen wasiat ini kepada waris-waris saya yang sah dan layak untuk menerima harta pusaka tersebut. 
        Senarai waris-waris saya pada masa dokumen wasiat ini dibuat dilampirkan bersama dokumen wasiat ini sebagai <strong>Lampiran A</strong>. 
        Pembahagian yang saya nyatakan adalah selepas ditolak bahagian <strong>Wasiat 1/3</strong> saya kepada bukan waris seperti yang diperincikan di bawah (jika ada).
    </p>
    `;
} else {
    // KES 2: JIKA ADA DATA WASIAT 1/3 (Ayat panjang + Jadual)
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
                        
                       const approvedDate =
data.approvedAt
? new Date(data.approvedAt)
: null;
                        
document.getElementById("tahun").innerHTML =
approvedDate
? approvedDate.getFullYear()
: new Date().getFullYear();
                        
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
<table
style="width:100%; border-collapse:collapse; font-size:14px; page-break-inside: avoid;">

<tr>
<th style="border:1px solid #000;padding:8px;width:30%;">
Perkara
</th>

<th style="border:1px solid #000;padding:8px;width:70%;">
Maklumat
</th>
</tr>

<tr>
<td style="border:1px solid #000;padding:8px;">
Nama
</td>

<td style="border:1px solid #000;padding:8px;">
${data.pemegangAmanah?.nama || "-"}
</td>
</tr>

<tr>
<td style="border:1px solid #000;padding:8px;">
No. Kad Pengenalan
</td>

<td style="border:1px solid #000;padding:8px;">
${data.pemegangAmanah?.ic || "-"}
</td>
</tr>

<tr>
<td style="border:1px solid #000;padding:8px;">
Hubungan
</td>

<td style="border:1px solid #000;padding:8px;">
${data.pemegangAmanah?.hubungan || "-"}
</td>
</tr>

<tr>
<td style="border:1px solid #000;padding:8px;">
Telefon
</td>

<td style="border:1px solid #000;padding:8px;">
${data.pemegangAmanah?.telefon || "-"}
</td>
</tr>

</table>
`;

// ==========================================
                        // LOGIK PECAHAN JADUAL HARTA ALIH (PAGINATION)
                        // ==========================================
                        let lampiranHartaAlih = "";
                        const hartaAlihArray = data.hartaAlih || [];
                        const maxRowsPerHartaAlih = 18; // Had maksimum baris sebelum muka surat baru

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
                                    if(item.pemilikan === "milikPenuh"){ pemilikanText = "Milik Penuh"; }
                                    if(item.pemilikan === "perkongsian"){ pemilikanText = "Perkongsian Nama"; }

                                    tableHTML += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;">${item.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.rujukan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:right !important;">${item.nilai || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${pemilikanText}</td>
                                    </tr>
                                    `;
                                });
                                tableHTML += `</tbody></table>`;

                                if (i === 0) {
                                    lampiranHartaAlih += tableHTML;
                                } else {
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
                        const maxRowsPerHartaTakAlih = 18; 

                        if (hartaTakAlihArray.length === 0) {
                            lampiranHartaTakAlih = "<p>Tiada maklumat Harta Tak Alih direkodkan.</p>";
                        } else {
                            for (let i = 0; i < hartaTakAlihArray.length; i += maxRowsPerHartaTakAlih) {
                                let chunk = hartaTakAlihArray.slice(i, i + maxRowsPerHartaTakAlih);
                                
                                let tableHTML = `
                                <table style="width:100%; border-collapse:collapse; font-size:14px; margin-bottom:20px;">
                                    <thead>
                                        <tr style="background-color:#f9fafb;">
                                            <th style="border:1px solid #000;padding:8px;">Nama Harta</th>
                                            <th style="border:1px solid #000;padding:8px;">No Geran</th>
                                            <th style="border:1px solid #000;padding:8px;">Nilai</th>
                                            <th style="border:1px solid #000;padding:8px;">Pemilikan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                `;
                                
                                chunk.forEach(item => {
                                    let pemilikanText = item.pemilikan === "perkongsian" ? "Perkongsian Nama" : "Milik Penuh";

                                    tableHTML += `
                                    <tr>
                                        <td style="border:1px solid #000;padding:8px;">${item.nama || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.rujukan || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:right !important;">${item.nilai || "-"}</td>
                                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${pemilikanText}</td>
                                    </tr>
                                    `;
                                });
                                tableHTML += `</tbody></table>`;

                                if (i === 0) {
                                    lampiranHartaTakAlih += tableHTML;
                                } else {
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

// 1. Letak fungsi convertToFraction di bahagian paling atas
function convertToFraction(percentage) {
    if (!percentage || percentage === 0) return "0 Bahagian";
    
    // Peratusan berasaskan 100
    let numerator = percentage;
    let denominator = 100;
    
    // Cari faktor sepunya terbesar (GCD) untuk permudahkan pecahan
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

        // -- FORMAT LAMA (Direct Data) --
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
        }
        // -- FORMAT BARU (PENAMA WARIS RAMAI) --
        else if (item.jenisPenama === "waris") {
            const penamaList = item.penamaWaris || [];
            const rowCount = penamaList.length > 0 ? penamaList.length : 1; // Kira jumlah waris untuk di-merge

            if (penamaList.length === 0) {
                // Jika user letak waris tapi tak isi nama
                lampiranBerpenama += `
                <tr>
                    <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.jenis || "-"}</td>
                    <td style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.akaun || "-"}</td>
                    <td colspan="4" style="border:1px solid #000;padding:8px;text-align:center;">Tiada Penama Direkodkan</td>
                </tr>`;
            } else {
                penamaList.forEach((w, idx) => {
                    lampiranBerpenama += `<tr>`;
                    
                    // Kolum Jenis dan No Akaun HANYA dilukis pada baris pertama, dan disuruh merge ke bawah (rowspan)
                    if (idx === 0) {
                        lampiranBerpenama += `
                        <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.jenis || "-"}</td>
                        <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.akaun || "-"}</td>
                        `;
                    }

                    // Kolum Penama dan ke atas dilukis seperti biasa setiap baris
                    lampiranBerpenama += `
                        <td style="border:1px solid #000;padding:8px;">${w.nama || "-"}</td>
                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.ic || "-"}</td>
                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.hubungan || "-"}</td>
                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(w.bahagian)}</td>
                    </tr>
                    `;
                });
            }
        } 
        // -- FORMAT BARU (PENAMA ORANG LAIN) --
        else {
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

        lampiranBerpenama += `
        </table>
        </div>
        `;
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

        // -- FORMAT LAMA (Direct Data) --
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
        }
        // -- FORMAT BARU (PENERIMA WARIS RAMAI) --
        else if (item.jenisPenerima === "waris") {
            const penerimaList = item.penerimaWaris || [];
            const rowCount = penerimaList.length > 0 ? penerimaList.length : 1; // Kira jumlah waris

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
                    
                    // Kolum Syarikat dan No Polisi HANYA dilukis pada baris pertama, merge ke bawah (rowspan)
                    if (idx === 0) {
                        lampiranTakaful += `
                        <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.syarikat || "-"}</td>
                        <td rowspan="${rowCount}" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;">${item.polisi || "-"}</td>
                        `;
                    }

                    // Kolum Penerima dan ke atas dilukis seperti biasa
                    lampiranTakaful += `
                        <td style="border:1px solid #000;padding:8px;">${w.nama || "-"}</td>
                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.ic || "-"}</td>
                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${w.hubungan || "-"}</td>
                        <td style="border:1px solid #000;padding:8px;text-align:center !important;">${convertToFraction(w.bahagian)}</td>
                    </tr>
                    `;
                });
            }
        } 
        // -- FORMAT BARU (PENERIMA ORANG LAIN) --
        else {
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

        lampiranTakaful += `
        </table>
        </div>
        `;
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
                <th style="border:1px solid #000; padding:8px; width:35%; text-align:center;">
                    Perkara ${data.pemiutang.length > 1 ? `(${index + 1})` : ""}
                </th>
                <th style="border:1px solid #000; padding:8px; width:65%; text-align:center;">
                    Maklumat
                </th>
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
                <th style="border:1px solid #000; padding:8px; width:35%; text-align:center;">
                    Perkara ${data.penghutang.length > 1 ? `(${index + 1})` : ""}
                </th>
                <th style="border:1px solid #000; padding:8px; width:65%; text-align:center;">
                    Maklumat
                </th>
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

const pesananText =
data.pesananWasiat || "Tiada pesanan khusus.";

const paragraphs = pesananText
.split("\n\n")
.filter(p => p.trim() !== "");

const maxCharsPerPage = 3000; // sama seperti preview & print asal

let currentPageLength = 0;
let currentPageContent = [];
let pagesPesanan = [];

paragraphs.forEach(paragraph => {

    if (
        currentPageLength + paragraph.length >
        maxCharsPerPage
    ) {

        pagesPesanan.push(
            currentPageContent.join("")
        );

        currentPageContent = [];
        currentPageLength = 0;
    }

    currentPageContent.push(`
        <p style="
            margin-bottom:12px;
            line-height:1.6;
            text-align:justify;
        ">
            ${paragraph}
        </p>
    `);

    currentPageLength += paragraph.length;
});

if(currentPageContent.length){
    pagesPesanan.push(
        currentPageContent.join("")
    );
}

let pesananHTML = pagesPesanan[0] || "";

for(let i=1; i<pagesPesanan.length; i++){

    pesananHTML += `

<div class="pdf-footer">
</div>

</div>

<div class="a4-page p-[18mm]">

<h3 style="
margin-top:40px;
margin-bottom:15px;
font-weight:bold;
">
<strong>
6. PESANAN KEPADA WARIS (SAMBUNGAN)
</strong>
</h3>

${pagesPesanan[i]}

`;

}
                        
                        
let finalContent =
wasiatContent

.replaceAll(
"{{LAMPIRAN_WARIS}}",
lampiranWaris
)  

.replaceAll(
"{{LAMPIRAN_PEMEGANG_AMANAH}}",
lampiranPemegangAmanah
)

.replaceAll(
"{{LAMPIRAN_HARTA_ALIH}}",
lampiranHartaAlih
)

.replaceAll(
"{{LAMPIRAN_HARTA_TAK_ALIH}}",
lampiranHartaTakAlih
)

.replaceAll("{{LAMPIRAN_BERPENAMA}}", lampiranBerpenama)
.replaceAll("{{LAMPIRAN_TAKAFUL}}", lampiranTakaful)
.replaceAll("{{LAMPIRAN_PEMIUTANG}}", lampiranPemiutang)
.replaceAll("{{LAMPIRAN_PENGHUTANG}}", lampiranPenghutang)                            

.replaceAll(
"{{PESANAN_WASIAT}}",
pesananHTML
)

.replaceAll(
"{{NAMA_PEWASIAT}}",
data.nama || "-"
)

.replaceAll(
"{{NO_IC_PEWASIAT}}",
data.ic || "-"
)

.replaceAll(
"{{ALAMAT_PEWASIAT}}",
alamatPenuh || "-"
)
                            
.replaceAll(
"{{HUBUNGAN_WASI1}}",
data.hubunganWasi1 || "-"
)

.replaceAll(
"{{NAMA_WASI1}}",
data.namaWasi1 || "-"
)

.replaceAll(
"{{NO_IC_WASI1}}",
data.icWasi1 || "-"
)

.replaceAll(
"{{HUBUNGAN_WASI2}}",
data.hubunganWasi2 || "-"
)

.replaceAll(
"{{NAMA_WASI2}}",
data.namaWasi2 || "-"
)

.replaceAll(
"{{NO_IC_WASI2}}",
data.icWasi2 || "-"
)

.replaceAll("{{SEKSYEN_WASIAT_13}}", bahagianWasiat13);

let lampiranHTML = "";

let hurufLampiran = "A".charCodeAt(0); // lampiran fail bermula A (jadual guna nombor)

for(const doc of lampiranSnap.docs){

    const file = doc.data();

const senaraiImej = await lampiranKeImej(file);
for(let pg = 0; pg < senaraiImej.length; pg++){
const base64Image = senaraiImej[pg];

    lampiranHTML += `

<div class="a4-page p-[18mm] dynamic-page">

<h2
style="
font-family:'Times New Roman', serif;
font-size:28px;
font-weight:400;
margin-top:30px;
margin-bottom:20px;
color:#153638;
text-transform:uppercase;
">
LAMPIRAN ${String.fromCharCode(hurufLampiran)}
:
${(file.namaLampiran || file.fileName).toUpperCase()}${pg > 0 ? " (SAMBUNGAN)" : ""}
</h2>

<img
src="${base64Image}"
style="
display:block;
max-width:170mm;
max-height:220mm;
width:auto;
height:auto;
margin:20px auto;
border:1px solid #ccc;
object-fit:contain;
">

<div class="pdf-footer"></div>

</div>

`;

}
    hurufLampiran++;

}
                      
// 2. Fungsi Harta Alih
function generateAlihTable(list){
    if(!list.length){
        return "<p>Tiada Harta Alih.</p>";
    }

    let html = `
    <table style="
        width:100%;
        border-collapse:collapse;
        font-size:14px; page-break-inside: avoid;
        margin-top:10px;
    ">
    <tr>
        <th style="border:1px solid #000;padding:8px;">Nama Harta</th>
        <th style="border:1px solid #000;padding:8px;">Rujukan</th>
        <th style="border:1px solid #000;padding:8px;">Nilai</th>
        <!-- Tukar tajuk kolum ke Bahagian -->
        <th style="border:1px solid #000;padding:8px;">Bahagian</th> 
    </tr>
    `;

    list.forEach(item => {
        html += `
        <tr>
           <td style="border:1px solid #000;padding:8px;">${item.namaHarta}</td>
            <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.rujukan}</td>
            <td style="border:1px solid #000;padding:8px;text-align:right !important;">${item.nilai}</td>
            <td style="border:1px solid #000;padding:8px;text-align:center !important;">
                ${convertToFraction(item.peratus)}
            </td>
        </tr>
        `;
    });

    html += "</table>";
    return html;
}

// 3. Fungsi Harta Tak Alih
function generateTakAlihTable(list){
    if(!list || !list.length){
        return "<p>Tiada Harta Tak Alih.</p>";
    }

    let html = `
    <table style="
        width:100%;
        border-collapse:collapse;
        font-size:14px; page-break-inside: avoid;
        margin-top:10px;
    ">
    <tr>
        <th style="border:1px solid #000;padding:8px;">Nama Harta</th>
        <th style="border:1px solid #000;padding:8px;">No. Geran</th>
        <th style="border:1px solid #000;padding:8px;">Alamat</th>
        <th style="border:1px solid #000;padding:8px;">Bahagian</th>
    </tr>
    `;

    list.forEach(item => {
        html += `
        <tr>
            <td style="border:1px solid #000;padding:8px;">${item.namaHarta}</td>
            <td style="border:1px solid #000;padding:8px;text-align:center !important;">${item.rujukan}</td>
            <td style="border:1px solid #000;padding:8px;">${item.alamat}</td>
            <td style="border:1px solid #000;padding:8px;text-align:center !important;">
                ${convertToFraction(item.peratus)}
            </td>
        </tr>
        `;
    });

    html += "</table>";
    return html;
}
                        
function formatDateMY(dateStr){

    if(!dateStr) return "-";

    return new Date(dateStr)
        .toLocaleDateString("ms-MY");

}

                        

let hibahHTML = "";

Object.values(groupedHibah).forEach((item, index) => {

    function getPihakPenerima(item) {
        const bawahUmur = item.status === "bawah18" || item.status === "oku";
        if (bawahUmur) {
            const p = item.pemegangAmanah || {};
            return {
                nama: p.nama || "-",
                ic: p.ic || "-",
                alamat: p.alamat || item.alamat || "-",
                gelaran: "Pemegang Amanah",
                intro: `selaku <strong>"Pemegang Amanah"</strong> bagi pihak <strong>${item.nama}</strong> (Penerima Hibah)`,
                benefisiari: item.nama
            };
        }
        return {
            nama: item.nama,
            ic: item.ic,
            alamat: item.alamat,
            gelaran: "Penerima Hibah",
            intro: `(selepas ini disebut sebagai <strong>"Penerima Hibah"</strong>)`,
            benefisiari: item.nama
        };
    }

    const pihak = getPihakPenerima(item);
    console.log(item);

    // Proses data ganti tempat kosong macam biasa
    let contentForThisRecipient = hibahContent
        .replaceAll("{{NAMA_PENERIMA}}", pihak.nama)
        .replaceAll("{{TABLE_ALIH}}", generateAlihTable(item.hartaAlih))
        .replaceAll("{{TABLE_TAK_ALIH}}", generateTakAlihTable(item.hartaTakAlih))
        .replaceAll("{{PEMEGANG_AMANAH}}", generatePemegangAmanah(item))
        .replaceAll("{{NAMA_PEMBERI}}", data.nama || "-")
        .replaceAll("{{IC_PEMBERI}}", data.ic || "-")
        .replaceAll("{{ALAMAT_PEMBERI}}", alamatPenuh || "-")
        .replaceAll("{{TELEFON_PEMBERI}}", data.telefon || "-")
        .replaceAll("{{IC_PENERIMA}}", pihak.ic || "-")
        .replaceAll("{{HUBUNGAN}}", item.hubungan || "-")
        .replaceAll("{{ALAMAT_PENERIMA}}", pihak.alamat || "-")
        .replaceAll("{{PERATUS}}", item.peratus || "-")
        .replaceAll("{{TARIKH_DOKUMEN}}", approvedDate ? approvedDate.toLocaleDateString("ms-MY") : "-")
        .replaceAll("{{TARIKH_LAHIR}}", formatDateMY(item.tarikhLahir))
        .replaceAll("{{LABEL_PENERIMA}}", pihak.gelaran)
        .replaceAll("{{INTRO_PENERIMA}}", pihak.intro)
        .replaceAll("{{BENEFISIARI}}", pihak.benefisiari);

    // =======================================================
    // TEKNIK KEBAL: Kita 'cop' ID pada setiap helai kertas
    // Walaupun HTML berterabur, kertas ini tetap tahu ia milik siapa!
    // =======================================================
    // 1. Letak data-target pada muka surat PERTAMA sahaja
contentForThisRecipient = contentForThisRecipient.replace(
    /class="a4-page/i, 
    `data-target="tocHibah_${index}" class="a4-page`);

hibahHTML += contentForThisRecipient;

});
                        
let sepencarianHTML = "";

// 1. Tambah parameter 'index' di sini
Object.values(groupedSepencarian).forEach((item, index) => { 
    const pihak = {
        nama: item.nama,
        ic: item.ic,
        alamat: item.alamat
    };
    
    // 1. Suntik penanda data-target ke muka surat PERTAMA sahaja
    let templateKandungan = sepencarianContent.replace(
        /class="a4-page/i, 
        `data-target="tocSepencarian_${index}" class="a4-page`
    );
    
    // 2. Isi semua data pembolehubah
    templateKandungan = templateKandungan
    .replaceAll("{{TABLE_ALIH}}", generateAlihTable(item.hartaAlih))
    .replaceAll("{{TABLE_TAK_ALIH}}", generateTakAlihTable(item.hartaTakAlih))
    .replaceAll("{{NAMA_PEMILIK}}", data.nama || "-")
    .replaceAll("{{IC_PEMILIK}}", data.ic || "-")
    .replaceAll("{{ALAMAT_PEMILIK}}", alamatPenuh || "-")
    .replaceAll("{{TELEFON_PEMILIK}}", data.telefon || "-")
    .replaceAll("{{NAMA_PENERIMA}}", pihak.nama)
    .replaceAll("{{IC_PENERIMA}}", pihak.ic)
    .replaceAll("{{ALAMAT_PENERIMA}}", pihak.alamat || "-")
    .replaceAll("{{HUBUNGAN}}", item.hubungan)
    .replaceAll("{{PERATUS}}", item.peratus);

    
    sepencarianHTML += templateKandungan;
});
    
// KUMPULKAN SEMUA SUNTIKAN DOM DI SINI SECARA BERURUTAN
document.getElementById("sectionWasiat").innerHTML = tukarLampiranKeJadual(finalContent);
document.getElementById("sectionSepencarian").innerHTML = sepencarianHTML;
document.getElementById("sectionHibah").innerHTML = hibahHTML;
document.getElementById("sectionLampiran").innerHTML = lampiranHTML;

seragamkanJadual(); // gaya tajuk & jadual seragam semua produk
autoPaginate();
                        
try {
    const currentDocRef = data.docRef || data.docRefNo || "-";

    // 1. Masukkan Nombor Rujukan ke TOC
    const docRefTOC = document.getElementById("docRefTOC");
    if (docRefTOC) docRefTOC.innerHTML = `DOC REF: ${currentDocRef}`;

    // 2. Set muka surat Maklumat
    const tocMaklumat = document.getElementById("tocMaklumat");
    if (tocMaklumat) tocMaklumat.innerText = "3";

// 3a. JANA SENARAI PENERIMA SEPENCARIAN DALAM TOC
    const tocSepencarianList = document.getElementById("tocSepencarian");
    
    if (tocSepencarianList && groupedSepencarian) {
        tocSepencarianList.innerHTML = ""; 
        
        // PAKSA JARAK RAPAT: Guna 'space-y-2' (atau space-y-1) dan margin atas (mt-2)
        // 'pl-4' digunakan supaya senarai ini masuk ke dalam (indent) sedikit.
        tocSepencarianList.className = "w-full pl-4 mt-2 space-y-2"; 

        Object.values(groupedSepencarian).forEach((item, index) => {
            // Hasilkan ID yang sepadan untuk Sepencarian
            const safeId = "tocSepencarian_" + index;
            
            tocSepencarianList.innerHTML += `
                <div class="flex items-end w-full">
                    <!-- KECILKAN FONT: Tambah text-[14px] atau text-sm pada nama -->
                    <span class="text-[14px] font-medium uppercase tracking-wide whitespace-nowrap opacity-90">• ${item.nama}</span>
                    
                    <div class="flex-grow border-b-[2px] border-dotted border-[#153638]/30 mx-4 relative top-[-5px]"></div>
                    
                    <!-- KECILKAN FONT: Tambah text-[14px] pada nombor muka surat -->
                    <span id="${safeId}" class="text-[14px] font-bold">-</span>
                </div>
            `;
        });
    }
    
  // 3b. JANA SENARAI PENERIMA HIBAH DALAM TOC
    const tocHibahList = document.getElementById("tocHibahList");
    if (tocHibahList && groupedHibah) {
        tocHibahList.innerHTML = ""; 
        
        // PAKSA JARAK RAPAT: Guna 'space-y-2' (atau space-y-1) dan margin atas (mt-2)
        // 'pl-4' digunakan supaya senarai ini masuk ke dalam (indent) sedikit.
        tocHibahList.className = "w-full pl-4 mt-2 space-y-2"; 

        Object.values(groupedHibah).forEach((item, index) => {
            const safeId = "tocHibah_" + index;
            tocHibahList.innerHTML += `
                <div class="flex items-end w-full">
                    <!-- KECILKAN FONT: Tambah text-[14px] atau text-sm pada nama -->
                    <span class="text-[14px] font-medium uppercase tracking-wide whitespace-nowrap opacity-90">• ${item.nama}</span>
                    
                    <div class="flex-grow border-b-[2px] border-dotted border-[#153638]/30 mx-4 relative top-[-5px]"></div>
                    
                    <!-- KECILKAN FONT: Tambah text-[14px] pada nombor muka surat -->
                    <span id="${safeId}" class="text-[14px] font-bold">-</span>
                </div>
            `;
        });
    }

    // 4. Gelung Muka Surat Keseluruhan
    const pages = document.querySelectorAll(".a4-page");

    pages.forEach((page, index) => {
        if (index === 0) return; // Abaikan Cover Page
        const pageNum = index + 1;

        // Update Footer
        const footer = page.querySelector(".pdf-footer");
        if (footer) {
            footer.innerHTML = `
                <span class="footer-docref">${currentDocRef}</span>
                <span class="page-number">${pageNum}</span>
            `;
        }

       // Update TOC Wasiat (Dan Sub-Topik)
        if (page.closest("#sectionWasiat")) {
            const tocWasiat = document.getElementById("tocWasiat");
            if (tocWasiat && tocWasiat.innerText === "-") {
                tocWasiat.innerText = pageNum;
            }
            
            // Baca keseluruhan teks pada helaian kertas ini
            const pageText = page.innerText.toUpperCase();
            
            // 1. Kesan Helaian 'Pelantikan Wasi'
            const tocWasi = document.getElementById("tocWasiat_wasi");
            if (tocWasi && tocWasi.innerText === "-" && pageText.includes("PELANTIKAN WASI")) {
                tocWasi.innerText = pageNum;
            }
            
            // 2. Kesan Helaian 'Pembahagian Harta Pusaka' atau Wasiat 1/3
            const toc13 = document.getElementById("tocWasiat_13");
            if (toc13 && toc13.innerText === "-" && (pageText.includes("WASIAT 1/3") || pageText.includes("SATU PER TIGA"))) {
                toc13.innerText = pageNum;
            }
            
            // 3. Kesan Helaian 'Pesanan Kepada Waris'
            const tocPesanan = document.getElementById("tocWasiat_pesanan");
            if (tocPesanan && tocPesanan.innerText === "-" && pageText.includes("PESANAN KEPADA WARIS")) {
                tocPesanan.innerText = pageNum;
            }
        }

      // Update TOC Sepencarian - Skrip akan terus baca ID yang kita 'cop' pada kertas tadi!
        if (page.closest("#sectionSepencarian")) {
            const targetId = page.getAttribute("data-target"); 
            if (targetId) {
                const targetSpan = document.getElementById(targetId);
                
                // Jika masih "-", ia akan catat muka surat PERTAMA yang dijumpai untuk ID tersebut
                if (targetSpan && targetSpan.innerText === "-") {
                    targetSpan.innerText = pageNum; 
                }
            }
        }

                // Update TOC Hibah - Skrip akan terus baca ID yang kita 'cop' pada kertas tadi!
        if (page.closest("#sectionHibah")) {
            const targetId = page.getAttribute("data-target"); 
            if (targetId) {
                const targetSpan = document.getElementById(targetId);
                
                // Jika masih "-", ia akan catat muka surat PERTAMA yang dijumpai untuk ID tersebut
                if (targetSpan && targetSpan.innerText === "-") {
                    targetSpan.innerText = pageNum; 
                }
            }
        }

        // Isi kandungan Jadual & Lampiran (lampiran = fail dimuat naik)
        tocJadualLampiran(page, pageNum);
    });
        sembunyiTocKosong();

} catch (e) {
    console.error("Ralat TOC:", e);
}
}
