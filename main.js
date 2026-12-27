/* =========================================================
   AROKIYA GYM — Interactive Logic & Three.js Hero Starbursts
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------
     1. Page Loader (3D Cube + Progress Bar)
     --------------------------------------------------------- */
  const loader = document.getElementById('pageLoader');
  const loaderFill = document.getElementById('loaderFill');
  let progress = 0;

  const progressTimer = setInterval(() => {
    progress += Math.random() * 28 + 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressTimer);
      if (loaderFill) loaderFill.style.width = '100%';
      setTimeout(() => {
        if (loader) loader.classList.add('loaded');
      }, 220);
    } else if (loaderFill) {
      loaderFill.style.width = progress + '%';
    }
  }, 110);

  /* ---------------------------------------------------------
     2. Navbar Scroll State & Active Link Highlight
     --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('visible', y > 420);

      let current = 'about';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (y >= top) current = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     3. Mobile Navigation Overlay
     --------------------------------------------------------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  const toggleMobileNav = (open) => {
    if (!mobileNav) return;
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', () => toggleMobileNav(true));
  if (mobileClose) mobileClose.addEventListener('click', () => toggleMobileNav(false));
  document.querySelectorAll('.mobile-nav-links a').forEach((a) => {
    a.addEventListener('click', () => toggleMobileNav(false));
  });

  /* ---------------------------------------------------------
     4. Duplicate Seamless Marquee Tracks & Init Reels Showcase
     --------------------------------------------------------- */
  ['filmstripTrack', 'partnersTrack'].forEach((id) => {
    const track = document.getElementById(id);
    if (!track) return;
    track.innerHTML += track.innerHTML;
  });

  initInstagramReels();

  /* ---------------------------------------------------------
     5. Mobile Tap-to-Reveal for Programs Strip
     --------------------------------------------------------- */
  const sdCards = document.querySelectorAll('.sd-card');
  sdCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const isActive = card.classList.contains('active');
      sdCards.forEach((c) => c.classList.remove('active'));
      if (!isActive) card.classList.add('active');
    });
  });

  /* ---------------------------------------------------------
     6. Scroll Reveal & Animated Stat Counters
     --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll('.sr, .sr-right, .ttl-wrap').forEach((el) => {
    revealObserver.observe(el);
  });

  // Animated Counters + Red Progress Bars
  const statsMatrix = document.getElementById('statsMatrix');
  if (statsMatrix) {
    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          statsMatrix.querySelectorAll('.counter').forEach((el) => {
            const target = Number(el.dataset.target || 0);
            const duration = 1400;
            const start = performance.now();
            const tick = (now) => {
              const t = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - t, 3);
              el.textContent = Math.round(eased * target).toLocaleString();
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
          statsMatrix.querySelectorAll('.stat-bar span').forEach((bar) => {
            bar.style.width = bar.dataset.width || '80%';
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.28 }
    );
    statObserver.observe(statsMatrix);
  }

  /* ---------------------------------------------------------
     7. Dual-Layer Three.js Glossy 3D Red Starbursts (Hero)
     --------------------------------------------------------- */
  initHeroStarbursts();

  /* ---------------------------------------------------------
     8. Interactive 3D Cylindrical Coach Carousel
     --------------------------------------------------------- */
  const ring = document.getElementById('carouselRing');
  const stage = document.getElementById('carouselStage');
  if (ring && stage) {
    const cards = Array.from(ring.querySelectorAll('.coach-card'));
    const count = cards.length;
    const step = 360 / count;
    let radius = window.innerWidth < 640 ? 250 : 340;
    let angle = 0;
    let velocity = 0.14;
    let isDragging = false;
    let lastX = 0;

    const layoutCards = () => {
      radius = window.innerWidth < 640 ? 240 : 335;
      cards.forEach((card, i) => {
        const theta = i * step;
        card.style.transform = `rotateY(${theta}deg) translateZ(${radius}px)`;
      });
    };
    layoutCards();
    window.addEventListener('resize', layoutCards);

    const animateRing = () => {
      if (!isDragging) {
        angle += velocity;
        velocity += (0.14 - velocity) * 0.04;
      }
      ring.style.transform = `rotateX(-6deg) rotateY(${angle}deg)`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const startDrag = (x) => {
      isDragging = true;
      lastX = x;
    };
    const moveDrag = (x) => {
      if (!isDragging) return;
      const dx = x - lastX;
      lastX = x;
      angle += dx * 0.35;
      velocity = dx * 0.12;
    };
    const endDrag = () => {
      isDragging = false;
    };

    stage.addEventListener('mousedown', (e) => startDrag(e.clientX));
    window.addEventListener('mousemove', (e) => moveDrag(e.clientX));
    window.addEventListener('mouseup', endDrag);

    stage.addEventListener('touchstart', (e) => startDrag(e.touches[0].clientX), { passive: true });
    window.addEventListener('touchmove', (e) => moveDrag(e.touches[0].clientX), { passive: true });
    window.addEventListener('touchend', endDrag);

    stage.addEventListener(
      'wheel',
      (e) => {
        velocity += Math.sign(e.deltaY) * 0.35;
        velocity = Math.max(-3.5, Math.min(3.5, velocity));
      },
      { passive: true }
    );
  }

  /* ---------------------------------------------------------
     9. Auto-Sliding Image Carousels Inside Results Cards
     --------------------------------------------------------- */
  document.querySelectorAll('[data-slider]').forEach((slider, idx) => {
    const imgs = Array.from(slider.querySelectorAll('img'));
    const dots = Array.from(slider.querySelectorAll('.slider-dots button'));
    let active = 0;

    const showSlide = (i) => {
      active = (i + imgs.length) % imgs.length;
      imgs.forEach((img, j) => img.classList.toggle('active', j === active));
      dots.forEach((dot, j) => dot.classList.toggle('active', j === active));
    };

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => showSlide(i));
    });

    setInterval(() => showSlide(active + 1), 3800 + idx * 450);
  });

  /* ---------------------------------------------------------
     10. Featured News Carousel
     --------------------------------------------------------- */
  const newsCards = Array.from(document.querySelectorAll('.news-card'));
  const newsDots = Array.from(document.querySelectorAll('#newsDots button'));
  const newsPrev = document.getElementById('newsPrev');
  const newsNext = document.getElementById('newsNext');
  let newsIdx = 0;

  const showNews = (i) => {
    newsIdx = (i + newsCards.length) % newsCards.length;
    newsCards.forEach((card, j) => card.classList.toggle('active', j === newsIdx));
    newsDots.forEach((dot, j) => dot.classList.toggle('active', j === newsIdx));
  };

  if (newsPrev) newsPrev.addEventListener('click', () => showNews(newsIdx - 1));
  if (newsNext) newsNext.addEventListener('click', () => showNews(newsIdx + 1));
  newsDots.forEach((dot, i) => dot.addEventListener('click', () => showNews(i)));

  /* ---------------------------------------------------------
     11. Free Trial / Join Modal
     --------------------------------------------------------- */
  const modal = document.getElementById('trialModal');
  const modalClose = document.getElementById('modalClose');
  const trialForm = document.getElementById('trialForm');
  const modalSuccess = document.getElementById('modalSuccess');

  const openModal = () => {
    if (!modal) return;
    toggleMobileNav(false);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      toggleMobileNav(false);
    }
  });

  if (trialForm) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      trialForm.hidden = true;
      if (modalSuccess) modalSuccess.hidden = false;
    });
  }
});

