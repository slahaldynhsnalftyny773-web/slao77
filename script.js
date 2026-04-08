document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Toggle Logic
    const langToggleBtn = document.getElementById('langToggle');
    const htmlRoot = document.getElementById('html-root');
    
    // Default to 'ar' on load if not set
    let currentLang = 'ar';
    
    langToggleBtn.addEventListener('click', () => {
        if (currentLang === 'ar') {
            currentLang = 'en';
            htmlRoot.setAttribute('lang', 'en');
            htmlRoot.setAttribute('dir', 'ltr');
            langToggleBtn.textContent = 'العربية';
        } else {
            currentLang = 'ar';
            htmlRoot.setAttribute('lang', 'ar');
            htmlRoot.setAttribute('dir', 'rtl');
            langToggleBtn.textContent = 'English';
        }
    });

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible-on-scroll');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all hidden elements
    const hiddenElements = document.querySelectorAll('.hidden-on-load');
    hiddenElements.forEach(el => observer.observe(el));
});
