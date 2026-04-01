

  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";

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

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  import { getDatabase, ref, set, child, get, update, remove}
   from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const db = getDatabase();

// Referência aos elementos do HTML
const loginForm = document.getElementById('loginForm');
const userInput = document.getElementById('loginUsername');
const passwordInput = document.getElementById('loginPassword');

// Função de Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede a página de recarregar

    const username = userInput.value;
    const password = passwordInput.value;

    // 1. Criptografar a senha digitada para comparar com a do banco
    // Usamos SHA256 para gerar um hash da senha
    const passwordHash = CryptoJS.SHA256(password).toString();

    // 2. Buscar o usuário no Firebase Realtime Database
    const dbRef = ref(db);
    
    get(child(dbRef, `users/${username}`)).then((snapshot) => {
        if (snapshot.exists()) {
            const userData = snapshot.val();

            // 3. Validar se o Hash da senha coincide
            if (userData.password === passwordHash) {
                alert("Login realizado com sucesso! Bem-vindo.");
                
                // Salva o login na sessão do navegador (opcional)
                sessionStorage.setItem("usuarioLogado", username);

                // Redireciona para a página de filmes
                window.location.href = "cineflix.html"; 
            } else {
                alert("Senha incorreta!");
            }
        } else {
            alert("Usuário não encontrado!");
        }
    }).catch((error) => {
        console.error("Erro ao acessar o banco:", error);
        alert("Erro na conexão.");
    });
});
