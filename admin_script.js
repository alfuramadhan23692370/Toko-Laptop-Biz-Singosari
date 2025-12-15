// admin_script.js

// Kunci Local Storage untuk kredensial admin
const ADMIN_USER_KEY = 'admin_username';
const ADMIN_PASS_KEY = 'admin_password';

// Kredensial Default (Gunakan ini untuk login pertama kali)
const DEFAULT_USERNAME = 'admin_toko_biz'; 
const DEFAULT_PASSWORD = '123'; 

function initializeAdminCredentials() {
    // Memastikan kredensial default ada di Local Storage jika belum pernah disetel
    if (!localStorage.getItem(ADMIN_USER_KEY)) {
        localStorage.setItem(ADMIN_USER_KEY, DEFAULT_USERNAME);
    }
    if (!localStorage.getItem(ADMIN_PASS_KEY)) {
        localStorage.setItem(ADMIN_PASS_KEY, DEFAULT_PASSWORD);
    }
    console.log(`[Admin Init] Kredensial default: U:${DEFAULT_USERNAME}, P:${DEFAULT_PASSWORD}`);
}

function checkAdminLogin() {
    // Digunakan di halaman dashboard untuk memblokir akses tanpa login
    return localStorage.getItem('isLoggedIn') === 'true';
}

function setAdminLoggedIn(isLoggedIn) {
    localStorage.setItem('isLoggedIn', isLoggedIn ? 'true' : 'false');
}

function handleLogin(event) {
    event.preventDefault(); 

    const usernameInput = document.getElementById('admin-username').value.trim();
    const passwordInput = document.getElementById('admin-password').value.trim();
    const messageElement = document.getElementById('login-message');

    const storedUsername = localStorage.getItem(ADMIN_USER_KEY);
    const storedPassword = localStorage.getItem(ADMIN_PASS_KEY);

    if (usernameInput === storedUsername && passwordInput === storedPassword) {
        messageElement.textContent = 'Login Berhasil! Mengalihkan...';
        messageElement.style.color = '#2ecc71'; 
        
        setAdminLoggedIn(true); // Set status login
        
        // ===========================================
        // KRITIS: TUJUAN REDIRECTION DIUBAH KE ADMIN_DASHBOARD.HTML
        // ===========================================
        setTimeout(() => {
             // Mengarahkan ke admin_dashboard.html
             window.location.href = 'admin_dashboard.html'; 
        }, 500);
       
    } else {
        messageElement.textContent = 'Username atau Password salah. Coba lagi.';
        messageElement.style.color = '#e74c3c'; 
    }
}

function handleLogout() {
    if (confirm('Anda yakin ingin logout?')) {
        setAdminLoggedIn(false);
        alert('Anda telah logout.');
        window.location.href = 'index.html';
    }
}


// INIT: Hanya dijalankan di halaman login_admin.html
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('admin-login-form');
    if (form) {
        initializeAdminCredentials();
        form.addEventListener('submit', handleLogin);
    }
});