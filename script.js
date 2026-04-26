(function () {
    'use strict';

    // ========================
    // STATE
    // ========================
    let activePage = 'Home';
    let hoveredProject = null;
    let showSplash = false;
    let forcedLandscape = false;
    let splashTimer = null;

    // ========================
    // DATA
    // ========================
    const projects = [
        {
            id: 1,
            title: "Luxe Dining Experience",
            short: "Reservation systems & Sensory UI.",
            tech: "Next.js • Stripe • Sanity",
            glowClass: "project-glow-orange",
            iconClass: "icon-orange",
            iconSVG: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.8-4-4-6.5c-.3 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>`
        },
        {
            id: 2,
            title: "Medical Professionalism",
            short: "Patient-centric booking & HIPAA-ready design.",
            tech: "React • Firebase • Tailwind",
            glowClass: "project-glow-cyan",
            iconClass: "icon-cyan",
            iconSVG: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
        },
        {
            id: 3,
            title: "Scalable Retail Solutions",
            short: "High-conversion checkout & Inventory sync.",
            tech: "Shopify • Remix • Prisma",
            glowClass: "project-glow-purple",
            iconClass: "icon-purple",
            iconSVG: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`
        }
    ];

    // ========================
    // SPLASH LOGIC
    // ========================
    function checkOrientation() {
        const isPortrait = window.innerHeight > window.innerWidth;
        const isSmall = window.innerWidth < 768;

        if (isSmall && isPortrait) {
            if (!forcedLandscape && !showSplash) {
                showSplash = true;
                renderSplash();
                startSplashTimer();
            }
        } else {
            if (showSplash) {
                hideSplash();
                forcedLandscape = false;
                updateForcedLandscape();
            }
        }
    }

    function renderSplash() {
        const splash = document.getElementById('splash');
        if (!splash) return;
        splash.classList.remove('hidden', 'fade-out');
        // Trigger bar animation
        const fill = document.getElementById('splashBarFill');
        if (fill) {
            fill.style.width = '0%';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    fill.style.width = '100%';
                });
            });
        }
    }

    function hideSplash() {
        showSplash = false;
        const splash = document.getElementById('splash');
        if (!splash) return;
        splash.classList.add('fade-out');
        setTimeout(() => {
            splash.classList.add('hidden');
            splash.classList.remove('fade-out');
        }, 800);
    }

    function startSplashTimer() {
        if (splashTimer) clearTimeout(splashTimer);
        splashTimer = setTimeout(() => {
            if (window.innerHeight > window.innerWidth && window.innerWidth < 768) {
                forcedLandscape = true;
                updateForcedLandscape();
            }
            hideSplash();
        }, 3000);
    }

    function updateForcedLandscape() {
        const app = document.getElementById('app');
        if (!app) return;
        if (forcedLandscape) {
            app.classList.add('forced-landscape');
        } else {
            app.classList.remove('forced-landscape');
        }
    }

    // ========================
    // SVG ICONS
    // ========================
    const icons = {
        arrowUpRight: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
        arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
        layout: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
        code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
        database: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
        star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    };

    // ========================
    // PAGE RENDERERS
    // ========================
    function renderHome() {
        return `
      <div class="home-hero-text rand-entrance">
        <h2 class="home-hero-h2">Engineering<br />Digital Excellence</h2>
        <p class="home-hero-p">NexTechZen crafts pixel-perfect,<br />lightning-fast websites and<br />powerful web applications that drive real business growth.</p>
      </div>
      <div class="home-info-card rand-entrance">
        <div class="what-we-do-card">
          <h3 class="what-we-do-title">What We Do</h3>
          <p class="what-we-do-desc">We transform complex business challenges into intuitive, high-performing digital solutions.</p>
        </div>
        <div class="trust-card">
          <div class="trust-left">
            <div class="avatar-stack">
              <img src="https://i.pravatar.cc/100?img=33" alt="User 1" />
              <img src="https://i.pravatar.cc/100?img=47" alt="User 2" />
              <img src="https://i.pravatar.cc/100?img=12" alt="User 3" />
            </div>
            <div class="trust-meta">
              <div class="stars">
                ${[0, 1, 2, 3, 4].map(() => `<svg class="star-icon" fill="#8cedba" stroke="#8cedba" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`).join('')}
              </div>
              <span class="trust-label">Trusted by clients</span>
            </div>
          </div>
          <div class="trust-arrow">
            ${icons.arrowUpRight}
          </div>
        </div>
      </div>
    `;
    }

    function renderServices() {
        const cards = [
            { iconSVG: icons.layout, title: "UI/UX Design", desc: "Intuitive, engaging, and beautiful user experiences that delight your customers." },
            { iconSVG: icons.code, title: "Custom Web Apps", desc: "Robust, scalable, and lightning-fast applications with modern tech stacks." },
            { iconSVG: icons.database, title: "Backend Systems", desc: "Secure, high-performance architectures and APIs that power your platform." },
        ];

        return `
      <div class="services-hero-text rand-entrance">
        <h2 class="services-hero-h2">Mastering<br />The Digital Landscape</h2>
        <p class="services-hero-p">From concept to launch, we deliver tailored technology that empowers your growth.</p>
      </div>
      <div class="services-cards-wrap rand-entrance">
        ${cards.map(card => `
          <div class="service-card rand-entrance">
            <div class="service-card-icon">${card.iconSVG}</div>
            <div>
              <h3 class="service-card-title">${card.title}</h3>
              <p class="service-card-desc">${card.desc}</p>
            </div>
            <div class="service-card-footer">
              <span class="service-card-learn">Learn More</span>
              <svg class="service-card-arrow" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    }

    function renderProjects() {
        return `
      <div class="projects-panel rand-entrance" id="projectsPanel">
        ${projects.map(proj => `
          <div class="project-card rand-entrance" data-id="${proj.id}">
            <div class="project-glow ${proj.glowClass}"></div>
            <div class="project-inner">
              <div class="project-icon-wrap ${proj.iconClass}">
                ${proj.iconSVG}
              </div>
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-short">${proj.short}</p>
            </div>
            <div class="project-tech">
              <span>${proj.tech}</span>
            </div>
            <div class="project-enter-btn-wrap">
              <button class="project-enter-btn">
                Enter Site
                ${icons.arrowRight}
              </button>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="projects-tagline rand-entrance">
        <p>A selection of our past achievements and digital solutions.</p>
      </div>
    `;
    }

    function renderAbout() {
        const values = [
            { label: "Precision", desc: "100% pixel-perfect layouts.", offset: false },
            { label: "Performance", desc: "Lightning-fast load speeds.", offset: true },
            { label: "Partnership", desc: "We grow with your business.", offset: false },
        ];
        return `
      <div class="about-panel rand-entrance">
        <div class="about-left">
          <h2 class="about-who">Who We Are</h2>
          <p class="about-desc">NexTechZen is a boutique development collective. We don't just build websites; we architect digital legacies. Our mission is to bridge the gap between complex engineering and intuitive user experiences.</p>
        </div>
        <div class="about-right">
          ${values.map(v => `
            <div class="about-value-card rand-entrance${v.offset ? ' offset' : ''}">
              <h4 class="about-value-label">${v.label}</h4>
              <p class="about-value-desc">${v.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="about-tagline rand-entrance">
        <p>Bridging innovation and excellence.</p>
      </div>
    `;
    }

    // ========================
    // RANDOM ENTRANCE ANIMATIONS
    // ========================
    function applyRandomEntranceAnimations(root) {
        if (!root) return;
        const candidates = Array.from(root.querySelectorAll('.rand-entrance'));
        if (candidates.length === 0) return;

        const vectors = [
            { x: -80, y: 0 },
            { x: 80, y: 0 },
            { x: 0, y: -80 },
            { x: 0, y: 80 },
            { x: -60, y: -60 },
            { x: 60, y: -60 },
            { x: -60, y: 60 },
            { x: 60, y: 60 },
        ];

        candidates.forEach((el, index) => {
            const vec = vectors[Math.floor(Math.random() * vectors.length)];
            const rot = (Math.random() * 8 - 4).toFixed(2);
            const delay = Math.floor(Math.random() * 120) + index * 35;
            const duration = 650 + Math.floor(Math.random() * 250);

            el.classList.remove('rand-entrance--run');
            el.style.setProperty('--reveal-x', `${vec.x}px`);
            el.style.setProperty('--reveal-y', `${vec.y}px`);
            el.style.setProperty('--reveal-rot', `${rot}deg`);
            el.style.setProperty('--reveal-delay', `${delay}ms`);
            el.style.setProperty('--reveal-duration', `${duration}ms`);

            // Restart animation reliably
            void el.offsetHeight;
            el.classList.add('rand-entrance--run');
        });
    }

    // ========================
    // MOBILE UI HELPERS
    // ========================
    function applyMobileContactLetterAnimation() {
        const btn = document.querySelector('.contact-btn');
        if (!btn) return;
        if (btn.dataset.lettersApplied === '1') return;

        const isMobile = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
        if (!isMobile) return;

        const text = (btn.textContent || '').trim();
        if (!text) return;

        btn.textContent = '';
        const frag = document.createDocumentFragment();
        Array.from(text).forEach((ch, i) => {
            if (ch === ' ') {
                frag.appendChild(document.createTextNode(' '));
                return;
            }
            const span = document.createElement('span');
            span.textContent = ch;
            span.style.setProperty('--i', String(i));
            frag.appendChild(span);
        });
        btn.appendChild(frag);
        btn.classList.add('contact-btn-letters');
        btn.dataset.lettersApplied = '1';
    }

    // ========================
    // RENDER PAGE
    // ========================
    function renderPage(page) {
        const container = document.getElementById('pageContent');
        if (!container) return;

        let html = '';
        switch (page) {
            case 'Home': html = renderHome(); break;
            case 'Services': html = renderServices(); break;
            case 'Projects': html = renderProjects(); break;
            case 'About Us': html = renderAbout(); break;
        }
        container.innerHTML = html;

        requestAnimationFrame(() => {
            applyRandomEntranceAnimations(container);
        });

        if (page === 'Projects') {
            bindProjectHover();
        }
    }

    // ========================
    // PROJECT HOVER
    // ========================
    function bindProjectHover() {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                hoveredProject = parseInt(card.dataset.id, 10);
                updateProjectCards();
            });
            card.addEventListener('mouseleave', () => {
                hoveredProject = null;
                updateProjectCards();
            });
        });
    }

    function updateProjectCards() {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach(card => {
            const id = parseInt(card.dataset.id, 10);
            card.classList.remove('hovered', 'dimmed');
            if (hoveredProject === null) {
                // all equal, no class needed
            } else if (id === hoveredProject) {
                card.classList.add('hovered');
            } else {
                card.classList.add('dimmed');
            }
        });
    }

    // ========================
    // NAV
    // ========================
    function setupNav() {
        const btns = document.querySelectorAll('.nav-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                activePage = btn.dataset.page;
                btns.forEach(b => {
                    b.classList.remove('nav-btn-active');
                });
                btn.classList.add('nav-btn-active');
                renderPage(activePage);
            });
        });
    }

    // ========================
    // INIT
    // ========================
    document.addEventListener('DOMContentLoaded', () => {
        document.documentElement.classList.add('js-anim');
        setupNav();
        renderPage(activePage);
        checkOrientation();
        applyMobileContactLetterAnimation();

        // Animate fixed UI blocks on refresh (brand/nav/contact/bottom-left/etc.)
        requestAnimationFrame(() => {
            applyRandomEntranceAnimations(document);
        });

        window.addEventListener('resize', checkOrientation);
        window.addEventListener('orientationchange', checkOrientation);

        // Trigger splash bar on load if splash is showing
        if (showSplash) {
            const fill = document.getElementById('splashBarFill');
            if (fill) {
                fill.style.width = '0%';
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        fill.style.width = '100%';
                    });
                });
            }
        }
    });

})();
