/* =========================================================
   SS CAR DECOR — Admin Dashboard Logic
   Full CRUD backed by window.SSCarStore (localStorage)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const PIN_KEY = 'ss_admin_unlocked';
  const DEMO_PIN = 'ss2026';

  const loginGate = document.getElementById('loginGate');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const toastEl = document.getElementById('toast');

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const readFileAsDataUrl = (input) =>
    new Promise((resolve) => {
      const file = input && input.files && input.files[0];
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });

  // Auth Gate
  if (sessionStorage.getItem(PIN_KEY) === '1') {
    loginGate.classList.add('hidden');
  }
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('adminPin').value.trim();
    if (val === DEMO_PIN) {
      sessionStorage.setItem(PIN_KEY, '1');
      loginGate.classList.add('hidden');
      loginError.textContent = '';
    } else {
      loginError.textContent = 'Incorrect passcode. Try ss2026.';
    }
  });
  document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem(PIN_KEY);
    loginGate.classList.remove('hidden');
  });

  // Tabs
  const tabs = document.querySelectorAll('.admin-tab');
  const panels = document.querySelectorAll('.panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add('active');
    });
  });

  let state = window.SSCarStore.load();
  const persist = (msg) => {
    window.SSCarStore.save(state);
    renderAll();
    if (msg) showToast(msg);
  };

  function updateKpis() {
    const newCount = state.enquiries.filter((e) => e.status === 'New').length;
    document.getElementById('countProducts').textContent = state.products.length;
    document.getElementById('countCategories').textContent = state.categories.length;
    document.getElementById('countServices').textContent = state.services.length;
    document.getElementById('countGallery').textContent = state.gallery.length;
    document.getElementById('countEnquiries').textContent = state.enquiries.length;

    document.getElementById('kpiProducts').textContent = state.products.length;
    document.getElementById('kpiCategories').textContent = state.categories.length;
    document.getElementById('kpiGallery').textContent = state.gallery.length;
    document.getElementById('kpiEnquiries').innerHTML = `${newCount}<span>${newCount ? '!' : ''}</span>`;
  }

  /* ---------- 1. PRODUCTS ---------- */
  const prodForm = document.getElementById('productForm');
  const prodCancel = document.getElementById('prodCancelBtn');
  const prodTitle = document.getElementById('productFormTitle');

  function renderCategoryDropdown() {
    const sel = document.getElementById('prodCategory');
    const prev = sel.value;
    sel.innerHTML = state.categories
      .map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`)
      .join('');
    if (prev && Array.from(sel.options).some((o) => o.value === prev)) sel.value = prev;
  }

  function renderProducts() {
    renderCategoryDropdown();
    const grid = document.getElementById('adminProductsList');
    grid.innerHTML = state.products
      .map(
        (p) => `
        <article class="admin-item-card">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
          <div class="admin-item-body">
            <span class="admin-item-cat">${escapeHtml(p.category)}</span>
            <div class="admin-item-title">${escapeHtml(p.name)}</div>
            <div class="admin-item-price">${escapeHtml(p.price)}</div>
            <p class="admin-item-desc">${escapeHtml(p.description)}</p>
            <div class="admin-item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-prod="${escapeHtml(p.id)}">EDIT</button>
              <button type="button" class="btn-danger btn-sm" data-del-prod="${escapeHtml(p.id)}">DELETE</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-edit-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = state.products.find((x) => x.id === btn.dataset.editProd);
        if (!p) return;
        document.getElementById('prodId').value = p.id;
        document.getElementById('prodName').value = p.name;
        document.getElementById('prodCategory').value = p.category;
        document.getElementById('prodPrice').value = p.price;
        document.getElementById('prodBadge').value = p.badge || '';
        document.getElementById('prodTags').value = (p.tags || []).join(', ');
        document.getElementById('prodImage').value = p.image || '';
        document.getElementById('prodDesc').value = p.description || '';
        prodTitle.textContent = 'EDIT PRODUCT';
        prodCancel.hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    grid.querySelectorAll('[data-del-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.products = state.products.filter((x) => x.id !== btn.dataset.delProd);
        persist('Product deleted.');
      });
    });
  }

  prodCancel.addEventListener('click', () => {
    prodForm.reset();
    document.getElementById('prodId').value = '';
    prodTitle.textContent = 'ADD NEW PRODUCT';
    prodCancel.hidden = true;
  });

  prodForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('prodId').value;
    const uploaded = await readFileAsDataUrl(document.getElementById('prodImageFile'));
    const image = uploaded || document.getElementById('prodImage').value.trim() || 'assets/car-styling.jpg';
    const tags = document
      .getElementById('prodTags')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const record = {
      id: id || 'prod-' + Date.now(),
      name: document.getElementById('prodName').value.trim(),
      category: document.getElementById('prodCategory').value,
      price: document.getElementById('prodPrice').value.trim(),
      badge: document.getElementById('prodBadge').value.trim() || 'IN STOCK',
      tags,
      image,
      description: document.getElementById('prodDesc').value.trim(),
    };

    if (id) {
      state.products = state.products.map((p) => (p.id === id ? record : p));
    } else {
      state.products.unshift(record);
    }

    prodForm.reset();
    document.getElementById('prodId').value = '';
    prodTitle.textContent = 'ADD NEW PRODUCT';
    prodCancel.hidden = true;
    persist(id ? 'Product updated.' : 'Product added.');
  });

  /* ---------- 2. CATEGORIES ---------- */
  const catForm = document.getElementById('categoryForm');
  const catCancel = document.getElementById('catCancelBtn');

  function renderCategories() {
    const tbody = document.getElementById('adminCategoriesList');
    tbody.innerHTML = state.categories
      .map(
        (c) => `
        <tr>
          <td>${escapeHtml(c.num)}</td>
          <td><strong>${escapeHtml(c.name)}</strong></td>
          <td>${escapeHtml(c.description)}</td>
          <td>
            <button type="button" class="btn-outline btn-sm" data-edit-cat="${escapeHtml(c.id)}">EDIT</button>
            <button type="button" class="btn-danger btn-sm" data-del-cat="${escapeHtml(c.id)}">DELETE</button>
          </td>
        </tr>
      `
      )
      .join('');

    tbody.querySelectorAll('[data-edit-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = state.categories.find((x) => x.id === btn.dataset.editCat);
        if (!c) return;
        document.getElementById('catId').value = c.id;
        document.getElementById('catName').value = c.name;
        document.getElementById('catNum').value = c.num || '';
        document.getElementById('catDesc').value = c.description || '';
        catCancel.hidden = false;
      });
    });

    tbody.querySelectorAll('[data-del-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.categories = state.categories.filter((x) => x.id !== btn.dataset.delCat);
        persist('Category removed.');
      });
    });
  }

  catCancel.addEventListener('click', () => {
    catForm.reset();
    document.getElementById('catId').value = '';
    catCancel.hidden = true;
  });

  catForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('catId').value;
    const name = document.getElementById('catName').value.trim();
    const num = document.getElementById('catNum').value.trim() || String(state.categories.length + 1).padStart(2, '0');
    const shortTitle = name.toUpperCase().replace(/\s+/, '\n');
    const record = {
      id: id || 'cat-' + Date.now(),
      num,
      name,
      shortTitle,
      description: document.getElementById('catDesc').value.trim(),
    };
    if (id) {
      state.categories = state.categories.map((c) => (c.id === id ? record : c));
    } else {
      state.categories.push(record);
    }
    catForm.reset();
    document.getElementById('catId').value = '';
    catCancel.hidden = true;
    persist('Category saved.');
  });

  /* ---------- 3. SERVICES ---------- */
  const srvForm = document.getElementById('serviceForm');

  function renderServices() {
    const grid = document.getElementById('adminServicesList');
    grid.innerHTML = state.services
      .map(
        (s) => `
        <article class="admin-item-card">
          <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" />
          <div class="admin-item-body">
            <span class="admin-item-cat">${escapeHtml(s.role)}</span>
            <div class="admin-item-title">${escapeHtml(s.title)}</div>
            <p class="admin-item-desc">${escapeHtml(s.description)}</p>
            <div class="admin-item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-srv="${escapeHtml(s.id)}">EDIT</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-edit-srv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = state.services.find((x) => x.id === btn.dataset.editSrv);
        if (!s) return;
        document.getElementById('srvId').value = s.id;
        document.getElementById('srvTitle').value = s.title;
        document.getElementById('srvRole').value = s.role;
        document.getElementById('srvImage').value = s.image;
        document.getElementById('srvDesc').value = s.description;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  srvForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('srvId').value;
    if (!id) return showToast('Select a service card below to edit.');
    const uploaded = await readFileAsDataUrl(document.getElementById('srvImageFile'));
    state.services = state.services.map((s) =>
      s.id === id
        ? {
            ...s,
            title: document.getElementById('srvTitle').value.trim(),
            role: document.getElementById('srvRole').value.trim(),
            image: uploaded || document.getElementById('srvImage').value.trim() || s.image,
            description: document.getElementById('srvDesc').value.trim(),
          }
        : s
    );
    srvForm.reset();
    document.getElementById('srvId').value = '';
    persist('Service updated.');
  });

  /* ---------- 4. GALLERY ---------- */
  const galForm = document.getElementById('galleryForm');

  function renderGallery() {
    const grid = document.getElementById('adminGalleryList');
    grid.innerHTML = state.gallery
      .map(
        (g) => `
        <article class="admin-item-card">
          <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.caption)}" />
          <div class="admin-item-body">
            <span class="admin-item-cat">${escapeHtml(g.category)}</span>
            <div class="admin-item-title">${escapeHtml(g.caption)}</div>
            <div class="admin-item-actions">
              <button type="button" class="btn-danger btn-sm" data-del-gal="${escapeHtml(g.id)}">DELETE</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-del-gal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gallery = state.gallery.filter((x) => x.id !== btn.dataset.delGal);
        persist('Gallery image deleted.');
      });
    });
  }

  galForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const uploaded = await readFileAsDataUrl(document.getElementById('galImageFile'));
    const image = uploaded || document.getElementById('galImage').value.trim();
    if (!image) return showToast('Provide an image URL or upload a file.');
    state.gallery.unshift({
      id: 'gal-' + Date.now(),
      caption: document.getElementById('galCaption').value.trim(),
      category: document.getElementById('galCategory').value.trim(),
      image,
    });
    galForm.reset();
    persist('Photo added to gallery.');
  });

  /* ---------- 5. ENQUIRIES ---------- */
  function renderEnquiries() {
    const tbody = document.getElementById('adminEnquiriesList');
    if (!state.enquiries.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="color:var(--muted);">No enquiries yet.</td></tr>';
      return;
    }
    tbody.innerHTML = state.enquiries
      .map((enq) => {
        const stClass = enq.status === 'Contacted' ? 'contacted' : enq.status === 'Completed' ? 'completed' : '';
        const digits = String(enq.phone || '').replace(/\D/g, '');
        const replyUrl = `https://wa.me/${digits}?text=${encodeURIComponent(
          `Hello ${enq.name}, thank you for contacting SS CAR DECOR regarding ${enq.interest} for your ${enq.vehicle}.`
        )}`;
        return `
          <tr>
            <td><strong>${escapeHtml(enq.name)}</strong><br /><small style="color:var(--muted);">${escapeHtml(enq.phone)}<br />${escapeHtml(enq.createdAt)}</small></td>
            <td><strong>${escapeHtml(enq.vehicle)}</strong><br /><small style="color:var(--red);">${escapeHtml(enq.interest)}</small></td>
            <td>${escapeHtml(enq.message)}</td>
            <td><span class="status-pill ${stClass}">${escapeHtml(enq.status)}</span></td>
            <td style="white-space:nowrap;">
              <a href="${replyUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">WHATSAPP</a>
              <button type="button" class="btn-outline btn-sm" data-cycle-enq="${escapeHtml(enq.id)}">STATUS</button>
              <button type="button" class="btn-danger btn-sm" data-del-enq="${escapeHtml(enq.id)}">DEL</button>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('[data-cycle-enq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = ['New', 'Contacted', 'Completed'];
        state.enquiries = state.enquiries.map((e) =>
          e.id === btn.dataset.cycleEnq ? { ...e, status: order[(order.indexOf(e.status) + 1) % order.length] } : e
        );
        persist('Enquiry status updated.');
      });
    });
    tbody.querySelectorAll('[data-del-enq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.enquiries = state.enquiries.filter((e) => e.id !== btn.dataset.delEnq);
        persist('Enquiry deleted.');
      });
    });
  }

  /* ---------- 6. BUSINESS INFO ---------- */
  const bizForm = document.getElementById('businessForm');
  function renderBusiness() {
    const b = state.business;
    document.getElementById('bizName').value = b.name || '';
    document.getElementById('bizCity').value = b.city || '';
    document.getElementById('bizPhone').value = b.phone || '';
    document.getElementById('bizWhatsapp').value = b.whatsapp || '';
    document.getElementById('bizEmail').value = b.email || '';
    document.getElementById('bizInstagram').value = b.instagram || '';
    document.getElementById('bizLocation').value = b.location || '';
    document.getElementById('bizHours').value = b.hours || '';
    document.getElementById('bizMapsUrl').value = b.mapsUrl || '';
  }
  bizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.business = {
      ...state.business,
      name: document.getElementById('bizName').value.trim(),
      city: document.getElementById('bizCity').value.trim(),
      phone: document.getElementById('bizPhone').value.trim(),
      whatsapp: document.getElementById('bizWhatsapp').value.replace(/\D/g, ''),
      email: document.getElementById('bizEmail').value.trim(),
      instagram: document.getElementById('bizInstagram').value.trim(),
      location: document.getElementById('bizLocation').value.trim(),
      hours: document.getElementById('bizHours').value.trim(),
      mapsUrl: document.getElementById('bizMapsUrl').value.trim(),
    };
    persist('Business info updated!');
  });

  /* ---------- Reset Demo Data ---------- */
  document.getElementById('resetDataBtn').addEventListener('click', () => {
    if (!confirm('Reset all products, categories, gallery, enquiries, and business info back to defaults?')) return;
    state = window.SSCarStore.reset();
    renderAll();
    showToast('Demo data restored.');
  });

  function renderAll() {
    updateKpis();
    renderProducts();
    renderCategories();
    renderServices();
    renderGallery();
    renderEnquiries();
    renderBusiness();
  }

  renderAll();
});
