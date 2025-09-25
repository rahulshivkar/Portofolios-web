// SPA Router + State for Interior Designer Portfolio (enhanced)
(function() {
  const appEl = document.getElementById('app');
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme
  const THEME_KEY = 'inspire.theme';
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
  const savedTheme = localStorage.getItem(THEME_KEY) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // State
  const LS_KEY = 'inspire.projects.v1';
  const defaultProjects = [
    {
      id: crypto.randomUUID(),
      title: 'Cozy Living Room Retreat',
      category: 'Living Room',
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1600&auto=format&fit=crop',
      description: 'A warm and inviting living room featuring layered textures, natural wood accents, and ambient lighting for relaxing evenings.',
      style: 'Scandinavian',
      location: 'Stockholm, Sweden',
      year: '2023',
      budget: '$20k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Minimalist Kitchen Elegance',
      category: 'Kitchen',
      image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop',
      description: 'Clean lines and matte finishes define this modern kitchen. Functional islands and hidden storage keep the space clutter-free.',
      style: 'Minimalist',
      location: 'San Francisco, USA',
      year: '2022',
      budget: '$35k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Serene Home Office',
      category: 'Office',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop',
      description: 'A productivity-boosting office with biophilic elements, ergonomic furniture, and soft neutral palette for deep focus.',
      style: 'Biophilic',
      location: 'Portland, USA',
      year: '2021',
      budget: '$10k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Boutique Bedroom Sanctuary',
      category: 'Bedroom',
      image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1600&auto=format&fit=crop',
      description: 'Soft textiles, layered lighting, and calming tones create a boutique-hotel feel for restful nights.',
      style: 'Contemporary',
      location: 'London, UK',
      year: '2023',
      budget: '$18k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Contemporary Dining Experience',
      category: 'Dining',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1600&auto=format&fit=crop',
      description: 'A dramatic dining room with statement lighting, textured walls, and a sculptural table centerpiece.',
      style: 'Modern',
      location: 'New York, USA',
      year: '2022',
      budget: '$22k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Luxe Bathroom Spa',
      category: 'Bathroom',
      image: 'https://images.unsplash.com/photo-1505575967455-40e256f73376?q=80&w=1600&auto=format&fit=crop',
      description: 'Marble surfaces, brushed brass fixtures, and warm lighting transform this bathroom into a spa-like escape.',
      style: 'Luxury',
      location: 'Dubai, UAE',
      year: '2024',
      budget: '$45k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Urban Loft Living',
      category: 'Living Room',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop',
      description: 'Exposed brick, steel, and reclaimed wood blend to create a cozy loft with industrial charm.',
      style: 'Industrial',
      location: 'Berlin, Germany',
      year: '2021',
      budget: '$28k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Coastal Outdoor Patio',
      category: 'Outdoor',
      image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3b26bf?q=80&w=1600&auto=format&fit=crop',
      description: 'Weathered wood, soft linens, and native greenery bring a coastal vibe to this outdoor lounge.',
      style: 'Coastal',
      location: 'Sydney, Australia',
      year: '2023',
      budget: '$12k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Creative Kids Playroom',
      category: 'Bedroom',
      image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1600&auto=format&fit=crop',
      description: 'Playful colors, durable materials, and modular storage for a room that grows with the child.',
      style: 'Playful',
      location: 'Toronto, Canada',
      year: '2022',
      budget: '$8k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Executive Boardroom',
      category: 'Office',
      image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop',
      description: 'Timber walls, acoustic panels, and integrated AV create a calm, high-performance meeting space.',
      style: 'Corporate Modern',
      location: 'Singapore',
      year: '2023',
      budget: '$60k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Rustic Farmhouse Kitchen',
      category: 'Kitchen',
      image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3b26bf?q=80&w=1600&auto=format&fit=crop',
      description: 'Open shelving, apron sinks, and hand-hewn beams deliver a nostalgic yet functional kitchen.',
      style: 'Farmhouse',
      location: 'Nashville, USA',
      year: '2020',
      budget: '$30k'
    },
    {
      id: crypto.randomUUID(),
      title: 'Mediterranean Courtyard',
      category: 'Outdoor',
      image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1600&auto=format&fit=crop',
      description: 'Terracotta tiles, olive trees, and a calming fountain define this Mediterranean-inspired courtyard.',
      style: 'Mediterranean',
      location: 'Valencia, Spain',
      year: '2021',
      budget: '$18k'
    },
  ];

  function loadProjects() {
    try {
      const text = localStorage.getItem(LS_KEY);
      if (!text) return defaultProjects;
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) return defaultProjects;
      return parsed;
    } catch {
      return defaultProjects;
    }
  }

  function saveProjects(list) {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  }

  let projects = loadProjects();

  // Router
  const routes = {
    '#/home': renderHome,
    '#/portfolio': renderPortfolio,
    '#/add': renderAddProject,
    '#/project': renderProjectDetails, // expects #/project/:id
  };

  function router() {
    const hash = location.hash || '#/home';
    const [base, id] = parseHash(hash);
    const fn = routes[base] || renderNotFound;
    fn(id);
    // update active link state
    document.querySelectorAll('header nav a[data-link]').forEach(a => {
      const href = a.getAttribute('href');
      if (!href) return;
      a.classList.toggle('active', href === base || hash.startsWith(href));
    });
    // Smooth scroll to top on each route render
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch { window.scrollTo(0, 0); }
  }

  function parseHash(hash) {
    // #/project/123 -> ['#/project', '123']
    const parts = hash.split('/');
    const base = parts.length > 2 ? `#/${parts[1]}` : hash;
    const id = parts.length > 2 ? parts[2] : undefined;
    return [base, id];
  }

  window.addEventListener('hashchange', router);
  window.addEventListener('load', router);

  // Intersection Observer for scroll reveal
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 }) : null;

  function setupReveal(container) {
    if (!io) return; // reduced motion or unsupported
    container.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  // Views
  function renderHome() {
    appEl.innerHTML = `
      <section class="hero">
        <div class="hero-card reveal">
          <h1>Inspire Interiors</h1>
          <p>Design Your Dream Home</p>
          <p class="help">Timeless spaces, tailored to your lifestyle.</p>
          <div style="margin-top: 14px; display: flex; gap: 10px; flex-wrap: wrap;">
            <a class="btn btn-primary" href="#/portfolio">View Portfolio</a>
            <a class="btn" href="#/add">Add Project</a>
          </div>
        </div>
        <div class="reveal">
          <img class="hero-img" alt="Interior mood board" src="https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1600&auto=format&fit=crop"/>
        </div>
      </section>
    `;
    setupReveal(appEl);
  }

  function renderPortfolio() {
    const categories = getCategories();

    const controls = document.createElement('div');
    controls.className = 'controls reveal';
    controls.innerHTML = `
      <select id="filter" class="select">
        <option value="">All Categories</option>
        ${categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
      </select>
      <input id="search" class="input" type="text" placeholder="Search projects..." />
    `;

    const grid = document.createElement('div');
    grid.className = 'grid';

    function renderGrid(items) {
      grid.innerHTML = items.map(cardTemplate).join('');
      grid.querySelectorAll('[data-id]').forEach(el => {
        el.addEventListener('click', () => {
          const id = el.getAttribute('data-id');
          location.hash = `#/project/${id}`;
        });
        el.classList.add('reveal');
      });
      setupReveal(grid);
    }

    const container = document.createElement('section');
    container.appendChild(controls);
    container.appendChild(grid);
    appEl.innerHTML = '';
    appEl.appendChild(container);

    // initial render
    renderGrid(projects);

    // filtering
    const filterEl = controls.querySelector('#filter');
    const searchEl = controls.querySelector('#search');
    function update() {
      const f = filterEl.value;
      const q = searchEl.value.toLowerCase();
      const items = projects.filter(p => (
        (!f || p.category === f) &&
        (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || (p.style||'').toLowerCase().includes(q))
      ));
      renderGrid(items);
    }
    filterEl.addEventListener('change', update);
    searchEl.addEventListener('input', update);

    setupReveal(container);
  }

  function cardTemplate(p) {
    const safeTitle = escapeHtml(p.title);
    const safeCat = escapeHtml(p.category);
    const safeStyle = p.style ? escapeHtml(p.style) : '';
    const img = escapeAttr(p.image);
    const desc = escapeHtml(p.description || '');
    return `
      <article class="card" role="button" tabindex="0" data-id="${p.id}">
        <img alt="${safeTitle}" src="${img}" onerror="this.src='https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1200&auto=format&fit=crop'" />
        <div class="body">
          <div class="title">${safeTitle}</div>
          <div class="meta">${safeCat}${safeStyle ? ' • ' + safeStyle : ''}</div>
          <p class="desc">${desc}</p>
        </div>
      </article>
    `;
  }

  function renderProjectDetails(id) {
    const p = projects.find(x => x.id === id);
    if (!p) return renderNotFound();

    const safeTitle = escapeHtml(p.title);
    const safeCat = escapeHtml(p.category);
    const safeDesc = escapeHtml(p.description || '');
    const img = escapeAttr(p.image);

    const facts = [
      { label: 'Style', value: p.style },
      { label: 'Location', value: p.location },
      { label: 'Year', value: p.year },
      { label: 'Budget', value: p.budget },
    ].filter(f => f.value);

    appEl.innerHTML = `
      <div class="details">
        <div class="reveal">
          <img alt="${safeTitle}" src="${img}" onerror="this.src='https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1200&auto=format&fit=crop'" />
        </div>
        <div class="info reveal">
          <a class="btn" href="#/portfolio" style="float:right">Back</a>
          <h2>${safeTitle}</h2>
          <p class="meta">${safeCat}</p>
          ${facts.length ? `<div class="facts">${facts.map(f => `<div class="fact"><strong>${escapeHtml(f.label)}</strong><br/><span>${escapeHtml(String(f.value))}</span></div>`).join('')}</div>` : ''}
          <p>${safeDesc}</p>
        </div>
      </div>
    `;

    setupReveal(appEl);
  }

  function renderAddProject() {
    const categories = defaultCategories();

    appEl.innerHTML = `
      <section>
        <h2>Add New Project</h2>
        <form id="projectForm" class="form">
          <div class="field">
            <label for="title">Title</label>
            <input id="title" type="text" required placeholder="e.g., Scandinavian Living Room" />
          </div>
          <div class="field">
            <label for="category">Category</label>
            <select id="category" required class="select">
              ${categories.map(c => `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="image">Image URL</label>
            <input id="image" type="text" required placeholder="https://..." />
            <span class="help">Use a direct image URL. A placeholder will be used if it fails to load.</span>
          </div>
          <div class="field">
            <label for="description">Short Description</label>
            <textarea id="description" required placeholder="Describe the project, materials, mood, etc."></textarea>
          </div>
          <div class="field">
            <label for="style">Style (optional)</label>
            <input id="style" type="text" placeholder="e.g., Scandinavian, Minimalist" />
          </div>
          <div class="field">
            <label for="location">Location (optional)</label>
            <input id="location" type="text" placeholder="City, Country" />
          </div>
          <div class="field">
            <label for="year">Year (optional)</label>
            <input id="year" type="text" placeholder="e.g., 2024" />
          </div>
          <div class="field">
            <label for="budget">Budget (optional)</label>
            <input id="budget" type="text" placeholder="$10k" />
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <button class="btn btn-primary" type="submit">Add Project</button>
            <span id="status" class="help" aria-live="polite"></span>
          </div>
        </form>
      </section>
    `;

    const form = document.getElementById('projectForm');
    const status = document.getElementById('status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('title').value.trim();
      const category = document.getElementById('category').value.trim();
      const image = document.getElementById('image').value.trim();
      const description = document.getElementById('description').value.trim();
      const style = document.getElementById('style').value.trim();
      const locationStr = document.getElementById('location').value.trim();
      const year = document.getElementById('year').value.trim();
      const budget = document.getElementById('budget').value.trim();

      if (!title || !category || !image || !description) {
        status.textContent = 'Please fill all required fields.';
        return;
      }

      const newProject = { id: crypto.randomUUID(), title, category, image, description };
      if (style) newProject.style = style;
      if (locationStr) newProject.location = locationStr;
      if (year) newProject.year = year;
      if (budget) newProject.budget = budget;

      projects = [newProject, ...projects];
      saveProjects(projects);
      status.textContent = 'Project added! Redirecting…';
      setTimeout(() => { location.hash = '#/portfolio'; }, 500);
    });
  }

  function renderNotFound() {
    appEl.innerHTML = `
      <section class="hero-card">
        <h2>Page not found</h2>
        <p class="help">The page you are looking for does not exist.</p>
        <a class="btn btn-primary" href="#/home">Go Home</a>
      </section>
    `;
  }

  // Helpers
  function getCategories() {
    const set = new Set(projects.map(p => p.category));
    return Array.from(set);
  }
  function defaultCategories() {
    return ['Living Room', 'Bedroom', 'Kitchen', 'Office', 'Dining', 'Bathroom', 'Outdoor'];
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }
  function escapeAttr(str) {
    return escapeHtml(str);
  }
})();
