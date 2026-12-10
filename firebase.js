import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { otpSah, HALAMAN_BEBAS, halamanSemasa } from "./otp.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyCR3hpOyMowg4yLMxBw3Iu3QkepGvSE0MU",
    authDomain: "alqawthar-mywaris.firebaseapp.com",
    projectId: "alqawthar-mywaris",
    storageBucket: "alqawthar-mywaris.firebasestorage.app",
    messagingSenderId: "3498810778",
    appId: "1:3498810778:web:ee36e0fe42f76698046e23"
};

// 1. Cipta 'app' dahulu
const app = initializeApp(firebaseConfig);

// 2. Barulah eksport semuanya berdasarkan 'app' di atas
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// 3. Pengawal 2FA: pengguna yang log masuk tetapi belum sahkan OTP
//    dihantar ke langkah OTP (login.html?otp=1), kemudian kembali ke halaman ini.
if (!HALAMAN_BEBAS.includes(halamanSemasa())) {
    onAuthStateChanged(auth, async (user) => {
        if (!user) return;
        try {
            if (await otpSah(user)) return;
        } catch (e) { console.warn("Semakan OTP gagal:", e); return; }
        const kembali = halamanSemasa() + location.search;
        location.replace("login.html?otp=1&next=" + encodeURIComponent(kembali));
    });
}
