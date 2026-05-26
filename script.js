document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Menu Mobile ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navLinks.classList.toggle('mobile-active');
        });
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navLinks.classList.remove('mobile-active');
            });
        });
    }

    // --- 2. Active link au scroll ---
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (pageYOffset >= section.offsetTop - 250) {
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // --- 3. Année footer ---
    const yearElement = document.getElementById('year');
    if (yearElement) yearElement.textContent = new Date().getFullYear();

    // --- 4. Formulaire contact ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.contact-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const submitBtnIcon = submitBtn.querySelector('i');
            const originalText = submitBtnText.textContent;
            const originalIconClass = submitBtnIcon.className;

            submitBtnText.textContent = "Envoi...";
            submitBtnIcon.className = "fa-solid fa-spinner fa-spin";
            submitBtn.disabled = true;

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: new FormData(contactForm)
            })
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    submitBtnText.textContent = "Message envoyé !";
                    submitBtnIcon.className = "fa-solid fa-check";
                    submitBtn.style.background = "#10b981";
                    contactForm.reset();
                } else {
                    submitBtnText.textContent = "Erreur !";
                    submitBtnIcon.className = "fa-solid fa-exclamation-triangle";
                    submitBtn.style.background = "#ef4444";
                }
                setTimeout(() => {
                    submitBtnText.textContent = originalText;
                    submitBtnIcon.className = originalIconClass;
                    submitBtn.style.background = "";
                    submitBtn.disabled = false;
                }, 4000);
            })
            .catch(() => {
                submitBtnText.textContent = "Erreur réseau";
                submitBtnIcon.className = "fa-solid fa-wifi";
                submitBtn.style.background = "#ef4444";
                setTimeout(() => {
                    submitBtnText.textContent = originalText;
                    submitBtnIcon.className = originalIconClass;
                    submitBtn.style.background = "";
                    submitBtn.disabled = false;
                }, 4000);
            });
        });
    }

    // --- 5. Mode sombre / clair ---
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.className = 'fa-solid fa-sun';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

});