/* =========================================================
   Three.js Dual-Layer 3D Red Glass Starburst Renderer
   ========================================================= */
function initHeroStarbursts() {
  if (typeof THREE === 'undefined') return;

  const backCanvas = document.getElementById('hero-canvas-back');
  const frontCanvas = document.getElementById('hero-canvas-front');
  if (!backCanvas || !frontCanvas) return;

  const createScene = (canvas, role, speed) => {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 7.5;

    // Dramatic red studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const redRim = new THREE.PointLight(0xeb2027, 4.5, 18);
    redRim.position.set(-4, -3, 4);
    scene.add(redRim);

    const whiteRim = new THREE.PointLight(0xffb5b8, 2.2, 16);
    whiteRim.position.set(4, 2, -2);
    scene.add(whiteRim);

    // Glossy 3D red asterisk / starburst group
    const group = new THREE.Group();
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xeb2027,
      emissive: 0x520407,
      emissiveIntensity: 0.45,
      metalness: 0.18,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
    });

    const armGeo = new THREE.CylinderGeometry(0.14, 0.14, 2.45, 24);
    const capGeo = new THREE.SphereGeometry(0.14, 20, 20);

    const addArm = (rx, ry, rz) => {
      const armGroup = new THREE.Group();
      const cyl = new THREE.Mesh(armGeo, mat);
      const top = new THREE.Mesh(capGeo, mat);
      const bot = new THREE.Mesh(capGeo, mat);
      top.position.y = 1.225;
      bot.position.y = -1.225;
      armGroup.add(cyl, top, bot);
      armGroup.rotation.set(rx, ry, rz);
      group.add(armGroup);
    };

    addArm(0, 0, 0);
    addArm(0, 0, Math.PI / 3);
    addArm(0, 0, -Math.PI / 3);
    addArm(Math.PI / 2, 0, 0);
    addArm(Math.PI / 4, Math.PI / 4, 0);
    addArm(-Math.PI / 4, Math.PI / 4, 0);

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), mat);
    group.add(core);
    scene.add(group);

    let basePos = { x: 0, y: 0, z: 0 };

    const updateResponsivePlacement = (w, h) => {
      const aspect = w / h;
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const visibleHalfH = Math.tan(fovRad / 2) * camera.position.z;
      const visibleHalfW = visibleHalfH * aspect;

      if (w <= 640 || aspect < 0.85) {
        // Portrait phone: frame title cleanly above (back) and below (front), fully inside viewport
        const mobileScale = Math.max(0.5, Math.min(0.76, visibleHalfW * 0.36));
        if (role === 'back') {
          basePos = { x: -visibleHalfW * 0.24, y: visibleHalfH * 0.28, z: -0.4 };
          group.scale.setScalar(mobileScale * 1.02);
        } else {
          basePos = { x: visibleHalfW * 0.26, y: -visibleHalfH * 0.32, z: 0.6 };
          group.scale.setScalar(mobileScale * 0.82);
        }
      } else if (w <= 1024 || aspect < 1.2) {
        // Tablet: tighter diagonal framing
        if (role === 'back') {
          basePos = { x: -visibleHalfW * 0.48, y: 0.8, z: -0.4 };
          group.scale.setScalar(1.05);
        } else {
          basePos = { x: visibleHalfW * 0.48, y: -0.7, z: 0.6 };
          group.scale.setScalar(0.82);
        }
      } else {
        // Desktop: signature wide editorial spread
        if (role === 'back') {
          basePos = { x: -2.6, y: 0.65, z: -0.4 };
          group.scale.setScalar(1.25);
        } else {
          basePos = { x: 2.55, y: -0.55, z: 0.6 };
          group.scale.setScalar(0.92);
        }
      }

      group.position.set(basePos.x, basePos.y, basePos.z);
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      updateResponsivePlacement(w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      group.rotation.y = t * speed.y + mouseX * 0.4;
      group.rotation.x = t * speed.x + mouseY * 0.3;
      group.position.x = basePos.x;
      group.position.y = basePos.y + Math.sin(t * 1.1) * 0.14;
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    tick();
    canvas.classList.add('ready');
  };

  // Back starburst (behind giant AROKIYA text)
  createScene(backCanvas, 'back', { x: 0.18, y: 0.28 });
  // Front starburst (in front of giant AROKIYA text)
  createScene(frontCanvas, 'front', { x: -0.22, y: 0.36 });
}

