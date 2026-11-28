// Paparan telefon untuk consultant-dashboard.html (AQC).
// Desktop tidak disentuh: modul ini hanya mengisi #aqcMobile (md:hidden).
// Butang mobile memanggil butang desktop yang sedia ada (.click()),
// jadi logik akaun tamat tempoh / disabled kekal sama.

const RM = n => "RM" + Number(n || 0).toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const RM0 = n => "RM" + Number(n || 0).toLocaleString("ms-MY", { maximumFractionDigits: 0 });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const svg = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

const IKON = {
  usb: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  intro: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z",
  career: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  cpd: "M12 6.253v13M12 6.253C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  card: "M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2",
  renew: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  link: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1",
  home: "M3 10l9-7 9 7v9a2 2 0 01-2 2h-4v-6H9v6H5a2 2 0 01-2-2v-9z",
  clients: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  team: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  statement: "M9 12h6m-6 4h6M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z",
  profile: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
};

// Sasaran setiap butang mobile = butang desktop sedia ada
const MENU = [
  { label: "myUSB", ikon: "usb", sasar: () => document.querySelector("button[onclick*='consultant-usb.html']") },
  { label: "myIntroducer", ikon: "intro", sasar: () => document.getElementById("introducerBtn") },
  { label: "Career Path", ikon: "career", sasar: () => document.getElementById("careerBtn") },
  { label: "CPD", ikon: "cpd", sasar: () => document.getElementById("trainingBtn") },
  { label: "My Card", ikon: "card", sasar: () => document.getElementById("marketingBtn") },
  { label: "Renewal", ikon: "renew", sasar: () => document.getElementById("renewalBtn") },
  { label: "Pautan AQM", ikon: "link", oren: true, salin: "aqm", sasar: () => document.getElementById("copyReferralAqmBtn") },
  { label: "Pautan AQC", ikon: "link", oren: true, salin: "aqc", sasar: () => document.getElementById("copyReferralAqcBtn") }
];

const NAV = [
  { label: "Dashboard", ikon: "home", aktif: true },
  { label: "myClients", ikon: "clients", sasar: () => document.getElementById("clientsBtn") },
  { label: "myTeam", ikon: "team", sasar: () => document.getElementById("overridingBtn") },
  { label: "Statement", ikon: "statement", sasar: () => document.querySelector("button[onclick*='my-statement.html']") },
  { label: "Profile", ikon: "profile", sasar: () => document.getElementById("profileBtn") }
];

const LANGKAH = [
  { no: "1. Lulus", tajuk: "Diluluskan", baki: "Belum Cetak", k: "approved", st: "APPROVED" },
  { no: "2. Cetak", tajuk: "Dicetak", baki: "Belum Hantar", k: "printed", st: "PRINTED" },
  { no: "3. Hantar", tajuk: "Dihantar Kurier", baki: "Tunggu Akad", k: "sent", st: "SENT" },
  { no: "4. Akad", tajuk: "Selesai Akad", baki: "Belum Pengesahan", k: "akad", st: "AKAD" },
  { no: "5. Mahkamah", tajuk: "Pengesahan Mahkamah", baki: "Belum Diserah", k: "stamping", st: "STAMPING" },
  { no: "6. Serah AQM", tajuk: "Diserah kepada AQM", baki: "Belum Terima", k: "handover", st: "HANDOVER" },
  { no: "7. Terima AQM", tajuk: "Selesai (AQM Terima)", baki: null, k: "received", st: "COMPLETED" }
];

const KOD_PAI = ["WST", "HIB", "HSP", "MAW", "MCO", "MCT", "MCK", "MCZ"];
const WARNA_PAI = ["#3B82F6", "#F43F5E", "#F59E0B", "#FACC15", "#10B981", "#14B8A6", "#8B5CF6", "#84CC16"];

function butangDisabled(el) {
  return !el || el.disabled;
}

