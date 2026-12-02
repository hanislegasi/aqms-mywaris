// Tapis teks pengguna sebelum dimasukkan ke HTML (elak XSS).
// Dimuat sebagai skrip biasa supaya tersedia di semua skrip halaman (window.esc).
window.esc = function (s) {
    return String(s ?? "").replace(/[&<>"'`]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" }[c]));
};
