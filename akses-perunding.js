// =====================================================================
// AKSES PERUNDING KE DOKUMEN PELANGGAN (PDPA)
// Lalai: perunding (AQC/AQP) TIDAK boleh lihat isi dokumen pelanggan.
// Pelanggan (AQM) boleh beri kebenaran sementara (7 hari) dan tarik balik bila-bila masa.
// Disimpan di users/{uid}.aksesPerunding = { sehingga, sehinggaMs, dibenarkanPada } atau null.
// Halaman perunding membaca users/{uid}/ringkasan/{produk} (status & tarikh sahaja, dijana Cloud Function).
// =====================================================================
import { db, auth } from './firebase.js';
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const TEMPOH_AKSES_HARI = 7;

// Benar jika kebenaran pelanggan masih aktif
export function aksesSah(userData) {
    const a = userData?.aksesPerunding;
    const ms = a?.sehinggaMs ?? (a?.sehingga ? new Date(a.sehingga).getTime() : 0);
    return ms > Date.now();
}

const fmt = (iso) => new Date(iso).toLocaleString("ms-MY", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
const IKON_KUNCI = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-6 h-6" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"/></svg>`;
const IKON_BUKA = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-6 h-6" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H3.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"/></svg>`;

// ---------------------------------------------------------------------
// KAD DI DASHBOARD AQM: <div data-akses-perunding="m|d"></div>
// ---------------------------------------------------------------------
export function pasangKadAkses() {
    const bekas = document.querySelectorAll("[data-akses-perunding]");
    if (!bekas.length) return;
    onAuthStateChanged(auth, async (user) => {
        if (!user) return;
        const ref = doc(db, "users", user.uid);
        let data = (await getDoc(ref)).data() || {};
        if (!data.referral) return; // tiada perunding, kad tidak perlu

        const lukis = () => {
            const aktif = aksesSah(data);
            bekas.forEach((el) => {
                const mobile = el.dataset.aksesPerunding === "m";
                el.className = `flex flex-col sm:flex-row sm:items-center gap-3 bg-white rounded-2xl shadow-sm border ${aktif ? "border-amber-300" : "border-gray-200"} ${mobile ? "p-4" : "p-5 mb-6"}`;
                el.innerHTML = `
                <div class="flex items-center gap-3 flex-1 min-w-0">
                  <span class="${mobile ? "w-11 h-11" : "w-12 h-12"} shrink-0 rounded-xl ${aktif ? "bg-amber-50 text-amber-700" : "bg-gray-100 text-[#153638]"} flex items-center justify-center">${aktif ? IKON_BUKA : IKON_KUNCI}</span>
                  <span class="flex-1 min-w-0">
                    <span class="block font-bold ${mobile ? "text-sm" : "text-lg"} text-[#153638]">Akses Perunding ke Dokumen</span>
                    <span class="block ${mobile ? "text-xs" : "text-sm"} text-gray-500 leading-snug">${aktif
                        ? `Perunding anda <b class="text-amber-700">boleh melihat</b> dokumen anda sehingga <b>${fmt(data.aksesPerunding.sehingga)}</b>.`
                        : `Dokumen anda sulit. Perunding <b>tidak boleh</b> melihat isinya kecuali anda benarkan (contoh: semasa akad, selama ${TEMPOH_AKSES_HARI} hari).`}</span>
                  </span>
                </div>
                <button type="button" data-tindakan="${aktif ? "tarik" : "benar"}" class="shrink-0 min-h-[44px] px-5 rounded-xl font-semibold text-sm transition ${aktif ? "border border-red-600 text-red-600 hover:bg-red-50" : "bg-[#153638] hover:bg-[#1d4a4d] text-white"}">${aktif ? "Tarik Balik" : `Benarkan ${TEMPOH_AKSES_HARI} Hari`}</button>`;
                el.querySelector("button").onclick = tukar;
            });
        };

        const tukar = async (e) => {
            const benar = e.currentTarget.dataset.tindakan === "benar";
            if (benar && !confirm(`Benarkan perunding anda melihat isi dokumen anda (senarai waris, harta dan pembahagian) selama ${TEMPOH_AKSES_HARI} hari?\n\nAnda boleh tarik balik kebenaran ini bila-bila masa.`)) return;
            const kini = new Date();
            const nilai = benar
                ? { sehingga: new Date(kini.getTime() + TEMPOH_AKSES_HARI * 864e5).toISOString(),
                    sehinggaMs: kini.getTime() + TEMPOH_AKSES_HARI * 864e5, dibenarkanPada: kini.toISOString() }
                : null;
            try {
                await updateDoc(ref, { aksesPerunding: nilai });
                data = { ...data, aksesPerunding: nilai };
                lukis();
            } catch (err) {
                alert("Gagal menyimpan: " + err.message);
            }
        };
        lukis();
    });
}

// ---------------------------------------------------------------------
// PENGAWAL HALAMAN PREVIEW (preview-*.html?uid=...)
// Bukan pemilik & bukan admin -> perlukan kebenaran pelanggan yang aktif.
// ---------------------------------------------------------------------
export function kawalPreview() {
    const uidPelanggan = new URLSearchParams(location.search).get("uid");
    if (!uidPelanggan) return;
    document.documentElement.style.visibility = "hidden";
    const tolak = () => {
        document.body.innerHTML = `<div style="max-width:420px;margin:80px auto;padding:24px;font-family:Inter,sans-serif;text-align:center;background:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,.1)">
            <h2 style="color:#153638;font-size:20px;font-weight:700;margin-bottom:8px">Dokumen Sulit</h2>
            <p style="color:#555;font-size:14px;line-height:1.5">Anda perlukan kebenaran pelanggan untuk melihat dokumen ini. Minta pelanggan tekan <b>"Benarkan ${TEMPOH_AKSES_HARI} Hari"</b> di dashboard mereka.</p>
            <button onclick="history.length>1?history.back():window.close()" style="margin-top:16px;background:#153638;color:#fff;padding:10px 20px;border-radius:12px;font-weight:600">Kembali</button></div>`;
        document.documentElement.style.visibility = "visible";
    };
    onAuthStateChanged(auth, async (user) => {
        if (!user) return;
        try {
            if (user.uid === uidPelanggan) { document.documentElement.style.visibility = "visible"; return; }
            if ((await getDoc(doc(db, "admins", user.uid))).exists()) { document.documentElement.style.visibility = "visible"; return; }
            const p = await getDoc(doc(db, "users", uidPelanggan));
            if (p.exists() && aksesSah(p.data())) { document.documentElement.style.visibility = "visible"; return; }
        } catch (e) { console.warn("Semakan akses perunding gagal:", e); }
        tolak();
    });
}

// Baca ringkasan produk (status & tarikh aliran kerja) untuk halaman perunding
export function refRingkasan(uid, produk) {
    return doc(db, "users", uid, "ringkasan", produk);
}
// Selepas perunding kemas kini borang: tunggu Cloud Function kemas kini ringkasan (maks ~10 saat)
export async function tungguRingkasan(uid, produk, statusBaru) {
    for (let i = 0; i < 20; i++) {
        const s = await getDoc(refRingkasan(uid, produk));
        if (s.exists() && s.data().status === statusBaru) return true;
        await new Promise((ok) => setTimeout(ok, 500));
    }
    return false;
}
