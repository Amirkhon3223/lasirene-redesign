/* ============================================
   LA SIRENE NYC — Menu Pages Script
   Scrollspy, Smooth Scroll, Reveal Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- SCROLLSPY: Sticky Category Nav ----
    const categoryNav = document.querySelector('.menu-category-nav');
    const categoryLinks = document.querySelectorAll('.menu-cat-link');
    const menuCategories = document.querySelectorAll('.menu-category');

    if (categoryNav && categoryLinks.length && menuCategories.length) {

        // Highlight active category on scroll
        function updateScrollspy() {
            const scrollPos = window.scrollY;
            const navHeight = categoryNav.offsetHeight + 20;

            let currentCategory = '';

            menuCategories.forEach(category => {
                const sectionTop = category.offsetTop - navHeight - 60;
                const sectionBottom = sectionTop + category.offsetHeight;

                if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                    currentCategory = category.getAttribute('id');
                }
            });

            // If scrolled past all categories, keep last one active
            if (!currentCategory && scrollPos > 200) {
                const lastCategory = menuCategories[menuCategories.length - 1];
                currentCategory = lastCategory.getAttribute('id');
            }

            categoryLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === '#' + currentCategory) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', updateScrollspy, { passive: true });
        updateScrollspy();

        // Add stuck class when nav is sticky
        const navTop = categoryNav.offsetTop;

        function checkStuck() {
            if (window.scrollY >= navTop) {
                categoryNav.classList.add('stuck');
            } else {
                categoryNav.classList.remove('stuck');
            }
        }

        window.addEventListener('scroll', checkStuck, { passive: true });
        checkStuck();
    }

    // ---- SMOOTH SCROLL: Category Nav Links ----
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                const navHeight = categoryNav ? categoryNav.offsetHeight : 0;
                const offset = navHeight + 20;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: top,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- SCROLL REVEAL: IntersectionObserver for menu items ----
    const menuRevealElements = document.querySelectorAll('.menu-reveal');

    if (menuRevealElements.length) {
        const menuRevealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Stagger animation for items within same category
                    const delay = entry.target.dataset.delay;
                    if (delay) {
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, parseInt(delay));
                    } else {
                        entry.target.classList.add('visible');
                    }
                    menuRevealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px -40px 0px'
        });

        menuRevealElements.forEach(el => menuRevealObserver.observe(el));
    }

    // ---- CLOSE MOBILE MENU ON LINK CLICK ----
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger && mobileMenu) {
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

});