/* =========================================================
   Instagram Reels Showcase (@arokiyaabdul) with GSAP Scroll
   ========================================================= */
function extractInstagramReelEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  if (!match) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

function initInstagramReels() {
  const track = document.getElementById('reelsTrack');
  const viewport = document.getElementById('reelsViewport');
  const prevBtn = document.getElementById('reelsPrev');
  const nextBtn = document.getElementById('reelsNext');
  const modal = document.getElementById('reelModal');
  const modalClose = document.getElementById('reelModalClose');
  const embedWrap = document.getElementById('reelEmbedWrap');
  const modalExternal = document.getElementById('reelModalExternal');

  const config = window.AROKIYA_REELS_CONFIG;
  if (!track || !viewport || !config || !Array.isArray(config.items)) return;

  const username = config.username || 'arokiyaabdul';
  const fallbackUrl = config.reelsTabUrl || 'https://www.instagram.com/arokiyaabdul/reels/';

  const igIconSvg =
    '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<rect x="3" y="3" width="18" height="18" rx="5"></rect>' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>' +
    '</svg>';

  const reelIconSvg =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<rect x="3" y="3" width="18" height="18" rx="5"></rect>' +
    '<path d="M3 8.5h18M8.5 3l2 5.5M14.5 3l2 5.5"></path>' +
    '<polygon points="10,11.5 15.5,14.5 10,17.5" fill="currentColor" stroke="none"></polygon>' +
    '</svg>';

  const closeReelModal = () => {
    if (!modal || !embedWrap) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    embedWrap.innerHTML = '';
    document.body.style.overflow = '';
  };

  const openReelEmbed = (reelUrl) => {
    const embedUrl = extractInstagramReelEmbedUrl(reelUrl);
    if (!embedUrl || !modal || !embedWrap) {
      window.open(reelUrl || fallbackUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    embedWrap.innerHTML = `<iframe src="${embedUrl}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" title="Instagram Reel"></iframe>`;
    if (modalExternal) modalExternal.href = reelUrl;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  if (modalClose) modalClose.addEventListener('click', closeReelModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeReelModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeReelModal();
  });

  const igLargeSvg =
    '<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">' +
    '<rect x="3" y="3" width="18" height="18" rx="5"></rect>' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"></circle>' +
    '</svg>';

  const renderCardSet = () => {
    config.items.forEach((item) => {
      const hasRealReel = Boolean(item.reelUrl && extractInstagramReelEmbedUrl(item.reelUrl));
      const el = document.createElement('a');
      el.className = 'reel-card';
      el.href = item.reelUrl || fallbackUrl;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      el.setAttribute('aria-label', `${item.label || 'Arokiya Gym Reel'} on Instagram @${username}`);

      if (hasRealReel) {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          openReelEmbed(item.reelUrl);
        });
      }

      const labelText = item.label || 'Arokiya Gym';
      el.innerHTML = `
        <img src="${item.thumbnail}" alt="${labelText}" loading="lazy" />
        <div class="reel-overlay">
          <span class="reel-hover-ig" aria-hidden="true">${igLargeSvg}</span>
          <span class="reel-ig-watermark">${igIconSvg}<span>@${username.toUpperCase()}</span></span>
        </div>
      `;
      track.appendChild(el);
    });
  };

  // Render twice for seamless infinite marquee matching reference site
  track.innerHTML = '';
  renderCardSet();
  renderCardSet();

  // Drag-to-scroll horizontally
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - viewport.offsetLeft;
    scrollStart = viewport.scrollLeft;
  });
  window.addEventListener('mouseup', () => {
    isDown = false;
  });
  viewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    viewport.scrollLeft = scrollStart - (x - startX) * 1.25;
  });

  // Smooth GSAP arrow scrolling & scroll-triggered entrance
  const scrollByAmount = (delta) => {
    if (typeof gsap !== 'undefined') {
      gsap.to(viewport, {
        scrollLeft: viewport.scrollLeft + delta,
        duration: 0.75,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    } else {
      viewport.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  if (prevBtn) prevBtn.addEventListener('click', () => scrollByAmount(-340));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollByAmount(340));

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('#reelsTrack .reel-card', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#reels',
          start: 'top 78%',
          once: true,
        },
      });
    }
  }
}
