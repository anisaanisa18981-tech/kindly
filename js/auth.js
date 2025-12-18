// Kredensial untuk setiap role
const credentials = {
    user: [
        {
            username: "oteng",
            email: "oteng@example.com",
            password: "oteng123",
            role: "user"
        }
    ],
    moderator: [
        {
            username: "pandi",
            email: "pandi@example.com",
            password: "pandi123",
            role: "moderator"
        }
    ],
    admin: [
        {
            username: "anisa",
            email: "anisa@example.com",
            password: "anisa123",
            role: "admin"
        }
    ]
};

// Fungsi untuk memvalidasi login (case-insensitive untuk username dan email)
function validateLogin(username, email, password, role) {
    const roleCredentials = credentials[role];
    
    if (!roleCredentials) {
        console.log("Role tidak ditemukan:", role);
        return null;
    }
    
    // Normalisasi input (lowercase untuk username dan email)
    const normalizedUsername = username.toLowerCase().trim();
    const normalizedEmail = email.toLowerCase().trim();
    
    // Cari kredensial yang cocok
    const user = roleCredentials.find(
        cred => cred.username.toLowerCase() === normalizedUsername && 
                cred.email.toLowerCase() === normalizedEmail && 
                cred.password === password &&
                cred.role === role
    );
    
    if (user) {
        console.log("Login berhasil:", user);
    } else {
        console.log("Login gagal - tidak ada kredensial yang cocok");
    }
    
    return user || null;
}

// Fungsi untuk redirect ke dashboard sesuai role
function redirectToDashboard(role) {
    const dashboardPaths = {
        user: "user/dashboard.html",
        moderator: "moderator/dashboard.html",
        admin: "admin/dashboard.html"
    };
    
    const path = dashboardPaths[role];
    if (path) {
        // Simpan informasi user ke sessionStorage
        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        
        const userInfo = {
            username: usernameInput ? usernameInput.value.trim() : '',
            email: emailInput ? emailInput.value.trim() : '',
            role: role
        };
        
        // Pastikan sessionStorage tersimpan dengan benar
        try {
            sessionStorage.setItem('currentUser', JSON.stringify(userInfo));
            console.log("User info disimpan ke sessionStorage:", userInfo);
            
            // Verifikasi bahwa data tersimpan
            const saved = sessionStorage.getItem('currentUser');
            if (saved) {
                console.log("Verifikasi sessionStorage berhasil:", JSON.parse(saved));
                // Redirect setelah memastikan data tersimpan
                window.location.href = path;
            } else {
                console.error("Gagal menyimpan ke sessionStorage");
            }
        } catch (e) {
            console.error("Error menyimpan ke sessionStorage:", e);
        }
    }
}

// Event listener untuk form login
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    
    if (!loginForm) {
        console.error("Form login tidak ditemukan!");
        return;
    }
    
    console.log("Form login siap!");
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const roleInput = document.getElementById('role');
        
        if (!usernameInput || !emailInput || !passwordInput || !roleInput) {
            errorMessage.textContent = "Form tidak lengkap!";
            errorMessage.style.display = "block";
            return;
        }
        
        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const role = roleInput.value;
        
        console.log("Mencoba login dengan:", { username, email, role });
        
        // Validasi input
        if (!username || !email || !password) {
            errorMessage.textContent = "Harap lengkapi semua field!";
            errorMessage.style.display = "block";
            return;
        }
        
        // Validasi login
        const user = validateLogin(username, email, password, role);
        
        if (user) {
            // Login berhasil
            errorMessage.style.display = "none";
            console.log("Redirecting ke dashboard:", role);
            redirectToDashboard(role);
        } else {
            // Login gagal
            errorMessage.textContent = "Username, email, atau password salah!";
            errorMessage.style.display = "block";
        }
    });
});

