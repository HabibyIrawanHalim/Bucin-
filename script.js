// Data Pesan
const text = "Hai Ndutt... ✨ Di hari Valentine ini, aku cuma mau bilang kalau kamu itu literally definisi keberuntungan buat aku. Makasih udah hadir dan bikin duniaku jadi penuh warna (dan penuh drama lucu kita). Tetap jadi Karina yang aku sayang ya, Ndutt! ❤️";
let index = 0;

// Typewriter Effect
function typeWriter() {
    const element = document.getElementById("typing-text");
    if (element && index < text.length) {
        element.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 40);
    }
}

// Navigation Functions
function goToQuiz() {
    document.body.style.opacity = "0";
    setTimeout(() => { window.location.href = "quiz.html"; }, 500);
}

function goToSurprise() {
    alert("Awww, aku juga sayang banget sama kamu! ❤️");
    window.location.href = "surprise.html";
}

// Button "Gak" lari-lari
function moveButton() {
    const btn = document.getElementById('noButton');
    
    // Mengatur posisi tombol menjadi absolute agar bisa dipindah-pindah
    btn.style.position = 'fixed'; 

    // Tambahkan di dalam fungsi moveButton
    const texts = ["Gak.", "Masa gak sih?", "Yakin?", "Yee dibilangin!", "Gak bisa diklik wkwk"];
    btn.innerText = texts[Math.floor(Math.random() * texts.length)];

    // Menghitung batas maksimal koordinat layar agar tombol tidak keluar layar
    const maxX = window.innerWidth - btn.offsetWidth - 20;
    const maxY = window.innerHeight - btn.offsetHeight - 20;

    // Menghasilkan angka acak untuk posisi X dan Y
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Menerapkan posisi baru ke tombol
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
}

// Falling Particles (Hati & Bunga)
function createParticle(type) {
    const particle = document.createElement('div');
    const isGarden = type === 'garden';
    particle.classList.add(isGarden ? 'floating-item' : 'heart-float');
    
    const items = isGarden ? ['🌸', '🌹', '🌷', '🌺', '❤️'] : ['❤️', '💖', '✨', '🌸'];
    particle.innerHTML = items[Math.floor(Math.random() * items.length)];
    
    particle.style.left = Math.random() * 100 + 'vw';
    const size = isGarden ? (Math.random() * 1.5 + 1) + 'rem' : (Math.random() * 20 + 15) + 'px';
    particle.style.fontSize = size;
    const duration = Math.random() * 3 + 4;
    particle.style.animationDuration = duration + 's';
    
    document.body.appendChild(particle);
    setTimeout(() => { particle.remove(); }, duration * 1000);
}

// Init Halaman
window.onload = () => {
    document.body.style.opacity = "1";
    
    if (document.getElementById("typing-text")) {
        typeWriter();
        setInterval(() => createParticle('heart'), 400);
    }
    
    if (document.getElementById("garden")) {
        setInterval(() => createParticle('garden'), 300);
    }

    if (document.body.classList.contains('quiz-page')) {
        setInterval(() => createParticle('heart'), 600);
    }
};