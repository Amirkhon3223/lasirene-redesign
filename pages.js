/* ============================================
   LA SIRÈNE NYC — Pages Script
   Menu tabs + page-specific interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- MENU TABS ----
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuPanels = document.querySelectorAll('.menu-panel');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;

            // Deactivate all
            menuTabs.forEach(t => t.classList.remove('active'));
            menuPanels.forEach(p => p.classList.remove('active'));

            // Activate target
            tab.classList.add('active');
            const panel = document.getElementById('panel-' + targetTab);
            if (panel) {
                panel.classList.add('active');

                // Re-trigger scroll reveals for newly visible cards
                panel.querySelectorAll('.scroll-reveal:not(.visible)').forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight) {
                        el.classList.add('visible');
                    }
                });
            }
        });
    });

    // ---- MENU CARD HOVER TILT ----
    document.querySelectorAll('.menu-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `translateY(-4px) perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

});
