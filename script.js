// ===== LANGUAGE TOGGLE =====
        let currentLang = 'id';

        function setLangLabel(lang) {
            const nextLang = lang === 'id' ? 'EN' : 'ID';
            const labelDesktop = document.getElementById('lang-label');
            const labelMobile  = document.getElementById('lang-label-mobile');
            if (labelDesktop) labelDesktop.textContent = nextLang;
            if (labelMobile)  labelMobile.textContent  = nextLang;
        }

        function applyLang(lang) {
            const pageBody = document.getElementById('page-body');
            pageBody.classList.toggle('lang-id', lang === 'id');
            pageBody.classList.toggle('lang-en', lang === 'en');
            document.documentElement.lang = lang;
        }

        function toggleLang() {
            currentLang = currentLang === 'id' ? 'en' : 'id';
            applyLang(currentLang);
            setLangLabel(currentLang);
        }

        document.getElementById('lang-toggle')?.addEventListener('click', toggleLang);
        document.getElementById('lang-toggle-mobile')?.addEventListener('click', toggleLang);

        // ===== SCROLL REVEAL =====
        function initScrollReveal() {
            const revealEls = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            revealEls.forEach(el => observer.observe(el));
        }
        initScrollReveal();

        // ===== BACK TO TOP =====
        function initBackToTop() {
            const btn = document.getElementById('back-to-top');
            if (!btn) return;

            btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

            window.addEventListener('scroll', () => {
                const isPastThreshold = window.scrollY > 400;
                btn.classList.toggle('hidden', !isPastThreshold);
                btn.classList.toggle('flex', isPastThreshold);
            });
        }
        initBackToTop();

        // ===== PRESTASI FILTER =====
        function setActiveTabStyle(btn, isActive) {
            btn.classList.toggle('bg-untan-navy',   isActive);
            btn.classList.toggle('text-white',       isActive);
            btn.classList.toggle('bg-white',        !isActive);
            btn.classList.toggle('text-slate-700',  !isActive);
            btn.classList.toggle('border',          !isActive);
            btn.classList.toggle('border-slate-200',!isActive);
        }

        function filterPrestasi(category) {
            document.querySelectorAll('.prestasi-tab-btn').forEach(btn => {
                setActiveTabStyle(btn, btn.dataset.tab === category);
            });
            document.querySelectorAll('#prestasi-grid .prestasi-card').forEach(card => {
                card.style.display = (category === 'all' || card.dataset.category === category) ? '' : 'none';
            });
        }

        function initPrestasiFilter() {
            document.querySelectorAll('.prestasi-tab-btn').forEach(btn => {
                btn.addEventListener('click', () => filterPrestasi(btn.dataset.tab));
            });
        }
        initPrestasiFilter();

        // ===== MEGA MENU =====
        (function initMegaMenu() {
            const menuItems = document.querySelectorAll('[data-menu]');
            if (!menuItems.length) return;

            let activeMenuId = null;

            function closeAllMenus() {
                document.querySelectorAll('.mega-panel').forEach(p => p.classList.remove('active'));
                updateButtonStates(null);
                activeMenuId = null;
            }

            function updateButtonStates(openMenuId) {
                menuItems.forEach(item => {
                    const isActive = item.getAttribute('data-menu') === openMenuId;
                    const btn      = item.querySelector('.nav-menu-btn');
                    const chevron  = item.querySelector('.fa-chevron-down');
                    if (btn) {
                        btn.classList.toggle('active', isActive);
                        btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
                    }
                    if (chevron) chevron.style.transform = isActive ? 'rotate(180deg)' : '';
                });
            }

            menuItems.forEach(item => {
                const menuId = item.getAttribute('data-menu');
                const btn    = item.querySelector('.nav-menu-btn');
                if (!btn) return;

                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (activeMenuId === menuId) {
                        closeAllMenus();
                    } else {
                        closeAllMenus();
                        updateButtonStates(menuId);
                        activeMenuId = menuId;
                    }
                });
            });

            document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllMenus(); });
            document.addEventListener('click',   e => { if (!e.target.closest('#main-nav') && activeMenuId) closeAllMenus(); });
        })();

        // ===== MOBILE MENU =====
        function initMobileMenu() {
            const menuBtn   = document.getElementById('mobile-menu-btn');
            const menu      = document.getElementById('mobile-menu');
            const closeBtn  = document.getElementById('close-mobile-menu');

            if (menuBtn && menu) {
                menuBtn.addEventListener('click', () => {
                    const isOpen = menu.classList.toggle('-translate-x-full') === false;
                    menuBtn.setAttribute('aria-expanded', String(isOpen));
                });
            }
            if (closeBtn && menu) {
                closeBtn.addEventListener('click', () => menu.classList.add('-translate-x-full'));
            }
        }
        initMobileMenu();

        // ===== LUCO CHATBOT BUBBLE =====
        function initLucoBubble() {
            const bubble   = document.getElementById('luco-bubble');
            const closeBtn = document.getElementById('luco-bubble-close');

            if (!bubble) return;

            setTimeout(() => bubble.classList.remove('hidden'), 3000);

            closeBtn?.addEventListener('click', (e) => {
                e.stopPropagation();
                bubble.classList.add('hidden');
            });
        }
        initLucoBubble();
