document.addEventListener('DOMContentLoaded', () => {
    // 1. Responsive Site Navigation (inline wide vs popover collapsed)
    const header = document.getElementById('site-header');
    const inner = header?.querySelector('.header-inner');
    const siteMenu = document.getElementById('site-menu');
    let lastMeasuredWidth = 0;

    function updateNavLayout() {
        if (!header || !inner || !siteMenu) return;
        const wasOpen = siteMenu.matches(':popover-open');
        const wasWide = header.classList.contains('is-wide');
        const currentWidth = header.getBoundingClientRect().width;

        if (!wasWide && currentWidth <= lastMeasuredWidth && lastMeasuredWidth > 0) {
            return;
        }
        lastMeasuredWidth = currentWidth;

        header.classList.add('is-measuring');
        header.classList.add('is-wide');
        siteMenu.removeAttribute('popover');

        const fitsWide = inner.scrollWidth <= inner.clientWidth;

        if (fitsWide) {
            header.classList.add('is-wide');
            siteMenu.removeAttribute('popover');
        } else {
            header.classList.remove('is-wide');
            siteMenu.setAttribute('popover', 'auto');
            if (wasOpen && typeof siteMenu.showPopover === 'function') {
                try {
                    siteMenu.showPopover();
                } catch {
                    // Ignore if already open or unsupported
                }
            }
        }

        requestAnimationFrame(() => {
            header.classList.remove('is-measuring');
        });
    }

    if (header && inner && siteMenu) {
        updateNavLayout();
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(updateNavLayout);
            ro.observe(header);
            ro.observe(siteMenu);
        } else {
            window.addEventListener('resize', updateNavLayout);
        }

        siteMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                if (!header.classList.contains('is-wide') && typeof siteMenu.hidePopover === 'function') {
                    try {
                        siteMenu.hidePopover();
                    } catch {
                        // Ignore when not open
                    }
                }
            });
        });
    }

    // 2. Project Category Filter Bar
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('[data-category]');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const selected = btn.dataset.filter || 'all';

            filterButtons.forEach((other) => {
                other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
            });

            projectItems.forEach((item) => {
                const categories = (item.dataset.category || '').split(/\s+/);
                const visible = selected === 'all' || categories.includes(selected);
                item.hidden = !visible;
                if (visible) {
                    item.classList.add('is-visible');
                }
            });
        });
    });

    // 3. Scroll Reveal Observer (respects prefers-reduced-motion via CSS)
    const revealTargets = document.querySelectorAll('.reveal-target');
    if (revealTargets.length > 0 && typeof IntersectionObserver !== 'undefined') {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );

        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // 4. Floating Back-to-Top Button
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        const toggleBackToTop = () => {
            backToTop.classList.toggle('is-visible', window.scrollY > 400);
        };
        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        toggleBackToTop();

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
