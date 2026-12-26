/* ═══════════════════════════════════════════════════════════════════
   MASOOD SULTAN - Portfolio Engine
   Three.js Globe · SPA Router · Excavation · Sound · Theme
   ═══════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    // ─── Seismic Mouse Trail ───────────────────────────────────────
    class SeismicTrail {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.points = [];
            this.maxPoints = 40;
            this.mouse = { x: -1000, y: -1000, vx: 0, vy: 0 };
            this.lastMouse = { x: -1000, y: -1000 };
            this.resize();
            this.bindEvents();
            this.animate();
        }

        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }

        bindEvents() {
            window.addEventListener('resize', () => this.resize());
            window.addEventListener('mousemove', (e) => {
                this.lastMouse.x = this.mouse.x;
                this.lastMouse.y = this.mouse.y;
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
                this.mouse.vx = this.mouse.x - this.lastMouse.x;
                this.mouse.vy = this.mouse.y - this.lastMouse.y;
                let speed = Math.sqrt(this.mouse.vx ** 2 + this.mouse.vy ** 2);
                let jitter = 0;
                if (speed > 5) {
                    jitter = (Math.random() - 0.5) * speed * 1.5;
                    if (jitter > 80) jitter = 80;
                    if (jitter < -80) jitter = -80;
                }
                this.points.push({ x: this.mouse.x, y: this.mouse.y + jitter, age: 0 });
                if (this.points.length > this.maxPoints) this.points.shift();
            });
        }

        animate() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const rgb = isLight ? '77, 124, 51' : '198, 229, 154';

            if (this.points.length > 1) {
                this.ctx.lineJoin = 'round';
                this.ctx.lineCap = 'round';
                for (let i = 1; i < this.points.length; i++) {
                    let p1 = this.points[i - 1];
                    let p2 = this.points[i];
                    let opacity = 1 - (p2.age / 40);
                    if (opacity < 0) opacity = 0;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.lineWidth = 2 * opacity;
                    this.ctx.strokeStyle = `rgba(${rgb}, ${opacity})`;
                    this.ctx.shadowBlur = 10 * opacity;
                    this.ctx.shadowColor = `rgba(${rgb}, ${opacity})`;
                    this.ctx.stroke();
                    p1.age += 1;
                }
                this.points[this.points.length - 1].age += 1;
                this.points = this.points.filter(p => p.age < 40);
            }
            requestAnimationFrame(() => this.animate());
        }
    }

    // ─── Sound Engine (Web Audio API) ──────────────────────────────
    let audioCtx = null;
    let soundEnabled = true;

    function getAudioCtx() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        return audioCtx;
    }

    function playPickaxeSound() {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioCtx();
            // Metallic strike
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const osc2 = ctx.createOscillator();
            const gain2 = ctx.createGain();

            osc.type = 'square';
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

            osc2.type = 'triangle';
            osc2.frequency.setValueAtTime(1200, ctx.currentTime);
            osc2.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
            gain2.gain.setValueAtTime(0.1, ctx.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

            osc.connect(gain).connect(ctx.destination);
            osc2.connect(gain2).connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc2.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.25);
            osc2.stop(ctx.currentTime + 0.2);
        } catch (e) { /* Silent fail */ }
    }

    function playSeismicPulse(intensity) {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioCtx();
            // Low rumble
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(40 + intensity * 10, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 0.5);
            gain.gain.setValueAtTime(0.2 + intensity * 0.05, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
            osc.connect(gain).connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.7);

            // High crackle
            const bufferSize = ctx.sampleRate * 0.15;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.08 + intensity * 0.02, ctx.currentTime);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
            noise.connect(noiseGain).connect(ctx.destination);
            noise.start(ctx.currentTime);
        } catch (e) { /* Silent fail */ }
    }

    function playRevealSound() {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioCtx();
            const notes = [523.25, 659.25, 783.99, 1046.5]; // C5-E5-G5-C6
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
                gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.12);
                gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + i * 0.12 + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.8);
                osc.connect(gain).connect(ctx.destination);
                osc.start(ctx.currentTime + i * 0.12);
                osc.stop(ctx.currentTime + i * 0.12 + 1);
            });
        } catch (e) { /* Silent fail */ }
    }

    function playClickSound() {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.06);
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
            osc.connect(gain).connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.1);
        } catch (e) { /* Silent fail */ }
    }

    // ─── Configuration ─────────────────────────────────────────────
    const GLOBE_RADIUS = 1.0;
    const GLOBE_SEGMENTS = 64;
    const AUTO_ROTATE_SPEED = 0.0008;
    const CAMERA_DISTANCE = 2.6;
    const MAX_DIGS = 5;
    const BERLIN = { lat: 52.52, lng: 13.405 };
    const WORLD_ATLAS_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json';

    // ─── State ─────────────────────────────────────────────────────
    let currentPage = 'home';
    let digStage = 0;
    let globeReady = false;
    let excavated = false;
    let countriesLoaded = false; // Guard against double-load

    // Three.js objects
    let scene, camera, renderer;
    let globeGroup, countryLinesMesh, globeMesh, atmosphereMesh, gridGroup, starsMesh;
    let cracksGroup;
    let activeParticles = [];
    let mouseX = 0, mouseY = 0;
    let animationId = null;

    // ─── DOM References ────────────────────────────────────────────
    const refs = {};
    function cacheDom() {
        refs.app = document.getElementById('app');
        refs.nav = document.getElementById('main-nav');
        refs.navLinks = document.getElementById('nav-links');
        refs.navToggle = document.getElementById('nav-toggle');
        refs.globeContainer = document.getElementById('globe-container');
        refs.globeCanvas = document.getElementById('globe-canvas');
        refs.digPrompt = document.getElementById('dig-prompt');
        refs.nameReveal = document.getElementById('name-reveal');
        refs.pickaxeCursor = null; // Using CSS cursor instead
        refs.footer = document.getElementById('site-footer');
        refs.pages = document.querySelectorAll('.page');
        refs.navAnchors = document.querySelectorAll('.nav-links a');
        refs.digSegments = document.querySelectorAll('.dig-segment');
        refs.soundToggle = document.getElementById('sound-toggle');
        refs.themeToggle = document.getElementById('theme-toggle');
    }

    // ─── Utility ───────────────────────────────────────────────────
    function latLngToVector3(lat, lng, radius) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lng + 180) * (Math.PI / 180);
        return new THREE.Vector3(
            -radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
        );
    }

    // ─── SPA Router (History API, real URLs) ──────────────────────
    const ROUTES = ['home', 'info', 'projects', 'web', 'research', 'media', 'contact'];

    const ROUTE_META = {
        home: {
            title: 'Masood Sultan - Geoscientist & AI Engineer · Berlin',
            description: 'Geoscientist and AI engineer building evidence-based job matching, audited data-extraction workflows, and computational geoscience systems in Berlin.'
        },
        info: {
            title: 'About - Masood Sultan',
            description: 'Background, education, and technical stack: BSc Geophysics at Bahria University, MSc Global Change Geography at Humboldt University of Berlin, founder of Maven Webcraft.'
        },
        projects: {
            title: 'Projects - Masood Sultan',
            description: 'Selected work: Arbeit.fit, OmniWatch, Brother in Need, KP-Trainer, TerraMind Core, AI Scraper Prime, and OpenHouse Bot Prime: live web apps, provenance-tracked OSINT, and evidence-driven AI systems.'
        },
        web: {
            title: 'Web Projects - Masood Sultan',
            description: 'Client websites by Maven Webcraft: Café Zwei Freunde, Barista Portfolio, Shareekat-ul-Hussain, and the Masood Sultan Blog.'
        },
        research: {
            title: 'Research - Masood Sultan',
            description: 'Peer-reviewed and thesis research: the KIEA framework for participatory water governance at Humboldt University of Berlin, and 3D geomodelling of the Teapot Dome (Journal of Applied Geophysics).'
        },
        media: {
            title: 'Media & Downloads - Masood Sultan',
            description: 'Download the academic CV, MSc thesis, BSc thesis, and the Journal of Applied Geophysics research paper by Masood Sultan.'
        },
        contact: {
            title: 'Contact - Masood Sultan',
            description: 'Contact Masood Sultan in Berlin about PhD positions, research engineering, and climate AI collaborations.'
        }
    };

    function routeUrl(page) {
        return page === 'home' ? '/' : '/' + page;
    }

    function routeFromPath(path) {
        const clean = (path || '/').replace(/\/+$/, '') || '/';
        if (clean === '/') return 'home';
        const name = clean.replace(/^\//, '');
        return ROUTES.includes(name) ? name : null;
    }

    function applyRouteMeta(page) {
        const meta = ROUTE_META[page] || ROUTE_META.home;
        const canonical = 'https://masoodsultan.com' + routeUrl(page);
        document.title = meta.title;
        const setAttr = (selector, attr, value) => {
            const el = document.querySelector(selector);
            if (el) el.setAttribute(attr, value);
        };
        setAttr('meta[name="description"]', 'content', meta.description);
        setAttr('link[rel="canonical"]', 'href', canonical);
        setAttr('meta[property="og:title"]', 'content', meta.title);
        setAttr('meta[property="og:description"]', 'content', meta.description);
        setAttr('meta[property="og:url"]', 'content', canonical);
        setAttr('meta[name="twitter:title"]', 'content', meta.title);
        setAttr('meta[name="twitter:description"]', 'content', meta.description);
    }

    const ROUTE_LD = {
        research: {
            "@context": "https://schema.org",
            "@type": "ScholarlyArticle",
            "name": "A Case Study of 3D Geomodelling of Frontier Formation Second Wall Creek Sand, Teapot Dome, Wyoming, USA",
            "author": [
                {"@type": "Person", "name": "H. A. Khan"},
                {"@type": "Person", "name": "Masood Sultan", "identifier": "https://orcid.org/0000-0003-3123-1461"},
                {"@type": "Person", "name": "M. J. Khan"},
                {"@type": "Person", "name": "M. D. Alvarez"},
                {"@type": "Person", "name": "S. D. Mehdi"},
                {"@type": "Person", "name": "M. A. Javed"}
            ],
            "datePublished": "2020-09",
            "isPartOf": {
                "@type": "Periodical",
                "name": "Journal of Applied Geophysics",
                "issn": "0926-9851"
            },
            "publisher": {"@type": "Organization", "name": "Elsevier"},
            "volumeNumber": "179",
            "pagination": "104114",
            "identifier": {"@type": "PropertyValue", "propertyID": "DOI", "value": "10.1016/j.jappgeo.2020.104114"},
            "url": "https://doi.org/10.1016/j.jappgeo.2020.104114"
        }
    };

    function applyRouteLd(page) {
        const el = document.getElementById('route-ld');
        if (!el) return;
        const ld = ROUTE_LD[page];
        el.textContent = ld ? JSON.stringify(ld) : '';
    }

    // History API is unavailable on file:// and some sandboxed contexts
    const historyOk = window.location.protocol !== 'file:' && (() => {
        try {
            window.history.replaceState(window.history.state, '', window.location.href);
            return true;
        } catch (err) {
            return false;
        }
    })();

    function routeFromHash() {
        const match = window.location.hash.match(/^#\/?(\w*)/);
        const name = match ? match[1] : '';
        return name && ROUTES.includes(name) ? name : 'home';
    }

    function goTo(page) {
        const target = routeUrl(page);
        if (historyOk) {
            if (target !== window.location.pathname + window.location.hash) {
                try {
                    window.history.pushState(null, '', target);
                } catch (err) {
                    window.location.hash = page === 'home' ? '#/' : '#/' + page;
                }
            }
        } else {
            window.location.hash = page === 'home' ? '#/' : '#/' + page;
        }
        navigateTo(page);
    }

    function initRouter() {
        // Old hash links (#/projects) redirect to the real path once
        const legacy = window.location.hash.match(/^#\/(\w+)/);
        if (historyOk && legacy) {
            const route = ROUTES.includes(legacy[1]) ? legacy[1] : 'home';
            try {
                window.history.replaceState(null, '', routeUrl(route));
            } catch (err) { /* keep the hash URL */ }
        }

        if (!historyOk) {
            window.addEventListener('hashchange', () => {
                navigateTo(routeFromHash());
            });
        }

        const initial = historyOk ? routeFromPath(window.location.pathname) : routeFromHash();
        if (initial) {
            navigateTo(initial);
        } else if (historyOk) {
            try {
                window.history.replaceState(null, '', '/');
            } catch (err) { /* ignore */ }
            navigateTo('home');
        } else {
            navigateTo('home');
        }

        window.addEventListener('popstate', () => {
            navigateTo(historyOk ? (routeFromPath(window.location.pathname) || 'home') : routeFromHash());
        });

        document.addEventListener('click', (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = e.target.closest('a[href]');
            if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#')) return;
            const url = new URL(href, window.location.href);
            if (url.origin !== window.location.origin) return;
            const next = routeFromPath(url.pathname);
            if (!next) return;
            e.preventDefault();
            goTo(next);
        });
    }

    function navigateTo(page) {
        if (page === currentPage && document.querySelector('.page.active')) return;

        refs.pages.forEach(p => p.classList.remove('active'));

        const target = document.getElementById('page-' + page);
        if (!target) {
            document.getElementById('page-home').classList.add('active');
            currentPage = 'home';
        } else {
            target.classList.add('active');
            currentPage = page;
        }

        document.body.setAttribute('data-page', currentPage);
        applyRouteMeta(currentPage);
        applyRouteLd(currentPage);

        refs.navAnchors.forEach(a => {
            a.classList.toggle('active', a.dataset.page === currentPage);
        });

        window.scrollTo(0, 0);

        // Screen reader announcement
        const pageNames = { home: 'Home', info: 'About me', projects: 'Projects', web: 'Web Projects', research: 'Academic Research', media: 'Media and Downloads', contact: 'Contact' };
        const announceEl = document.getElementById('a11y-announce');
        if (announceEl) announceEl.textContent = 'Navigated to ' + (pageNames[currentPage] || currentPage) + ' page';

        if (refs.navLinks.classList.contains('open')) {
            refs.navLinks.classList.remove('open');
            refs.navToggle.classList.remove('open');
        }

        if (currentPage === 'home' && globeReady) {
            startGlobeAnimation();
        } else if (currentPage !== 'home') {
            stopGlobeAnimation();
        }

        playClickSound();
    }

    // ─── Mobile Menu ───────────────────────────────────────────────
    function initMobileMenu() {
        refs.navToggle.addEventListener('click', () => {
            refs.navLinks.classList.toggle('open');
            refs.navToggle.classList.toggle('open');
        });
    }

    // ─── Theme Toggle ──────────────────────────────────────────────
    function initTheme() {
        const saved = localStorage.getItem('theme');
        if (saved === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            updateThemeIcons('light');
            // Globe colours set after initGlobe runs
        }

        refs.themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            if (next === 'light') {
                document.documentElement.setAttribute('data-theme', 'light');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
            localStorage.setItem('theme', next);
            updateThemeIcons(next);
            updateGlobeTheme(next);
            playClickSound();
        });
    }

    function updateThemeIcons(theme) {
        const moon = document.getElementById('theme-moon');
        const sun = document.getElementById('theme-sun');
        if (theme === 'light') {
            moon.style.display = 'none';
            sun.style.display = 'block';
        } else {
            moon.style.display = 'block';
            sun.style.display = 'none';
        }
    }

    function updateGlobeTheme(theme) {
        if (!renderer) return;
        const isLight = theme === 'light';
        if (isLight) {
            renderer.setClearColor(0x000000, 0); // Transparent to show CSS gradient
            if (globeMesh) {
                globeMesh.material.color.setHex(0xfffaeb);
                globeMesh.material.emissive.setHex(0xfdf4dc);
            }
            if (gridGroup) gridGroup.children.forEach(l => { l.material.color.setHex(0xe6cba1); });
            if (countryLinesMesh) countryLinesMesh.material.color.setHex(0x4d7c33);
            if (atmosphereMesh && atmosphereMesh.material.uniforms) {
                atmosphereMesh.material.blending = THREE.NormalBlending;
                atmosphereMesh.material.uniforms.color1.value.setHex(0xd4bea8); // Darker warm contrast
                atmosphereMesh.material.uniforms.color2.value.setHex(0xc8b096);
                atmosphereMesh.material.uniforms.alphaMult.value = 0.4;
            }
        } else {
            renderer.setClearColor(0x0a0f0b, 1);
            if (globeMesh) {
                globeMesh.material.color.setHex(0x1b241c);
                globeMesh.material.emissive.setHex(0x0a0f0b);
            }
            if (gridGroup) gridGroup.children.forEach(l => { l.material.color.setHex(0x263020); });
            if (countryLinesMesh) countryLinesMesh.material.color.setHex(0xc6e59a);
            if (atmosphereMesh && atmosphereMesh.material.uniforms) {
                atmosphereMesh.material.blending = THREE.AdditiveBlending;
                atmosphereMesh.material.uniforms.color1.value.setHex(0xc6e59a); // Muted teal
                atmosphereMesh.material.uniforms.color2.value.setHex(0xd9c48a); // Slate blue
                atmosphereMesh.material.uniforms.alphaMult.value = 0.5;
            }
        }
    }

    // ─── Sound Toggle ──────────────────────────────────────────────
    function initSound() {
        const saved = localStorage.getItem('sound');
        if (saved === 'off') {
            soundEnabled = false;
            updateSoundIcons();
        }

        refs.soundToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            localStorage.setItem('sound', soundEnabled ? 'on' : 'off');
            updateSoundIcons();
            if (soundEnabled) playClickSound();
        });
    }

    function updateSoundIcons() {
        const on = document.getElementById('sound-on-icon');
        const off = document.getElementById('sound-off-icon');
        on.style.display = soundEnabled ? 'block' : 'none';
        off.style.display = soundEnabled ? 'none' : 'block';
    }

    // ─── Globe Engine ──────────────────────────────────────────────
    function initGlobe() {
        if (typeof THREE === 'undefined') {
            console.warn('Three.js not available.');
            showNameDirectly();
            return;
        }

        // NO sessionStorage check - always show fresh globe

        scene = new THREE.Scene();

        camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = CAMERA_DISTANCE;

        renderer = new THREE.WebGLRenderer({
            canvas: refs.globeCanvas,
            antialias: true,
            alpha: false
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);

        const ambient = new THREE.AmbientLight(0x1f281c, 0.6);
        scene.add(ambient);
        const point = new THREE.PointLight(0xc6e59a, 0.8, 50);
        point.position.set(5, 3, 5);
        scene.add(point);
        const point2 = new THREE.PointLight(0xe09a6b, 0.3, 50);
        point2.position.set(-5, -2, 3);
        scene.add(point2);

        globeGroup = new THREE.Group();
        scene.add(globeGroup);

        const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, GLOBE_SEGMENTS, GLOBE_SEGMENTS);
        const sphereMat = new THREE.MeshPhongMaterial({
            color: 0x1b241c,
            emissive: 0x0a0f0b,
            shininess: 5,
            transparent: true,
            opacity: 1.0
        });
        globeMesh = new THREE.Mesh(sphereGeo, sphereMat);
        globeGroup.add(globeMesh);

        createGridLines();
        createAtmosphere();
        createStars();

        cracksGroup = new THREE.Group();
        globeGroup.add(cracksGroup);

        loadCountryData();


        window.addEventListener('resize', handleResize);
        document.addEventListener('mousemove', handleMouseMove);

        globeReady = true;
        startGlobeAnimation();
    }

    function createStars() {
        const count = 2000;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 80;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: 0.7 });
        scene.add(new THREE.Points(geo, mat));
    }

    function createAtmosphere() {
        const geo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.15, 64, 64);
        const mat = new THREE.ShaderMaterial({
            uniforms: {
                color1: { value: new THREE.Color(0xc6e59a) },
                color2: { value: new THREE.Color(0xd9c48a) },
                alphaMult: { value: 0.5 }
            },
            vertexShader: `
                varying vec3 vNormal;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 color1;
                uniform vec3 color2;
                uniform float alphaMult;
                varying vec3 vNormal;
                void main() {
                    float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
                    vec3 color = mix(color1, color2, 0.25);
                    gl_FragColor = vec4(color, intensity * alphaMult);
                }
            `,
            blending: THREE.AdditiveBlending,
            side: THREE.BackSide,
            transparent: true
        });
        atmosphereMesh = new THREE.Mesh(geo, mat);
        globeGroup.add(atmosphereMesh);
    }

    function createGridLines() {
        gridGroup = new THREE.Group();
        const gridMat = new THREE.LineBasicMaterial({ color: 0x263020, transparent: true, opacity: 0.25 });

        for (let lat = -60; lat <= 60; lat += 30) {
            const pts = [];
            for (let lng = -180; lng <= 180; lng += 3) {
                pts.push(latLngToVector3(lat, lng, GLOBE_RADIUS * 1.001));
            }
            gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
        }

        for (let lng = -180; lng < 180; lng += 30) {
            const pts = [];
            for (let lat = -90; lat <= 90; lat += 3) {
                pts.push(latLngToVector3(lat, lng, GLOBE_RADIUS * 1.001));
            }
            gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
        }

        globeGroup.add(gridGroup);
    }

    function loadCountryData() {
        // Guard: only load once
        if (countriesLoaded) return;
        countriesLoaded = true;

        fetch(WORLD_ATLAS_URL)
            .then(r => r.json())
            .then(worldData => {
                if (typeof topojson === 'undefined') return;
                const mesh = topojson.mesh(worldData, worldData.objects.countries);
                const points = [];

                mesh.coordinates.forEach(line => {
                    for (let i = 0; i < line.length - 1; i++) {
                        const [lng1, lat1] = line[i];
                        const [lng2, lat2] = line[i + 1];
                        points.push(latLngToVector3(lat1, lng1, GLOBE_RADIUS * 1.002));
                        points.push(latLngToVector3(lat2, lng2, GLOBE_RADIUS * 1.002));
                    }
                });

                const geo = new THREE.BufferGeometry().setFromPoints(points);
                const mat = new THREE.LineBasicMaterial({ color: 0xc6e59a, transparent: true, opacity: 0.5 });
                countryLinesMesh = new THREE.LineSegments(geo, mat);
                globeGroup.add(countryLinesMesh);
            })
            .catch(err => console.warn('Failed to load world atlas:', err));
    }


    function handleResize() {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function handleMouseMove(e) {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    }

    // ─── Globe Animation Loop ──────────────────────────────────────
    function startGlobeAnimation() {
        if (animationId) return;
        animateGlobe();
    }

    function stopGlobeAnimation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    function animateGlobe() {
        animationId = requestAnimationFrame(animateGlobe);
        if (!globeGroup) return;

        globeGroup.rotation.y += AUTO_ROTATE_SPEED;

        globeGroup.rotation.x += (mouseY * 0.15 - globeGroup.rotation.x) * 0.02;
        const targetRotY = globeGroup.rotation.y + mouseX * 0.1;
        globeGroup.rotation.y += (targetRotY - globeGroup.rotation.y) * 0.01;

        // No per-frame opacity manipulation - keep globe solid until final reveal

        updateParticles();


        renderer.render(scene, camera);
    }

    // ─── Particles ─────────────────────────────────────────────────
    function createDigParticles(origin, count, isReveal) {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const velocities = [];

        const earthColors = [[0.6,0.4,0.2],[0.5,0.35,0.15],[0.7,0.55,0.3],[0.4,0.3,0.15]];
        const revealColors = [[0.0,0.94,1.0],[0.49,0.23,0.93],[1.0,0.2,0.4],[0.0,0.8,0.9]];
        const palette = isReveal ? revealColors : earthColors;

        for (let i = 0; i < count; i++) {
            positions[i*3] = origin.x;
            positions[i*3+1] = origin.y;
            positions[i*3+2] = origin.z;
            const dir = origin.clone().normalize();
            const spread = isReveal ? 0.06 : 0.04;
            const speed = isReveal ? 0.04 : 0.025;
            velocities.push(dir.clone().multiplyScalar(speed + Math.random() * speed).add(
                new THREE.Vector3((Math.random()-0.5)*spread, Math.random()*spread*0.5, (Math.random()-0.5)*spread)
            ));
            const c = palette[Math.floor(Math.random() * palette.length)];
            colors[i*3] = c[0]; colors[i*3+1] = c[1]; colors[i*3+2] = c[2];
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const mat = new THREE.PointsMaterial({ size: isReveal ? 0.04 : 0.025, vertexColors: true, transparent: true, opacity: 1.0 });
        const pts = new THREE.Points(geo, mat);
        scene.add(pts);
        activeParticles.push({ mesh: pts, velocities, born: Date.now(), life: isReveal ? 3000 : 2000 });
    }

    function updateParticles() {
        const now = Date.now();
        for (let i = activeParticles.length - 1; i >= 0; i--) {
            const p = activeParticles[i];
            const age = (now - p.born) / p.life;
            if (age > 1) {
                scene.remove(p.mesh);
                p.mesh.geometry.dispose();
                p.mesh.material.dispose();
                activeParticles.splice(i, 1);
                continue;
            }
            const pos = p.mesh.geometry.attributes.position.array;
            for (let j = 0; j < pos.length / 3; j++) {
                pos[j*3] += p.velocities[j].x;
                pos[j*3+1] += p.velocities[j].y - 0.0004 * age;
                pos[j*3+2] += p.velocities[j].z;
                p.velocities[j].multiplyScalar(0.98);
            }
            p.mesh.geometry.attributes.position.needsUpdate = true;
            p.mesh.material.opacity = Math.max(0, 1 - age);
        }
    }

    // ─── Excavation Controller ─────────────────────────────────────
    function initExcavation() {
        refs.globeCanvas.addEventListener('click', onGlobeClick);
        refs.globeCanvas.addEventListener('touchend', onGlobeTouch);
        refs.globeCanvas.addEventListener('keydown', onGlobeKeydown);
    }

    function onGlobeTouch(e) {
        e.preventDefault();
        if (excavated || digStage >= MAX_DIGS) return;
        const touch = e.changedTouches[0];
        performDig(touch.clientX, touch.clientY);
    }

    function onGlobeClick(e) {
        if (excavated || digStage >= MAX_DIGS) return;
        performDig(e.clientX, e.clientY);
    }

    function onGlobeKeydown(e) {
        if (excavated || digStage >= MAX_DIGS) return;
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        performDig(window.innerWidth / 2, window.innerHeight / 2);
    }

    function performDig(clientX, clientY) {
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        mouse.x = (clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);

        const intersects = raycaster.intersectObject(globeMesh);
        if (intersects.length === 0) return;

        const hitPoint = intersects[0].point;
        digStage++;

        // Sound effects
        playPickaxeSound();
        playSeismicPulse(digStage);

        // Animate pickaxe hit feedback
        refs.globeContainer.classList.remove('digging');
        void refs.globeContainer.offsetWidth;
        refs.globeContainer.classList.add('digging');

        // Screen shake (CSS + camera)
        document.body.classList.remove('screen-shake');
        void document.body.offsetWidth;
        document.body.classList.add('screen-shake');
        setTimeout(() => document.body.classList.remove('screen-shake'), 400);

        updateDigProgress();
        addCracks(hitPoint);
        createDigParticles(hitPoint, 15 + digStage * 8, false);
        shakeCamera(0.03 + digStage * 0.015, 300 + digStage * 80);

        if (digStage === 4) refs.nameReveal.classList.add('revealing');

        if (digStage >= MAX_DIGS) {
            setTimeout(() => completeExcavation(hitPoint), 400);
        }
    }

    function updateDigProgress() {
        refs.digSegments.forEach((seg, i) => {
            if (i < digStage) seg.classList.add('filled');
        });
    }

    function addCracks(hitPoint) {
        const crackCount = 2 + digStage;
        for (let c = 0; c < crackCount; c++) {
            const pts = [];
            let current = hitPoint.clone();
            const segments = 5 + Math.floor(Math.random() * 6);
            for (let i = 0; i < segments; i++) {
                const next = current.clone().add(new THREE.Vector3(
                    (Math.random()-0.5)*0.08, (Math.random()-0.5)*0.08, (Math.random()-0.5)*0.08
                ));
                next.normalize().multiplyScalar(GLOBE_RADIUS * 1.003);
                pts.push(current, next);
                current = next;
            }
            const geo = new THREE.BufferGeometry().setFromPoints(pts);
            const mat = new THREE.LineBasicMaterial({ color: digStage >= 3 ? 0xe09a6b : 0xd9a27a, transparent: true, opacity: 0.7 });
            cracksGroup.add(new THREE.LineSegments(geo, mat));
        }
    }

    // No intermediate dissolve - globe stays solid and only fades on final reveal

    function completeExcavation(hitPoint) {
        excavated = true;

        // Reveal sound
        playRevealSound();

        // Massive particle burst
        for (let i = 0; i < 5; i++) {
            const offset = new THREE.Vector3(
                (Math.random()-0.5)*0.5, (Math.random()-0.5)*0.5, (Math.random()-0.5)*0.3 + 0.5
            );
            createDigParticles(offset, 40, true);
        }

        // Final dissolve
        const duration = 1200;
        const startTime = Date.now();
        function finalDissolve() {
            const t = Math.min(1, (Date.now() - startTime) / duration);
            const ease = 1 - Math.pow(1 - t, 3);
            if (globeMesh) globeMesh.material.opacity = Math.max(0, globeMesh.material.opacity - 0.03);
            if (countryLinesMesh) countryLinesMesh.material.opacity = Math.max(0, countryLinesMesh.material.opacity - 0.02);
            if (gridGroup) gridGroup.children.forEach(l => { l.material.opacity = Math.max(0, l.material.opacity - 0.02); });
            cracksGroup.children.forEach(c => { c.material.opacity = Math.max(0, c.material.opacity - 0.03); });

            if (t < 1) requestAnimationFrame(finalDissolve);
        }
        finalDissolve();

        refs.nameReveal.classList.remove('revealing');
        refs.nameReveal.classList.add('revealed');
        refs.digPrompt.classList.add('hidden');
        refs.globeContainer.classList.remove('pickaxe-active');

        refs.globeCanvas.removeEventListener('click', onGlobeClick);
        refs.globeCanvas.removeEventListener('touchend', onGlobeTouch);
        refs.globeCanvas.removeEventListener('keydown', onGlobeKeydown);
    }

    function showNameDirectly() {
        digStage = MAX_DIGS;
        excavated = true;
        if (refs.nameReveal) refs.nameReveal.classList.add('revealed');
        if (refs.digPrompt) refs.digPrompt.classList.add('hidden');
        if (refs.digSegments) refs.digSegments.forEach(s => s.classList.add('filled'));
        if (globeMesh) globeMesh.material.opacity = 0.15;
        if (countryLinesMesh) countryLinesMesh.material.opacity = 0.1;
        if (gridGroup) gridGroup.children.forEach(l => { l.material.opacity = 0.05; });
    }

    function shakeCamera(intensity, duration) {
        if (!camera) return;
        const origX = camera.position.x;
        const origY = camera.position.y;
        const origZ = camera.position.z;
        const startTime = Date.now();
        function shake() {
            const elapsed = Date.now() - startTime;
            if (elapsed < duration) {
                const decay = 1 - elapsed / duration;
                camera.position.x = origX + (Math.random() - 0.5) * intensity * decay;
                camera.position.y = origY + (Math.random() - 0.5) * intensity * decay;
                requestAnimationFrame(shake);
            } else {
                camera.position.x = origX;
                camera.position.y = origY;
                camera.position.z = origZ;
            }
        }
        shake();
    }

    // ─── Pickaxe Cursor ────────────────────────────────────────────
    function initPickaxeCursor() {
        if (!refs.globeContainer) return;
        // Add pickaxe cursor class (CSS handles the actual cursor image)
        if (!excavated) {
            refs.globeContainer.classList.add('pickaxe-active');
        }
    }

    // ─── Initialization ────────────────────────────────────────────
    function init() {
        cacheDom();
        initRouter();
        initMobileMenu();
        initTheme();
        initSound();
        initGlobe();
        // Apply saved theme to globe (initTheme runs before initGlobe)
        if (localStorage.getItem('theme') === 'light') updateGlobeTheme('light');
        initPickaxeCursor();
        initExcavation();

        const seismicCanvas = document.getElementById('seismic-canvas');
        if (seismicCanvas) new SeismicTrail(seismicCanvas);

        // Email obfuscation - assemble address client-side
        const emailEl = document.getElementById('email-display');
        if (emailEl) emailEl.textContent = 'info' + '@' + 'masoodsultan.com';
        initContactActions();

        // Accessibility toolbar
        initAccessibility();
    }

    function initContactActions() {
        // mailto: links are assembled here instead of living in the HTML so
        // Cloudflare email obfuscation cannot rewrite them into
        // /cdn-cgi/l/email-protection links, which 404 when crawled.
        const address = 'info' + '@' + 'masoodsultan.com';
        document.querySelectorAll('a[data-email-link]').forEach((link) => {
            const subject = link.dataset.emailSubject;
            link.href = subject
                ? 'mailto:' + address + '?subject=' + encodeURIComponent(subject)
                : 'mailto:' + address;
        });

        const copyBtn = document.getElementById('copy-email');
        if (!copyBtn) return;

        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email || address;
            const originalText = copyBtn.textContent;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const temp = document.createElement('textarea');
                    temp.value = email;
                    temp.setAttribute('readonly', '');
                    temp.style.position = 'absolute';
                    temp.style.left = '-9999px';
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand('copy');
                    document.body.removeChild(temp);
                }

                copyBtn.textContent = 'Copied';
                const announceEl = document.getElementById('a11y-announce');
                if (announceEl) announceEl.textContent = 'Email address copied to clipboard';
                setTimeout(() => { copyBtn.textContent = originalText || 'Copy email'; }, 1600);
            } catch (err) {
                copyBtn.textContent = 'Copy failed';
                setTimeout(() => { copyBtn.textContent = originalText || 'Copy email'; }, 1600);
            }
        });
    }

    // ─── Accessibility Toolbar ─────────────────────────────────────
    function initAccessibility() {
        const toggle = document.getElementById('a11y-toggle');
        const panel = document.getElementById('a11y-panel');
        const chkContrast = document.getElementById('a11y-contrast');
        const chkLarge = document.getElementById('a11y-large');
        const chkMotion = document.getElementById('a11y-motion');

        if (!toggle || !panel) return;

        // Restore saved preferences
        const root = document.documentElement;
        if (localStorage.getItem('a11y-contrast') === 'high') {
            root.setAttribute('data-a11y-contrast', 'high');
            if (chkContrast) chkContrast.checked = true;
        }
        if (localStorage.getItem('a11y-text') === 'large') {
            root.setAttribute('data-a11y-text', 'large');
            if (chkLarge) chkLarge.checked = true;
        }
        if (localStorage.getItem('a11y-motion') === 'reduce') {
            root.setAttribute('data-a11y-motion', 'reduce');
            if (chkMotion) chkMotion.checked = true;
        }

        // Toggle panel open/close
        toggle.addEventListener('click', () => {
            const isHidden = panel.hasAttribute('hidden');
            if (isHidden) {
                panel.removeAttribute('hidden');
                panel.querySelector('input')?.focus();
            } else {
                panel.setAttribute('hidden', '');
            }
        });

        // Close panel on Escape
        panel.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                panel.setAttribute('hidden', '');
                toggle.focus();
            }
        });

        // Close panel when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#a11y-toolbar')) {
                panel.setAttribute('hidden', '');
            }
        });

        // High Contrast toggle
        if (chkContrast) {
            chkContrast.addEventListener('change', () => {
                if (chkContrast.checked) {
                    root.setAttribute('data-a11y-contrast', 'high');
                    localStorage.setItem('a11y-contrast', 'high');
                } else {
                    root.removeAttribute('data-a11y-contrast');
                    localStorage.removeItem('a11y-contrast');
                }
            });
        }

        // Large Text toggle
        if (chkLarge) {
            chkLarge.addEventListener('change', () => {
                if (chkLarge.checked) {
                    root.setAttribute('data-a11y-text', 'large');
                    localStorage.setItem('a11y-text', 'large');
                } else {
                    root.removeAttribute('data-a11y-text');
                    localStorage.removeItem('a11y-text');
                }
            });
        }

        // Reduce Motion toggle
        if (chkMotion) {
            chkMotion.addEventListener('change', () => {
                if (chkMotion.checked) {
                    root.setAttribute('data-a11y-motion', 'reduce');
                    localStorage.setItem('a11y-motion', 'reduce');
                } else {
                    root.removeAttribute('data-a11y-motion');
                    localStorage.removeItem('a11y-motion');
                }
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
