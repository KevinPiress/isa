const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // Remove active classes
        navLinks.forEach(link => link.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));
        // Add active to clicked link and related page
        link.classList.add('active');
        const pageId = link.id.replace('link-', '');
        document.getElementById(pageId).classList.add('active');
    });
});

const messages = [
    "Você é a razão do meu sorriso todos os dias! 😍",
    "Cada momento com você é mágico! ✨",
    "Te amo mais do que palavras podem expressar! 💖",
    "Você é meu sonho realizado! 🌟",
    "Só você faz meu coração bater assim! ❤️"
];

const button = document.getElementById('surpriseBtn');
const messageDiv = document.getElementById('message');

button.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    messageDiv.textContent = messages[randomIndex];
});
