/* =========================================================
   SS CAR DECOR — Interactive Logic, Store Sync & 3D Hero
   Coimbatore, Tamil Nadu, India
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const store = window.SSCarStore ? window.SSCarStore.load() : null;

  /* ---------------------------------------------------------
     1. Rolling Tyre Loader + Auto-Play Racing Sound
     --------------------------------------------------------- */
  const loader = document.getElementById('pageLoader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderAudio = document.getElementById('loaderAudio');
  let progress = 0;

  // 1. CSS tyre animation starts immediately on page load.
  // 2. Attempt racing sound autoplay immediately.
  // 3. If blocked, keep animation running silently.
  // 4. Enable & play racing sound automatically on first interaction.
  let audioPlayed = false;
  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'];

  const removeUnlockListeners = () => {
    unlockEvents.forEach((evt) => window.removeEventListener(evt, onFirstInteraction));
  };

  const tryPlayLoaderAudio = () => {
    if (!loaderAudio || audioPlayed) return;
    loaderAudio.volume = 0.65;
    loaderAudio.muted = false;
    loaderAudio.currentTime = 0;
    const p = loaderAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        audioPlayed = true;
        removeUnlockListeners();
      }).catch(() => {
        // Autoplay blocked — keep rolling tyre animation running smoothly
      });
    }
  };

  function onFirstInteraction() {
    if (!audioPlayed) {
      tryPlayLoaderAudio();
    }
  }

  if (loaderAudio) {
    tryPlayLoaderAudio();
    window.addEventListener('load', tryPlayLoaderAudio, { once: true });
    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, onFirstInteraction, { passive: true });
    });
  }

  const fadeOutLoaderAudio = () => {
    if (!loaderAudio || loaderAudio.paused) return;
    const fade = setInterval(() => {
      if (loaderAudio.volume > 0.08) {
        loaderAudio.volume = Math.max(0, loaderAudio.volume - 0.08);
      } else {
        loaderAudio.pause();
        loaderAudio.volume = 0.65;
        clearInterval(fade);
      }
    }, 45);
  };

  const progressTimer = setInterval(() => {
    progress += Math.random() * 14 + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressTimer);
      if (loaderFill) loaderFill.style.width = '100%';
      setTimeout(() => {
        if (loader) loader.classList.add('loaded');
        fadeOutLoaderAudio();
      }, 360);
    } else if (loaderFill) {
      loaderFill.style.width = progress + '%';
    }
  }, 160);

  /* ---------------------------------------------------------
     2. Populate Dynamic Content from Store (Admin Synced)
     --------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let openEnquiryModal = () => { };

  if (store) {
    // Contact & Business Info
    const b = store.business;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };
    const setHref = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.href = val;
    };

    setText('heroLocationLabel', (b.city || 'Coimbatore, Tamil Nadu').toUpperCase());
    setText('galleryEyebrow', `${(b.instagram || '@sscardecor_cbe').toUpperCase()} · MODIFICATION GALLERY`);
    setText('contactPhoneText', b.phone);
    setText('contactIgText', b.instagram);
    setText('contactEmailText', b.email);
    setText('contactAddressText', b.location);
    setText('contactHoursText', b.hours);

    setHref('contactWaLink', window.SSCarStore.buildWhatsAppUrl());
    setHref('contactIgLink', b.instagramUrl);
    setHref('contactEmailLink', `mailto:${b.email}`);
    setHref('contactMapsLink', b.mapsUrl);

    const mapIframe = document.getElementById('contactMapIframe');
    if (mapIframe && b.mapsEmbed) mapIframe.src = b.mapsEmbed;

    // 2a. Filmstrip Marquee (from gallery)
    const filmstripTrack = document.getElementById('filmstripTrack');
    if (filmstripTrack && store.gallery.length) {
      const cardsHtml = store.gallery
        .map((item, idx) => {
          const cls = idx === 0 || idx === 4 ? 'film-card film-wide' : 'film-card film-tall';
          return `
            <figure class="${cls}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.caption)}" loading="eager" />
              <figcaption><span>${escapeHtml(item.caption)}</span></figcaption>
            </figure>
          `;
        })
        .join('');
      filmstripTrack.innerHTML = cardsHtml + cardsHtml;
    }

    // 2b. 8 Product Categories White Strip
    const categoriesEl = document.getElementById('categories');
    if (categoriesEl && store.categories.length) {
      categoriesEl.innerHTML = store.categories
        .map((cat) => {
          const titleHtml = escapeHtml(cat.shortTitle || cat.name).replace(/\n/g, '<br />');
          return `
            <article class="sd-card" tabindex="0" data-cat-filter="${escapeHtml(cat.name)}">
              <span class="sd-card-num">${escapeHtml(cat.num || '')}</span>
              <h3 class="sd-card-title">${titleHtml}</h3>
              <div class="sd-card-reveal">
                <p class="sd-card-desc">${escapeHtml(cat.description)}</p>
                <button type="button" class="sd-card-arrow" data-select-category="${escapeHtml(cat.name)}" aria-label="View ${escapeHtml(cat.name)}">&rarr;</button>
              </div>
            </article>
          `;
        })
        .join('');
    }

    // 2c. Populate Enquiry Dropdown Categories
    const interestSelect = document.getElementById('enquiryInterest');
    if (interestSelect && store.categories.length) {
      const opts = store.categories.map((c) => c.name);
      if (!opts.includes('Custom Car Modifications')) opts.push('Custom Car Modifications');
      interestSelect.innerHTML = opts
        .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
        .join('');
    }

    // 2d. Services 3D Cylindrical Carousel
    const carouselRing = document.getElementById('carouselRing');
    const serviceCountLabel = document.getElementById('serviceCountLabel');
    if (carouselRing && store.services.length) {
      carouselRing.innerHTML = store.services
        .map(
          (srv) => `
          <div class="coach-card" style="--bg: ${escapeHtml(srv.gradient || 'linear-gradient(160deg, #EB2027, #4a0406)')}; --glow: ${escapeHtml(srv.glow || 'rgba(235,32,39,0.45)')};">
            <img src="${escapeHtml(srv.image)}" alt="${escapeHtml(srv.title)}" draggable="false" />
            <div class="coach-info">
              <span>${escapeHtml(srv.role)}</span>
              <strong>${escapeHtml(srv.title)}</strong>
            </div>
          </div>
        `
        )
        .join('');
      if (serviceCountLabel) {
        serviceCountLabel.textContent = `${store.services.length} SERVICES`;
      }
    }

    // 2e. Products Grid + Filter Pills
    const filterBar = document.getElementById('productFilters');
    const productsGrid = document.getElementById('productsGrid');
    let activeCategory = 'ALL';

    const renderProducts = (catName) => {
      if (!productsGrid) return;
      activeCategory = catName;
      const list =
        catName === 'ALL'
          ? store.products
          : store.products.filter((p) => p.category.toLowerCase() === catName.toLowerCase());

      if (!list.length) {
        productsGrid.innerHTML = `
          <div class="work-card sr in-view" style="grid-column: 1 / -1; text-align: center; padding: 48px 24px;">
            <h3 class="work-title">No products in this category yet</h3>
            <p style="color: rgba(255,255,255,0.65); margin-top: 8px;">Add products from the Admin Dashboard or enquire on WhatsApp for custom sourcing.</p>
          </div>
        `;
        return;
      }

      productsGrid.innerHTML = list
        .map((p) => {
          const initial = (p.category || 'S').charAt(0).toUpperCase();
          const tags = Array.isArray(p.tags) ? p.tags : [];
          return `
            <article class="work-card sr in-view">
              <div class="work-slider">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="product-card-img active" loading="lazy" />
              </div>
              <div class="work-meta">
                <div class="work-brand">
                  <span class="work-mono">${escapeHtml(initial)}</span>
                  <span>${escapeHtml(p.category)}</span>
                </div>
                <span class="real-badge">${escapeHtml(p.badge || 'IN STOCK')}</span>
              </div>
              <h3 class="work-title">${escapeHtml(p.name)}</h3>
              <div class="product-price">${escapeHtml(p.price || 'Contact for Price')}</div>
              <div class="work-tags">
                ${tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
              </div>
              <div class="work-divider"></div>
              <div class="work-footer">
                <p>${escapeHtml(p.description)}</p>
                <button type="button" class="pill-red-btn" data-enquire-product="${escapeHtml(p.name)}" data-enquire-cat="${escapeHtml(p.category)}">
                  ENQUIRE &rarr;
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      productsGrid.querySelectorAll('[data-enquire-product]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openEnquiryModal(btn.dataset.enquireCat, `Hi SS CAR DECOR, I'm interested in: ${btn.dataset.enquireProduct}`);
        });
      });

      if (filterBar) {
        filterBar.querySelectorAll('.filter-pill').forEach((pill) => {
          pill.classList.toggle('active', pill.dataset.filter === catName);
        });
      }
    };

    if (filterBar) {
      const catNames = ['ALL', ...store.categories.map((c) => c.name)];
      filterBar.innerHTML = catNames
        .map(
          (name) =>
            `<button type="button" class="filter-pill ${name === 'ALL' ? 'active' : ''}" data-filter="${escapeHtml(
              name
            )}">${escapeHtml(name === 'ALL' ? 'All Products' : name.replace(/^Car\s+/i, '').replace(/\s+Accessories$/i, ''))}</button>`
        )
        .join('');

      filterBar.querySelectorAll('.filter-pill').forEach((pill) => {
        pill.addEventListener('click', () => renderProducts(pill.dataset.filter));
      });
    }

    renderProducts('ALL');

    // Category card click -> scroll to Products & filter
    if (categoriesEl) {
      categoriesEl.querySelectorAll('[data-select-category]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          renderProducts(btn.dataset.selectCategory);
          const prodSec = document.getElementById('products');
          if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    // 2f. Customer Reviews Slider
    const newsSlides = document.getElementById('newsSlides');
    const newsDotsWrap = document.getElementById('newsDots');
    if (newsSlides && newsDotsWrap && store.reviews.length) {
      newsSlides.innerHTML = store.reviews
        .map((rev, i) => {
          const imgs = Array.isArray(rev.images) ? rev.images.slice(0, 3) : [];
          const stats = Array.isArray(rev.stats) ? rev.stats : [];
          return `
            <article class="news-card ${i === 0 ? 'active' : ''}">
              <div class="news-media">
                <div class="news-collage">
                  ${imgs.map((src) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(rev.category)}" loading="lazy" />`).join('')}
                </div>
              </div>
              <div class="news-content">
                <span class="news-badge">${escapeHtml(rev.badge)}</span>
                <span class="news-cat">${escapeHtml(rev.category)}</span>
                <h3 class="news-headline">${escapeHtml(rev.headline)}</h3>
                <p class="news-desc">${escapeHtml(rev.text)}</p>
                <p class="review-author-line">&mdash; ${escapeHtml(rev.author)}</p>
                <div class="news-divider"></div>
                <div class="news-stats">
                  ${stats
              .map((s) => `<div><strong>${escapeHtml(s.value)}</strong><span>${escapeHtml(s.label)}</span></div>`)
              .join('')}
                </div>
                <button type="button" class="news-link" data-open-modal>BOOK SIMILAR UPGRADE &rarr;</button>
              </div>
            </article>
          `;
        })
        .join('');

      newsDotsWrap.innerHTML = store.reviews
        .map((_, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" aria-label="Review ${i + 1}"></button>`)
        .join('');
    }
  }

  /* ---------------------------------------------------------
     3. Navbar Scroll State & Active Link Highlight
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
     4. Mobile Navigation Overlay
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
     5. Duplicate Brands Marquee & Init Gallery Showcase
     --------------------------------------------------------- */
  const partnersTrack = document.getElementById('partnersTrack');
  if (partnersTrack) {
    partnersTrack.innerHTML += partnersTrack.innerHTML;
  }

  initGalleryShowcase(store ? store.gallery : null, (cat, msg) => openEnquiryModal(cat, msg));

  /* ---------------------------------------------------------
     6. Mobile Tap-to-Reveal for Categories Strip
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
     7. Scroll Reveal & Animated Stat Counters
     --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.sr, .sr-right, .ttl-wrap').forEach((el) => {
    revealObserver.observe(el);
  });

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
     8. Dual-Layer Three.js Starbursts + Scroll Video Scrub
     --------------------------------------------------------- */
  initHeroStarbursts();
  initHeroScrollVideo();

  /* ---------------------------------------------------------
     9. Interactive 3D Cylindrical Services Carousel
     --------------------------------------------------------- */
  const ring = document.getElementById('carouselRing');
  const stage = document.getElementById('carouselStage');
  if (ring && stage) {
    const cards = Array.from(ring.querySelectorAll('.coach-card'));
    if (cards.length) {
      const count = cards.length;
      const step = 360 / count;
      let radius = window.innerWidth < 640 ? 240 : 325;
      let angle = 0;
      let velocity = 0.14;
      let isDragging = false;
      let lastX = 0;

      const layoutCards = () => {
        radius = window.innerWidth < 640 ? 235 : 325;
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
  }

  /* ---------------------------------------------------------
     10. Customer Reviews Carousel
     --------------------------------------------------------- */
  const newsCards = Array.from(document.querySelectorAll('.news-card'));
  const newsDots = Array.from(document.querySelectorAll('#newsDots button'));
  const newsPrev = document.getElementById('newsPrev');
  const newsNext = document.getElementById('newsNext');
  let newsIdx = 0;

  const showNews = (i) => {
    if (!newsCards.length) return;
    newsIdx = (i + newsCards.length) % newsCards.length;
    newsCards.forEach((card, j) => card.classList.toggle('active', j === newsIdx));
    newsDots.forEach((dot, j) => dot.classList.toggle('active', j === newsIdx));
  };

  if (newsPrev) newsPrev.addEventListener('click', () => showNews(newsIdx - 1));
  if (newsNext) newsNext.addEventListener('click', () => showNews(newsIdx + 1));
  newsDots.forEach((dot, i) => dot.addEventListener('click', () => showNews(i)));

  /* ---------------------------------------------------------
     11. WhatsApp Enquiry Modal (Saves to Admin Enquiries!)
     --------------------------------------------------------- */
  const modal = document.getElementById('enquiryModal');
  const modalClose = document.getElementById('modalClose');
  const enquiryForm = document.getElementById('enquiryForm');
  const modalSuccess = document.getElementById('modalSuccess');
  const modalWaFallback = document.getElementById('modalWaFallback');
  const interestSelect = document.getElementById('enquiryInterest');

  openEnquiryModal = (presetInterest, presetMessage) => {
    if (!modal) return;
    toggleMobileNav(false);
    if (enquiryForm) {
      enquiryForm.hidden = false;
      if (presetInterest && interestSelect) {
        const match = Array.from(interestSelect.options).find(
          (o) => o.value.toLowerCase() === presetInterest.toLowerCase()
        );
        if (match) interestSelect.value = match.value;
      }
      const msgField = enquiryForm.querySelector('textarea[name="message"]');
      if (msgField && presetMessage) msgField.value = presetMessage;
    }
    if (modalSuccess) modalSuccess.hidden = true;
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

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-modal]')) {
      e.preventDefault();
      openEnquiryModal();
    }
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

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(enquiryForm);
      const entry = {
        name: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        vehicle: String(fd.get('vehicle') || '').trim(),
        interest: String(fd.get('interest') || 'General Enquiry').trim(),
        message: String(fd.get('message') || '').trim(),
      };

      if (window.SSCarStore) {
        window.SSCarStore.addEnquiry(entry);
      }

      const waText = [
        `Hello SS CAR DECOR!`,
        `Name: ${entry.name}`,
        `Phone: ${entry.phone}`,
        `Vehicle: ${entry.vehicle}`,
        `Interested in: ${entry.interest}`,
        entry.message ? `Message: ${entry.message}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = window.SSCarStore
        ? window.SSCarStore.buildWhatsAppUrl(waText)
        : `https://wa.me/919843012345?text=${encodeURIComponent(waText)}`;

      if (modalWaFallback) modalWaFallback.href = waUrl;
      enquiryForm.hidden = true;
      if (modalSuccess) modalSuccess.hidden = false;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});