export function binaAqcMobile(o) {
  const akar = document.getElementById("aqcMobile");
  if (!akar) return;
  const d = o.data || {};
  const tamat = !!o.isExpired;

  // HEADER
  const header = `
  <header class="bg-[#153638] text-white px-[18px] pt-4 pb-[70px] flex flex-col gap-2">
    <div class="flex justify-between items-center">
      <span class="text-[12px] font-semibold tracking-[0.08em] text-[#e4c19d]">AL-QAWTHAR CONSULTANT</span>
      <button type="button" data-nav="Profile" aria-label="Profile" class="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">${svg(IKON.profile)}</button>
    </div>
    <div class="text-[18px] font-bold leading-tight">${esc(d.nama)}</div>
    <div class="flex gap-2 items-center text-[12px] text-white/85">
      <span>${esc(d.consultantNo)}</span>
      <span class="bg-[#e4c19d] text-[#153638] px-2 py-[2px] rounded-full font-bold text-[11px]">${esc(d.consultantLevel)}</span>
    </div>
  </header>`;

  // BANNER RENEWAL (salin dari desktop jika ada)
  const banner = o.bannerHTML ? `<div class="aqcm-banner">${o.bannerHTML}</div>` : "";

  // PENDAPATAN
  const pendapatan = `
  <section aria-label="Pendapatan" class="bg-white rounded-[18px] p-4 shadow-[0_6px_18px_rgba(0,0,0,0.08)] flex flex-col gap-3">
    <div class="flex justify-between items-start gap-2">
      <div>
        <div class="text-[11px] font-semibold text-gray-600">OUTSTANDING</div>
        <div class="text-[26px] font-bold text-red-700 leading-tight">${RM(o.outstanding)}</div>
      </div>
      <div class="text-right text-[11px] text-gray-600 flex flex-col gap-[2px]">
        <span>Total Earned <strong class="text-green-800">${RM(o.earned)}</strong></span>
        <span>Paid <strong class="text-blue-700">${RM(o.paid)}</strong></span>
      </div>
    </div>
    <div class="grid grid-cols-3 gap-2">
      <div class="bg-green-50 rounded-[10px] p-2"><div class="text-[10px] text-gray-600">Komisen</div><div class="text-[13px] font-bold text-green-800">${RM(o.totalCommission)}</div></div>
      <div class="bg-orange-50 rounded-[10px] p-2"><div class="text-[10px] text-gray-600">Overriding</div><div class="text-[13px] font-bold text-orange-800">${RM(o.totalOverriding)}</div></div>
      <div class="bg-blue-50 rounded-[10px] p-2"><div class="text-[10px] text-gray-600">USB</div><div class="text-[13px] font-bold text-blue-700">${RM(o.totalMyUsb)}</div></div>
    </div>
  </section>`;

  // MENU 8 IKON
  const menu = `
  <section aria-label="Menu" class="bg-white rounded-2xl px-2 py-[14px] grid grid-cols-4 gap-y-3 gap-x-1">
    ${MENU.map((m, i) => {
      const off = butangDisabled(m.sasar());
      const warna = off ? "bg-gray-200 text-gray-400" : (m.oren ? "bg-[#fdf3e7] text-[#9a5b1e]" : "bg-[#dbe7e7] text-[#153638]");
      return `<button type="button" data-menu="${i}" ${off ? 'disabled aria-disabled="true"' : ""} class="flex flex-col items-center gap-[6px] py-1 min-h-[64px] ${off ? "cursor-not-allowed" : ""}">
        <span class="w-11 h-11 rounded-[14px] ${warna} flex items-center justify-center">${svg(IKON[m.ikon])}</span>
        <span data-label class="text-[11px] font-semibold text-center leading-tight ${off ? "text-gray-400" : "text-gray-800"}">${m.label}</span>
      </button>`;
    }).join("")}
  </section>`;

  // STATUS DOKUMEN (leret)
  const t = o.timeline || {};
  const status = `
  <section class="bg-[#e6eeee] rounded-2xl py-[14px] pl-[14px] flex flex-col gap-[10px]">
    <div class="flex justify-between items-center pr-[14px]">
      <div>
        <div class="text-[13px] font-bold text-[#153638]">Workflow Status</div>
        <div class="text-[11px] text-gray-600">Leret ke kanan untuk langkah seterusnya</div>
      </div>
      <button type="button" onclick="location.reload()" aria-label="Kemas kini" class="w-9 h-9 rounded-[10px] bg-[#153638] text-white flex items-center justify-center">${svg(IKON.renew)}</button>
    </div>
    <div class="flex gap-2 overflow-x-auto pr-[14px] pb-1 snap-x" style="scrollbar-width:none">
      ${LANGKAH.map(l => {
        const selesai = t[l.k + "_done"] ?? 0;
        const baki = t[l.k + "_pending"] ?? 0;
        const bakiHTML = l.baki === null
          ? `<span class="text-[11px] text-green-800">Tamat</span>`
          : `<span class="text-[11px] px-[6px] py-[3px] rounded-md ${baki > 0 ? "text-orange-800 bg-orange-50" : "text-gray-600 bg-gray-50"}">${l.baki}: <strong>${baki}</strong></span>`;
        return `<a href="consultant-clients.html?status=${l.st}" class="snap-start shrink-0 basis-[128px] bg-white rounded-xl p-[10px] flex flex-col gap-1">
          <span class="text-[10px] font-bold text-green-800 bg-green-100 px-[6px] py-[2px] rounded-md self-start">${l.no}</span>
          <span class="text-[12px] font-bold text-gray-800 leading-tight">${l.tajuk}</span>
          <span class="text-[11px] text-gray-600">Selesai: <strong class="text-gray-800">${selesai}</strong></span>
          ${bakiHTML}
        </a>`;
      }).join("")}
    </div>
  </section>`;

  // KERJAYA
  let notaKerjaya = "";
  if (o.isDemoteWarning) {
    notaKerjaya = `<div class="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-[10px] py-2"><b>⚠️ Amaran Demotion:</b> KPI tahunan belum dicapai (RM${Number(o.maintainSalesReq).toLocaleString()} jualan & ${o.maintainRecruitReq} rekrut). Sila hubungi HQ.</div>`;
  }
  if (d.consultantLevel === "MGAM") {
    notaKerjaya += `<div class="text-[11px] text-amber-800 bg-amber-100 rounded-lg px-[10px] py-2">Tahniah! Anda rakan kongsi elit MGAM tertinggi agensi.</div>`;
  } else if (o.nextLevel && o.nextLevel !== "TOP LEVEL") {
    const sp = o.salesProgress || 0;
    notaKerjaya += `<div class="flex flex-col gap-1">
      <div class="flex justify-between text-[11px]"><span>Misi ke ${esc(o.nextLevel)}</span><span class="font-bold text-green-700">${sp.toFixed(0)}%</span></div>
      <div class="w-full bg-gray-200 rounded-full h-2"><div class="bg-green-500 h-2 rounded-full" style="width:${sp}%"></div></div>
      ${o.targetRecruits > 0 ? `<div class="flex justify-between text-[11px] mt-1"><span>Rekrut ${o.totalRecruits}/${o.targetRecruits}</span><span class="font-bold text-blue-700">${(o.recruitProgress || 0).toFixed(0)}%</span></div>
      <div class="w-full bg-gray-200 rounded-full h-2"><div class="bg-blue-500 h-2 rounded-full" style="width:${o.recruitProgress || 0}%"></div></div>` : ""}
      ${d.promotionRequest
        ? `<div class="text-[11px] text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg px-[10px] py-2 mt-1">Permohonan naik pangkat ke ${esc(o.nextLevel)} sedang diproses HQ.</div>`
        : `<div class="text-[11px] text-red-500 mt-1">Baki ${RM0(o.remainingSales)} jualan${o.targetRecruits > 0 ? ` dan ${o.remainingRecruit} rekrut` : ""}.</div>`}
    </div>`;
  }
  const kerjaya = `
  <section class="bg-white rounded-2xl p-[14px] flex flex-col gap-[10px]">
    <div class="flex justify-between items-center">
      <div class="text-[13px] font-bold text-[#153638]">Career Progression</div>
      <span class="text-[11px] font-bold text-[#153638] bg-[#e4c19d] px-2 py-[2px] rounded-full">${esc(d.consultantLevel)}</span>
    </div>
    <div class="grid grid-cols-4 gap-[6px] text-center">
      <div><div class="text-[15px] font-bold">${o.activeClients ?? 0}</div><div class="text-[10px] text-gray-600 leading-tight">Client</div></div>
      <div><div class="text-[15px] font-bold">${RM0(o.totalSales)}</div><div class="text-[10px] text-gray-600 leading-tight">Jualan Peribadi</div></div>
      <div><div class="text-[15px] font-bold">${RM0(o.overridingSales)}</div><div class="text-[10px] text-gray-600 leading-tight">Jualan Kumpulan</div></div>
      <div><div class="text-[15px] font-bold">${o.totalRecruits ?? 0}</div><div class="text-[10px] text-gray-600 leading-tight">Rekrut</div></div>
    </div>
    ${notaKerjaya}
  </section>`;

  // CARTA
  const carta = `
  <section class="bg-white rounded-2xl p-[14px] flex flex-col gap-3">
    <div class="text-[13px] font-bold text-[#153638]">Sales by Product</div>
    <div id="aqcmPaiLegend" class="flex flex-wrap justify-center gap-x-[14px] gap-y-[6px]"></div>
    <div class="flex justify-center"><div class="relative w-[170px] h-[170px]"><canvas id="aqcmPai"></canvas></div></div>
    <div id="aqcmPaiKosong" class="hidden text-center text-[11px] text-gray-500">Tiada jualan lagi.</div>
    <div class="text-[13px] font-bold text-[#153638] mt-1">Performance Summary ${new Date().getFullYear()}</div>
    <div class="relative w-full h-[200px]"><canvas id="aqcmBar"></canvas></div>
  </section>`;

  // NAV BAWAH
  const nav = `
  <nav aria-label="Navigasi utama" class="fixed left-0 right-0 bottom-0 z-40 bg-white border-t border-gray-200 grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
    ${NAV.map(n => {
      const off = n.sasar && butangDisabled(n.sasar());
      return `<button type="button" data-nav="${n.label}" ${n.aktif ? 'aria-current="page"' : ""} ${off ? 'disabled aria-disabled="true"' : ""} class="flex flex-col items-center gap-1 py-[6px] min-h-[52px] ${n.aktif ? "text-[#153638]" : off ? "text-gray-300" : "text-gray-500"}">
        ${svg(IKON[n.ikon]).replace('width="22" height="22"', 'width="20" height="20"')}
        <span class="text-[10px] font-semibold">${n.label}</span>
      </button>`;
    }).join("")}
  </nav>`;

  akar.innerHTML = `
    <div class="min-h-screen bg-gray-100 text-gray-800">
      ${header}
      <main class="px-[14px] pb-24 -mt-14 flex flex-col gap-[14px]">
        ${pendapatan}
        ${banner}
        ${menu}
        ${status}
        ${kerjaya}
        ${carta}
      </main>
      ${nav}
    </div>`;

  // Kecilkan banner desktop dalam mobile
  akar.querySelectorAll(".aqcm-banner > div").forEach(b => { b.classList.remove("p-5"); b.classList.add("p-4", "text-[13px]"); });
  akar.querySelectorAll(".aqcm-banner h2").forEach(h => { h.className = "font-bold text-[15px]" + (tamat ? "" : " text-red-700"); });
  akar.querySelectorAll(".aqcm-banner a").forEach(a => { a.classList.remove("px-5", "py-3", "mt-4"); a.classList.add("px-4", "py-2", "mt-3", "text-[13px]"); });

  // KLIK MENU
  akar.querySelectorAll("[data-menu]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const m = MENU[Number(btn.dataset.menu)];
      const sasar = m.sasar();
      if (butangDisabled(sasar)) return;
      if (m.salin) {
        // Salin pautan & tunjuk tanda di ikon mobile
        sasar.click();
        const lbl = btn.querySelector("[data-label]");
        const asal = lbl.textContent;
        lbl.textContent = "✓ Disalin";
        setTimeout(() => { lbl.textContent = asal; }, 2000);
        return;
      }
      sasar.click();
    });
  });

  // KLIK NAV
  akar.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const n = NAV.find(x => x.label === btn.dataset.nav);
      if (!n || n.aktif) { if (n?.aktif) window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const sasar = n.sasar();
      if (butangDisabled(sasar)) return;
      sasar.click();
    });
  });

  // CARTA PAI (Chart.js asal, legend singkatan di atas)
  const nilaiPai = o.pie || [];
  const jumlah = nilaiPai.reduce((a, b) => a + b, 0);
  const legend = document.getElementById("aqcmPaiLegend");
  legend.innerHTML = KOD_PAI.map((k, i) => nilaiPai[i] > 0
    ? `<span class="flex items-center gap-[6px] text-[11px] text-gray-700"><span class="w-[9px] h-[9px] rounded-sm shrink-0" style="background:${WARNA_PAI[i]}"></span>${k}</span>`
    : "").join("");
  if (!jumlah) document.getElementById("aqcmPaiKosong").classList.remove("hidden");

  if (window.Chart) {
    new window.Chart(document.getElementById("aqcmPai"), {
      type: "pie",
      data: { labels: KOD_PAI, datasets: [{ data: nilaiPai, backgroundColor: WARNA_PAI, borderColor: "#fff", borderWidth: 2 }] },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          datalabels: {
            color: "#fff", font: { weight: "bold", size: 11 },
            textShadowColor: "rgba(0,0,0,0.4)", textShadowBlur: 3,
            formatter: v => (!v || !jumlah) ? "" : +((v / jumlah) * 100).toFixed(1) + "%"
          }
        }
      }
    });

    new window.Chart(document.getElementById("aqcmBar"), {
      type: "bar",
      data: {
        labels: ["J", "F", "M", "A", "M", "J", "J", "O", "S", "O", "N", "D"],
        datasets: [
          { label: "Sales", data: o.monthlySales, backgroundColor: "rgba(21,54,56,0.9)", borderRadius: 3 },
          { label: "Commission", data: o.monthlyCommission, backgroundColor: "rgba(16,185,129,0.85)", borderRadius: 3 },
          { label: "Override", data: o.monthlyOverride, backgroundColor: "rgba(245,158,11,0.85)", borderRadius: 3 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "top", labels: { usePointStyle: true, boxWidth: 8, padding: 10, font: { size: 10 } } },
          tooltip: {
            callbacks: {
              title: items => ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogos", "Sep", "Okt", "Nov", "Dis"][items[0].dataIndex],
              label: c => `${c.dataset.label}: ${RM(c.parsed.y)}`
            }
          },
          datalabels: { display: false }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { beginAtZero: true, grid: { color: "#f3f4f6" }, ticks: { font: { size: 10 }, maxTicksLimit: 5 } }
        }
      }
    });
  }
}
