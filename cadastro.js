// 1. Importações necessárias
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

// 2. Sua configuração (Mantenha exatamente como está)
const firebaseConfig = {
    apiKey: "AIzaSyBJAEB5NqVws9M0Bl-Ux1OslfK0g6KauEQ",
    authDomain: "dados-streaming.firebaseapp.com",
    databaseURL: "https://dados-streaming-default-rtdb.firebaseio.com",
    projectId: "dados-streaming",
    storageBucket: "dados-streaming.firebasestorage.app",
    messagingSenderId: "166965131424",
    appId: "1:166965131424:web:929da8f4477d01374e31c5",
    measurementId: "G-SW1JVZV7RW"
};
// 3. INICIALIZAÇÃO (O que faltava!)
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 4. Lógica do Formulário
const regForm = document.getElementById('regForm'); // Certifique-se que o <form> no HTML tem id="regForm"

regForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    // Criptografia
    const passwordHash = CryptoJS.SHA256(password).toString();

    // Gravação no Banco
    set(ref(db, 'users/' + username), {
        username: username,
        email: email,
        password: passwordHash
    })
    .then(() => {
        alert("Excelente! Conta criada. Agora você já pode fazer login.");
        window.location.href = "index.html";
    })
    .catch((error) => {
        console.error("Erro ao registrar:", error);
        alert("Ops! Algo deu errado. Verifique o console.");
    });
});