/* =========================================================
   Scroll-Scrubbing Red Car Hero Video + Phase Choreography
   ========================================================= */
function initHeroScrollVideo() {
  const section = document.querySelector('.hero-scroll-section');
  const video = document.getElementById('heroScrollVideo');
  const progressBar = document.getElementById('heroScrollProgress');
  const scrollCue = document.getElementById('heroScrollCue');
  const phase1 = document.querySelector('.hero-phase-1');
  const phase2 = document.querySelector('.hero-phase-2');
  const phase3 = document.querySelector('.hero-phase-3');

  if (!section || !video) return;

  const isPhone = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
  if (isPhone) {
    // Disable scroll video completely on phones to save bandwidth & keep scrolling instant
    video.pause();
    video.removeAttribute('src');
    video.load();
    return;
  }

  const navEl = document.getElementById('navbar');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia && window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
  const seekThreshold = isMobile ? 0.04 : 0.025;
  const lerpFactor = isMobile ? 0.16 : 0.1;

  let duration = 0;
  let targetProgress = 0;
  let currentProgress = 0;
  let isSeeking = false;
  let pendingTime = null;
  let heroVisible = true;
  let lastOrientation = window.innerWidth > window.innerHeight ? 'land' : 'port';
  let stableViewportH = window.innerHeight;

  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const fadeWindow = (p, inStart, inEnd, outStart, outEnd) => {
    if (p <= inStart || p >= outEnd) return 0;
    if (p < inEnd) return (p - inStart) / Math.max(inEnd - inStart, 0.0001);
    if (p > outStart) return 1 - (p - outStart) / Math.max(outEnd - outStart, 0.0001);
    return 1;
  };

  const computeProgress = () => {
    const rect = section.getBoundingClientRect();
    const navH = navEl ? navEl.offsetHeight || 60 : 60;
    const viewportH = Math.max(stableViewportH - navH, 1);
    const scrollable = Math.max(section.offsetHeight - viewportH, 1);
    targetProgress = clamp((navH - rect.top) / scrollable, 0, 1);
    heroVisible = rect.bottom > -120 && rect.top < window.innerHeight + 120;
  };

  const handleResize = () => {
    const orient = window.innerWidth > window.innerHeight ? 'land' : 'port';
    // Ignore minor mobile URL-bar height shifts to prevent scroll jumps
    if (!isMobile || orient !== lastOrientation || Math.abs(window.innerHeight - stableViewportH) > 120) {
      stableViewportH = window.innerHeight;
      lastOrientation = orient;
    }
    computeProgress();
  };

  const applySeek = (time) => {
    if (!duration || !Number.isFinite(time)) return;
    if (isSeeking) {
      pendingTime = time;
      return;
    }
    if (Math.abs(video.currentTime - time) < seekThreshold) return;
    isSeeking = true;
    try {
      video.currentTime = time;
    } catch {
      isSeeking = false;
    }
  };

  video.addEventListener('seeked', () => {
    isSeeking = false;
    if (pendingTime !== null) {
      const next = pendingTime;
      pendingTime = null;
      applySeek(next);
    }
  });

  const onReady = () => {
    duration = video.duration || 0;
    video.pause();
    computeProgress();
    currentProgress = targetProgress;
    if (duration > 0) applySeek(currentProgress * duration);
  };

  if (video.readyState >= 1) {
    onReady();
  } else {
    video.addEventListener('loadedmetadata', onReady, { once: true });
  }

  // Unlock video decoding on first touch for iOS Safari / Android Chrome
  const unlockVideo = () => {
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.then === 'function') {
      playAttempt
        .then(() => {
          video.pause();
          if (duration > 0) applySeek(currentProgress * duration);
        })
        .catch(() => { });
    }
  };
  window.addEventListener('touchstart', unlockVideo, { once: true, passive: true });
  window.addEventListener('scroll', computeProgress, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });

  const renderPhase = (el, opacity, interactive) => {
    if (!el) return;
    el.style.opacity = opacity.toFixed(3);
    el.style.transform = `translate3d(0, ${((1 - opacity) * (isMobile ? 16 : 26)).toFixed(1)}px, 0)`;
    el.style.pointerEvents = interactive && opacity > 0.35 ? 'auto' : 'none';
    el.setAttribute('aria-hidden', opacity > 0.15 ? 'false' : 'true');
  };

  const loop = () => {
    if (!heroVisible && Math.abs(targetProgress - currentProgress) < 0.002) {
      requestAnimationFrame(loop);
      return;
    }

    if (!prefersReduced) {
      currentProgress += (targetProgress - currentProgress) * lerpFactor;
    } else {
      currentProgress = targetProgress;
    }

    if (duration > 0 && !prefersReduced) {
      const maxTime = Math.max(duration - 0.05, 0);
      applySeek(currentProgress * maxTime);
    }

    if (progressBar) {
      progressBar.style.width = `${(currentProgress * 100).toFixed(2)}%`;
    }

    if (scrollCue) {
      scrollCue.style.opacity = currentProgress < 0.06 ? '1' : '0';
    }

    // Subtle zoom feel on desktop only (keeps mobile 60fps smooth)
    if (!prefersReduced && !isMobile) {
      const scale = 1.0 + currentProgress * 0.06;
      video.style.transform = `scale(${scale.toFixed(4)})`;
    }

    // Phase choreography
    const p1 = currentProgress <= 0.18 ? 1 : fadeWindow(currentProgress, -0.1, 0, 0.18, 0.34);
    const p2 = fadeWindow(currentProgress, 0.36, 0.44, 0.6, 0.68);
    const p3 = currentProgress >= 0.9 ? 1 : fadeWindow(currentProgress, 0.7, 0.78, 1.05, 1.15);

    renderPhase(phase1, p1, true);
    renderPhase(phase2, p2, false);
    renderPhase(phase3, p3, true);

    requestAnimationFrame(loop);
  };

  computeProgress();
  loop();
}

