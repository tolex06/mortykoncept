/* --- Preloader --- */
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);
});

/* --- Mobile Menu Logic --- */
function toggleMenu() {
    const sidebar = document.getElementById('mobileSidebar');
    sidebar.classList.toggle('open');
}

/* --- Navbar Scroll Effect --- */
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

/* --- Scroll Animations (Intersection Observer) --- */
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const elementsToAnimate = document.querySelectorAll('.fade-in, .fade-up');
elementsToAnimate.forEach(el => observer.observe(el));