// Fungsi untuk mendapatkan username dari sessionStorage
function getCurrentUser() {
    try {
        const userData = sessionStorage.getItem('currentUser');
        console.log("SessionStorage data:", userData);
        if (userData) {
            const parsed = JSON.parse(userData);
            console.log("Parsed user data:", parsed);
            return parsed;
        }
        console.log("Tidak ada user data di sessionStorage");
        return null;
    } catch (e) {
        console.error("Error membaca sessionStorage:", e);
        return null;
    }
}

// Fungsi untuk mendapatkan inisial dari username
function getInitials(username) {
    if (!username) return 'AD';
    const words = username.trim().split(' ');
    if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase();
    }
    return username.substring(0, 2).toUpperCase();
}

// Fungsi untuk mendapatkan path login yang benar berdasarkan lokasi halaman
function getLoginPath() {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/user/')) {
        return '../login.html';
    } else if (currentPath.includes('/moderator/')) {
        return '../login.html';
    } else if (currentPath.includes('/admin/')) {
        return '../login.html';
    }
    return 'login.html';
}

// Fungsi untuk menampilkan username di dashboard
function displayUsername() {
    const user = getCurrentUser();
    
    // Jika tidak ada user data, coba redirect ke login (tapi hanya jika benar-benar tidak ada)
    if (!user || !user.username) {
        // Tunggu sebentar untuk memastikan sessionStorage sudah ter-load
        setTimeout(function() {
            const retryUser = getCurrentUser();
            if (!retryUser || !retryUser.username) {
                // Jika setelah retry masih tidak ada, baru redirect
                const loginPath = getLoginPath();
                console.log("Tidak ada user data setelah retry, redirect ke:", loginPath);
                window.location.href = loginPath;
            } else {
                // Jika setelah retry ada, update tampilan
                updateUsernameDisplay(retryUser);
            }
        }, 100);
        return;
    }
    
    // Update tampilan username
    updateUsernameDisplay(user);
}

// Fungsi untuk update tampilan username
function updateUsernameDisplay(user) {
    const username = user.username;
    const capitalizedUsername = username.charAt(0).toUpperCase() + username.slice(1);
    
    // Update greeting di header
    const headerGreeting = document.getElementById('userGreeting');
    if (headerGreeting) {
        // Cek apakah ini dashboard moderator
        if (window.location.pathname.includes('moderator')) {
            headerGreeting.textContent = `Kak ${capitalizedUsername}`;
        } else {
            headerGreeting.textContent = `Halo, ${capitalizedUsername}!`;
        }
    }
    
    // Update hero greeting untuk user dashboard
    const heroGreeting = document.getElementById('heroGreeting');
    if (heroGreeting) {
        heroGreeting.textContent = `Halo, ${capitalizedUsername}! Yuk sebarkan kebaikan hari ini ✨`;
    }
    
    // Update initials untuk admin dashboard
    const userInitials = document.getElementById('userInitials');
    if (userInitials) {
        userInitials.textContent = getInitials(username);
    }
}

// Jalankan saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    displayUsername();
});

