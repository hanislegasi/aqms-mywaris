// Skala kertas A4 dalam modal pratonton supaya muat skrin telefon.
// Kertas kekal lebar 210mm (susun atur sama seperti PDF), cuma dikecilkan
// secara visual. Di skrin besar skala = 1 (tiada perubahan).
window.skalaA4 = function (bekas, kertas, ruang = 24) {
  if (!bekas || !kertas) return;
  kertas.style.flexShrink = "0";
  kertas.style.transformOrigin = "top left";
  const kira = () => {
    kertas.style.transform = "none";
    kertas.style.marginRight = kertas.style.marginBottom = "0px";
    const lebar = kertas.offsetWidth, tinggi = kertas.offsetHeight;
    const muat = bekas.clientWidth - ruang;
    if (!lebar || muat <= 0 || muat >= lebar) return;
    const s = muat / lebar;
    kertas.style.transform = `scale(${s})`;
    kertas.style.marginRight = `-${lebar - lebar * s}px`;
    kertas.style.marginBottom = `-${tinggi - tinggi * s}px`;
  };
  kira();
  if (!kertas._skalaA4) {
    kertas._skalaA4 = true;
    window.addEventListener("resize", kira);
    if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(kira)).observe(bekas);
  }
  return kira;
};
