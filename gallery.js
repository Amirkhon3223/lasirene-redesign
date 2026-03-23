/* ============================================
   LA SIRENE NYC — Gallery Page Script
   Filter, Lightbox, Scroll Reveal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- FILTER FUNCTIONALITY ----
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let activeFilter = 'all';

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            if (filter === activeFilter) return;

            activeFilter = filter;

            // Update active button state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter gallery items
            galleryItems.forEach(item => {
                const location = item.dataset.location;
                if (filter === 'all' || location === filter) {
                    item.classList.remove('filtered-out');
                } else {
                    item.classList.add('filtered-out');
                }
            });

            // Update lightbox items list
            updateVisibleItems();
        });
    });

    // ---- LIGHTBOX ----
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxLocation = document.getElementById('lightboxLocation');
    const lightboxCaptionText = document.getElementById('lightboxCaptionText');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let visibleItems = [];
    let currentIndex = 0;

    function updateVisibleItems() {
        visibleItems = Array.from(galleryItems).filter(
            item => !item.classList.contains('filtered-out')
        );
    }

    // Initialize visible items
    updateVisibleItems();

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxContent() {
        if (currentIndex < 0 || currentIndex >= visibleItems.length) return;

        const item = visibleItems[currentIndex];
        const img = item.querySelector('img');
        const locationEl = item.querySelector('.gallery-item-location');
        const captionEl = item.querySelector('.gallery-item-caption');

        // Animate out briefly, then update
        lightboxImage.style.opacity = '0';
        lightboxImage.style.transform = 'scale(0.95)';

        setTimeout(() => {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightboxLocation.textContent = locationEl ? locationEl.textContent : '';
            lightboxCaptionText.textContent = captionEl ? captionEl.textContent : '';
            lightboxCounter.textContent = (currentIndex + 1) + ' / ' + visibleItems.length;

            lightboxImage.style.opacity = '1';
            lightboxImage.style.transform = 'scale(1)';
        }, 150);
    }

    function goToPrev() {
        if (visibleItems.length === 0) return;
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        updateLightboxContent();
    }

    function goToNext() {
        if (visibleItems.length === 0) return;
        currentIndex = (currentIndex + 1) % visibleItems.length;
        updateLightboxContent();
    }

    // Click gallery items to open lightbox
    galleryItems.forEach(item => {
        item.querySelector('.gallery-item-inner').addEventListener('click', () => {
            updateVisibleItems();
            const index = visibleItems.indexOf(item);
            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);

    // Navigate lightbox
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        goToPrev();
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        goToNext();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                goToPrev();
                break;
            case 'ArrowRight':
                goToNext();
                break;
        }
    });

    // ---- SCROLL REVEAL (IntersectionObserver) ----
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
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
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- MOBILE MENU: Close on link click ----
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

    // ---- PREVENT SCROLL when lightbox is open and user swipes ----
    lightbox.addEventListener('touchmove', (e) => {
        e.preventDefault();
    }, { passive: false });

    // ---- SWIPE SUPPORT for mobile lightbox ----
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                goToNext();
            } else {
                goToPrev();
            }
        }
    }, { passive: true });

});