/* =========================================================
   Mobile-Only Glossy 3D Red Starbursts (Desgro Editorial)
   ========================================================= */
function initMobileHeroStarbursts() {
  if (typeof THREE === 'undefined') return;
  if (!window.matchMedia || !window.matchMedia('(max-width: 768px)').matches) return;

  const backCanvas = document.getElementById('hero-mobile-canvas-back');
  const frontCanvas = document.getElementById('hero-mobile-canvas-front');
  if (!backCanvas || !frontCanvas) return;

  const createStar = (canvas, role, speed) => {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 7.2;

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const redRim = new THREE.PointLight(0xeb2027, 4.8, 18);
    redRim.position.set(-4, -3, 4);
    scene.add(redRim);

    const whiteRim = new THREE.PointLight(0xffb5b8, 2.0, 16);
    whiteRim.position.set(4, 2, -2);
    scene.add(whiteRim);

    const group = new THREE.Group();
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xeb2027,
      emissive: 0x520407,
      emissiveIntensity: 0.48,
      metalness: 0.16,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.98,
    });

    // Chunky, rounded glossy red starburst petals matching reference
    const armGeo = new THREE.CylinderGeometry(0.24, 0.24, 2.65, 24);
    const capGeo = new THREE.SphereGeometry(0.24, 20, 20);

    const addArm = (rx, ry, rz) => {
      const arm = new THREE.Group();
      const cyl = new THREE.Mesh(armGeo, mat);
      const top = new THREE.Mesh(capGeo, mat);
      const bot = new THREE.Mesh(capGeo, mat);
      top.position.y = 1.325;
      bot.position.y = -1.325;
      arm.add(cyl, top, bot);
      arm.rotation.set(rx, ry, rz);
      group.add(arm);
    };

    addArm(0, 0, 0);
    addArm(0, 0, Math.PI / 3);
    addArm(0, 0, -Math.PI / 3);
    addArm(Math.PI / 2, 0, 0);

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 24), mat);
    group.add(core);
    scene.add(group);

    let basePos = { x: 0, y: 0, z: 0 };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const halfH = Math.tan(fovRad / 2) * camera.position.z;
      const halfW = halfH * camera.aspect;

      // Match reference: one peeking from left-middle edge, one from bottom-right edge
      if (role === 'back') {
        basePos = { x: -halfW * 0.96, y: halfH * 0.12, z: -0.2 };
        group.scale.setScalar(1.08);
      } else {
        basePos = { x: halfW * 1.02, y: -halfH * 0.52, z: 0.4 };
        group.scale.setScalar(1.14);
      }
      group.position.set(basePos.x, basePos.y, basePos.z);
    };
    resize();
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      group.rotation.y = t * speed.y;
      group.rotation.x = 0.25 + Math.sin(t * 0.55) * 0.18;
      group.rotation.z = t * speed.z;
      group.position.y = basePos.y + Math.sin(t * 0.9) * 0.12;
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    tick();
  };

  createStar(backCanvas, 'back', { y: 0.22, z: 0.08 });
  createStar(frontCanvas, 'front', { y: -0.2, z: -0.07 });
}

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
        const mobileScale = Math.max(0.45, Math.min(0.68, visibleHalfW * 0.34));
        if (role === 'back') {
          basePos = { x: -visibleHalfW * 0.28, y: visibleHalfH * 0.34, z: -0.4 };
          group.scale.setScalar(mobileScale * 0.96);
        } else {
          basePos = { x: visibleHalfW * 0.3, y: -visibleHalfH * 0.38, z: 0.6 };
          group.scale.setScalar(mobileScale * 0.72);
        }
      } else if (w <= 1024 || aspect < 1.2) {
        if (role === 'back') {
          basePos = { x: -visibleHalfW * 0.54, y: 0.95, z: -0.4 };
          group.scale.setScalar(0.95);
        } else {
          basePos = { x: visibleHalfW * 0.54, y: -0.85, z: 0.6 };
          group.scale.setScalar(0.75);
        }
      } else {
        if (role === 'back') {
          basePos = { x: -3.2, y: 0.9, z: -0.4 };
          group.scale.setScalar(1.12);
        } else {
          basePos = { x: 3.15, y: -0.7, z: 0.6 };
          group.scale.setScalar(0.84);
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

  createScene(backCanvas, 'back', { x: 0.18, y: 0.28 });
  createScene(frontCanvas, 'front', { x: -0.22, y: 0.36 });
}

/* =========================================================
   Build Gallery Showcase Marquee + Lightbox Modal
   ========================================================= */
function initGalleryShowcase(storeGallery, onEnquire) {
  const track = document.getElementById('reelsTrack');
  const viewport = document.getElementById('reelsViewport');
  const prevBtn = document.getElementById('reelsPrev');
  const nextBtn = document.getElementById('reelsNext');
  const modal = document.getElementById('galleryModal');
  const modalClose = document.getElementById('galleryModalClose');
  const modalImg = document.getElementById('galleryModalImg');
  const modalCat = document.getElementById('galleryModalCat');
  const modalCaption = document.getElementById('galleryModalCaption');
  const enquireBtn = document.getElementById('galleryEnquireBtn');

  const items =
    Array.isArray(storeGallery) && storeGallery.length
      ? storeGallery.map((g) => ({ thumbnail: g.image, label: g.caption, category: g.category || 'Custom Build' }))
      : window.SS_GALLERY_CONFIG && Array.isArray(window.SS_GALLERY_CONFIG.items)
        ? window.SS_GALLERY_CONFIG.items
        : [];

  if (!track || !viewport || !items.length) return;

  let activeItem = null;

  const closeLightbox = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openLightbox = (item) => {
    if (!modal || !modalImg) return;
    activeItem = item;
    modalImg.src = item.thumbnail;
    modalImg.alt = item.label || 'SS CAR DECOR Build';
    if (modalCat) modalCat.textContent = (item.category || 'CUSTOM BUILD').toUpperCase();
    if (modalCaption) modalCaption.textContent = item.label || 'SS CAR DECOR';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  if (modalClose) modalClose.addEventListener('click', closeLightbox);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }
  if (enquireBtn) {
    enquireBtn.addEventListener('click', () => {
      closeLightbox();
      if (onEnquire && activeItem) {
        onEnquire(activeItem.category, `Hi SS CAR DECOR, I loved the "${activeItem.label}" look in your gallery. Can you share pricing?`);
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  const renderCardSet = () => {
    items.forEach((item) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'reel-card';
      el.setAttribute('aria-label', `View ${item.label || 'car build'}`);
      el.addEventListener('click', () => openLightbox(item));

      el.innerHTML = `
        <img src="${item.thumbnail}" alt="${item.label || 'SS CAR DECOR Build'}" loading="lazy" />
        <div class="reel-overlay">
          <span class="reel-ig-watermark"><span>${(item.label || 'BUILD').toUpperCase()}</span></span>
        </div>
      `;
      track.appendChild(el);
    });
  };

  track.innerHTML = '';
  renderCardSet();
  renderCardSet();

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

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('#reelsTrack .reel-card', {
      y: 44,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#gallery',
        start: 'top 78%',
        once: true,
      },
    });
  }
}
