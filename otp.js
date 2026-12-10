// =====================================================================
// 2FA OTP EMEL — fungsi sepunya
// Sesi dikira "sah" jika custom claim otpAuthTime == auth_time token semasa.
// (Log masuk semula menukar auth_time, jadi OTP perlu dibuat semula.)
// OTP_AKTIF = false untuk matikan 2FA sementara (contoh: kecemasan).
// =====================================================================
export const OTP_AKTIF = false;

// Halaman yang tidak memerlukan OTP (awam / proses log masuk & daftar)
export const HALAMAN_BEBAS = [
    "", "index.html", "login.html", "register.html", "register-aqp.html", "forgot-password.html",
    "panduan-waris.html", "offline.html", "terms.html", "privacy-notice.html"
];

export async function otpSah(user, paksa = false) {
    if (!OTP_AKTIF || !user) return true;
    const t = await user.getIdTokenResult(paksa);
    if (t.claims.demo === true) return true; // akaun demo (ditanda superadmin) dikecualikan
    return !!t.claims.otpAuthTime && t.claims.otpAuthTime === t.claims.auth_time;
}

export function halamanSemasa() {
    return location.pathname.split("/").pop() || "";
}
