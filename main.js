/**
 * Showcase — main.js
 * Scroll-based reveal animations and nav behavior
 */

(function () {
    'use strict';

    // ── Intersection Observer for scroll reveals ──
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        // Stagger the reveal within the same batch
                        const delay = index * 80;
                        setTimeout(() => {
                            entry.target.classList.add('revealed');
                        }, delay);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        // Fallback: just show everything
        revealElements.forEach((el) => el.classList.add('revealed'));
    }

    // ── Nav background on scroll ──
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    function handleNavScroll() {
        const scrollY = window.scrollY;
        
        if (scrollY > 80) {
            nav.style.background = 'rgba(8, 9, 13, 0.85)';
            nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
        } else {
            nav.style.background = 'rgba(8, 9, 13, 0.6)';
            nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.06)';
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // ── Smooth anchor scrolling with offset ──
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80; // nav height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

})();
