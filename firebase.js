import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    signOut,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ✅ تم وضع إعدادات مشروع STERIO SYSTEM الحقيقية والصحيحة بنسبة 100%
const firebaseConfig = {
    apiKey: "AIzaSyBFKvMBDZDOwf7E85KyJeAnUnVz939gHaQ",
    authDomain: "sterio-system.firebaseapp.com",
    projectId: "sterio-system",
    storageBucket: "sterio-system.firebasestorage.app",
    messagingSenderId: "984310502734",
    appId: "1:984310502734:web:a73995aad1e8b533383a1f",
    measurementId: "G-9TXY3835B9"
};

// تهيئة خدمات Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

/* ================= دوال الحسابات (Authentication) ================= */
export function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
}

export function register(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
}

export function logout() {
    return signOut(auth);
}

/* ================= جدار حماية الصفحات الحقيقي ================= */
export function protectPage(callback) {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = "login.html";
        } else {
            callback(user);
        }
    });
}

/* ================= إدارة قاعدة بيانات غرفة الدردشة ================= */
export async function sendMessage(username, text) {
    if (!text.trim()) return;
    await addDoc(collection(db, "messages"), {
        username: username,
        text: text,
        createdAt: serverTimestamp()
    });
}

export function listenMessages(callback) {
    const q = query(collection(db, "messages"), orderBy("createdAt"));
    return onSnapshot(q, (snapshot) => {
        const messages = [];
        snapshot.forEach(doc => {
            messages.push(doc.data());
        });
        callback(messages);
    });
}