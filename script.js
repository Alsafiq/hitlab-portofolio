// =========================================================
// script.js - Interaksi Portofolio Pribadi
// =========================================================

// ===== 1. Dark Mode Toggle =====
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

// Terapkan tema ('light' / 'dark') dan perbarui teks tombol
const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeToggle.textContent = theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap';
};

// Ambil tema yang pernah dipilih (jika ada), kalau tidak ikuti pengaturan perangkat
let savedTheme = null;
try {
    savedTheme = localStorage.getItem('theme');
} catch (error) {
    // localStorage tidak tersedia, abaikan saja
}
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

// Saat tombol diklik, ganti tema lalu simpan pilihannya
themeToggle.addEventListener('click', () => {
    const newTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    try {
        localStorage.setItem('theme', newTheme);
    } catch (error) {
        // abaikan jika gagal menyimpan
    }
});


// ===== 2. Form Handling =====
const contactForm = document.getElementById('form-kontak');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // cegah halaman reload

    const nama = document.getElementById('nama').value.trim();

    // textContent dipakai agar isian pengguna tidak dibaca sebagai HTML
    formMessage.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;

    contactForm.reset(); // kosongkan form setelah terkirim
});


// ===== 3. Smooth Scroll =====
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        event.preventDefault();
        targetSection.scrollIntoView({
            behavior: reduceMotion.matches ? 'auto' : 'smooth',
            block: 'start'
        });
        history.pushState(null, '', targetId); // perbarui URL (#section)
    });
});