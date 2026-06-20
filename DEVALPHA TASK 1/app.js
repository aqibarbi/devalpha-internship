
// --- Hamburger Menu Toggle ---
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', !isOpen);
});

function closeMobile() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        closeMobile();
    }
});

// --- Email Form Submission ---
function handleSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('email-input');
    const msg = document.getElementById('form-msg');

    if (input.value && input.value.includes('@')) {
        msg.style.display = 'block';
        input.value = '';
        input.placeholder = 'Thanks! Check your inbox.';
    } else {
        input.style.borderColor = '#E24B4A';
        input.placeholder = 'Please enter a valid email';
        setTimeout(() => {
            input.style.borderColor = '';
        }, 2000);
    }
}

// --- Smooth scroll for nav links ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
