//  Dark Mode Toggle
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


//Form Handling
const contactForm = document.getElementById('form-kontak');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // cegah halaman reload

    const nama = document.getElementById('nama').value.trim();

    // textContent dipakai agar isian pengguna tidak dibaca sebagai HTML
    formMessage.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;

    contactForm.reset(); // kosongkan form setelah terkirim
});


//Smooth Scroll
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


// ===== 4. Web API: ambil data pengguna dengan fetch() =====
const API_URL = 'https://jsonplaceholder.typicode.com/users';
const MAX_CARDS = 6; // jumlah kartu yang ditampilkan (minimal 6)

const userList = document.getElementById('user-list');
const userStatus = document.getElementById('user-status');

// Buat satu baris info, contoh: "Email: nama@contoh.com"
const createInfoLine = (label, value) => {
    const line = document.createElement('p');
    const labelEl = document.createElement('strong');
    labelEl.textContent = `${label}: `;
    line.appendChild(labelEl);
    line.appendChild(document.createTextNode(value));
    return line;
};

// Buat satu kartu pengguna secara dinamis
const createUserCard = (user) => {
    const card = document.createElement('article');
    card.className = 'card user-card';

    const name = document.createElement('h3');
    name.textContent = user.name;

    card.appendChild(name);
    card.appendChild(createInfoLine('Email', user.email));
    card.appendChild(createInfoLine('Perusahaan', user.company.name));
    return card;
};

// Tampilkan kartu-kartu ke halaman
const showUsers = (users) => {
    userList.textContent = ''; // kosongkan dulu
    users.slice(0, MAX_CARDS).forEach((user) => {
        userList.appendChild(createUserCard(user));
    });
};

// Ambil data dari API (async/await + try...catch)
const loadUsers = async () => {
    userStatus.textContent = 'Memuat data...';
    userStatus.classList.remove('error');

    try {
        const response = await fetch(API_URL);

        // Periksa status respons (404, 500, dll. tidak otomatis masuk catch)
        if (!response.ok) {
            throw new Error(`Status respons: ${response.status}`);
        }

        const users = await response.json(); // ubah JSON menjadi data JavaScript
        userStatus.textContent = '';
        showUsers(users);
    } catch (error) {
        console.error('Gagal mengambil data:', error);
        userList.textContent = '';
        userStatus.textContent = 'Maaf, data gagal dimuat';
        userStatus.classList.add('error');
    }
};

// Jalankan hanya jika elemen yang dibutuhkan ada di halaman
if (userList && userStatus) {
    loadUsers();
}
