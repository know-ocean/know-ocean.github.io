(() => {
    const nav = document.querySelector('.primary-nav');
    const navList = nav?.querySelector('.primary-nav-list');
    const menuToggle = document.querySelector('.mobile-nav-toggle');
    if (!nav || !navList || !menuToggle) return;

    const mobileBreakpoint = window.matchMedia('(max-width: 48rem)');
    const dropdowns = [...nav.querySelectorAll('.nav-dropdown')];
    const closeTimers = new WeakMap();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let mobileOpen = false;

    document.documentElement.classList.add('js');

    function panelFor(item) {
        return document.getElementById(item.querySelector('.nav-toggle').getAttribute('aria-controls'));
    }

    function setDropdownOpen(item, open) {
        const toggle = item.querySelector('.nav-toggle');
        const panel = panelFor(item);
        const timer = closeTimers.get(panel);
        if (timer) {
            window.clearTimeout(timer);
            closeTimers.delete(panel);
        }

        if (open) {
            dropdowns.filter(sibling => sibling !== item).forEach(sibling => setDropdownOpen(sibling, false));
            panel.hidden = false;
            panel.inert = false;
            panel.removeAttribute('aria-hidden');
            toggle.setAttribute('aria-expanded', 'true');
            item.classList.remove('opens-left');
            if (!mobileBreakpoint.matches) {
                const bounds = panel.getBoundingClientRect();
                if (bounds.right > window.innerWidth - 12) item.classList.add('opens-left');
            }
            requestAnimationFrame(() => {
                if (toggle.getAttribute('aria-expanded') === 'true') panel.classList.add('is-visible');
            });
        } else {
            toggle.setAttribute('aria-expanded', 'false');
            panel.inert = true;
            panel.setAttribute('aria-hidden', 'true');
            panel.classList.remove('is-visible');
            const delay = reducedMotion.matches ? 0 : 170;
            const closeTimer = window.setTimeout(() => {
                if (toggle.getAttribute('aria-expanded') === 'false') panel.hidden = true;
                closeTimers.delete(panel);
            }, delay);
            closeTimers.set(panel, closeTimer);
        }
    }

    function closeDropdowns() {
        dropdowns.forEach(item => setDropdownOpen(item, false));
    }

    function setMobileOpen(open) {
        mobileOpen = open;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        navList.hidden = mobileBreakpoint.matches && !open;
        if (!open) closeDropdowns();
    }

    function syncBreakpoint() {
        mobileOpen = false;
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        navList.hidden = mobileBreakpoint.matches;
        closeDropdowns();
    }

    dropdowns.forEach(item => {
        const toggle = item.querySelector('.nav-toggle');
        const panel = panelFor(item);
        toggle.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
        panel.inert = true;
        panel.setAttribute('aria-hidden', 'true');

        toggle.addEventListener('click', () => {
            setDropdownOpen(item, toggle.getAttribute('aria-expanded') !== 'true');
        });

        item.addEventListener('focusout', event => {
            if (!mobileBreakpoint.matches && !item.contains(event.relatedTarget)) {
                setDropdownOpen(item, false);
            }
        });
    });

    menuToggle.addEventListener('click', () => setMobileOpen(!mobileOpen));
    document.addEventListener('click', event => {
        if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
            closeDropdowns();
            if (mobileOpen) setMobileOpen(false);
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const openDropdown = dropdowns.find(item =>
            item.querySelector('.nav-toggle').getAttribute('aria-expanded') === 'true');
        if (!openDropdown && !mobileOpen) return;

        event.preventDefault();
        if (mobileOpen) {
            setMobileOpen(false);
            menuToggle.focus();
        } else {
            setDropdownOpen(openDropdown, false);
            openDropdown.querySelector('.nav-toggle').focus();
        }
    });

    if (mobileBreakpoint.addEventListener) {
        mobileBreakpoint.addEventListener('change', syncBreakpoint);
    } else {
        mobileBreakpoint.addListener(syncBreakpoint);
    }
    syncBreakpoint();
})();
