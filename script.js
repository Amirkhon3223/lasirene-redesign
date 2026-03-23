/* ============================================
   LA SIRÈNE NYC — Interactive Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- LOADER ----
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1200);
    });
    // Fallback in case load already fired
    if (document.readyState === 'complete') {
        setTimeout(() => loader.classList.add('hidden'), 1200);
    }

    // ---- HERO VIDEO BG ----
    const heroVideoBg = document.getElementById('heroVideoBg');
    if (heroVideoBg) {
        setTimeout(() => {
            heroVideoBg.classList.add('active');
        }, 3000);
    }

    // ---- NAVIGATION SCROLL EFFECT ----
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function updateNav() {
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active section highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();

    // ---- HAMBURGER MENU ----
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ---- NAV DROPDOWN ----
    const dropdownTrigger = document.querySelector('.nav-dropdown-trigger');
    const dropdownMenu = document.querySelector('.nav-dropdown-menu');

    if (dropdownTrigger && dropdownMenu) {
        dropdownTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('open');
            dropdownTrigger.classList.toggle('open');
        });

        document.addEventListener('click', () => {
            dropdownMenu.classList.remove('open');
            dropdownTrigger.classList.remove('open');
        });

        window.addEventListener('scroll', () => {
            dropdownMenu.classList.remove('open');
            dropdownTrigger.classList.remove('open');
        }, { passive: true });
    }

    // ---- SCROLL REVEAL (Intersection Observer) ----
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Respect animation-delay if set via style attribute
                const delay = entry.target.style.animationDelay;
                if (delay) {
                    const ms = parseFloat(delay) * 1000;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, ms);
                } else {
                    entry.target.classList.add('visible');
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- SMOOTH SCROLL for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ---- PARALLAX on hero ----
    const heroBg1 = document.querySelector('.hero-bg-1');
    const heroBg2 = document.querySelector('.hero-bg-2');
    const heroContent = document.querySelector('.hero-content');

    function parallax() {
        const scrolled = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrolled < heroHeight) {
            const factor = scrolled / heroHeight;
            if (heroBg1) heroBg1.style.transform = `scale(${1 + factor * 0.08}) translateY(${scrolled * 0.15}px)`;
            if (heroBg2) heroBg2.style.transform = `translateY(${scrolled * 0.08}px)`;
            if (heroContent) heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            if (heroContent) heroContent.style.opacity = 1 - factor * 1.2;
        }
    }

    window.addEventListener('scroll', parallax, { passive: true });

    // ---- CONCEPT SECTION parallax accents ----
    const conceptBgs = document.querySelectorAll('.concept-bg-accent');
    function conceptParallax() {
        conceptBgs.forEach(bg => {
            const section = bg.parentElement;
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.top < vh && rect.bottom > 0) {
                const progress = (vh - rect.top) / (vh + rect.height);
                bg.style.transform = `translateY(${(progress - 0.5) * 60}px)`;
            }
        });
    }
    window.addEventListener('scroll', conceptParallax, { passive: true });

});
