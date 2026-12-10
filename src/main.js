const modules = [
  {
    id: 'fleetiq',
    number: '01',
    name: 'FLEETIQ',
    category: 'FLEET INTELLIGENCE',
    description: 'Monthly fleet intelligence, vehicle-level insights, utilization analysis and reporting.',
    url: 'https://vehiclestatussummary.vercel.app',
    icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h17M8 15l3-4 3 2 5-7"/><circle cx="8" cy="15" r="1"/><circle cx="11" cy="11" r="1"/><circle cx="14" cy="13" r="1"/><circle cx="19" cy="6" r="1"/></svg>`,
    accent: 'blue',
    action: 'Open FLEETIQ'
  },
  {
    id: 'vehicle-carrier',
    number: '02',
    name: 'Vehicle & Carrier Analysis',
    category: 'TRACKING & AVAILABILITY',
    description: 'One combined application for vehicle availability, expected arrivals, GPS monitoring, carrier availability, regional and cluster analysis.',
    url: 'https://carrier-and-vehicle-analysis-4gju.vercel.app',
    icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/><path d="M6 10h5M6 13h3M17 4v3m-1.5-1.5h3"/></svg>`,
    accent: 'teal',
    action: 'Open Vehicle & Carrier Analysis'
  }
];

const cardMarkup = modules.map((module) => `
  <a class="module-card ${module.accent}" href="${module.url}" aria-label="${module.action}; opens in this tab">
    <div class="card-topline">
      <span class="module-number">${module.number}</span>
      <span class="external-indicator" aria-hidden="true">↗</span>
    </div>
    <div class="module-icon">${module.icon}</div>
    <p class="module-category">${module.category}</p>
    <h2>${module.name}</h2>
    <p class="module-description">${module.description}</p>
    <div class="card-action"><span>${module.action}</span><span aria-hidden="true">→</span></div>
  </a>
`).join('');

document.querySelector('#app').innerHTML = `
  <div class="page-shell">
    <header class="topbar">
      <a class="brand" href="/" aria-label="Fleet Intelligence Platform home">
        <span class="brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.5 8.2 12l3.4 3.1L20.5 6"/><path d="M15.5 6h5v5"/></svg></span>
        <span class="brand-copy"><strong>FLEET<span>INTELLIGENCE</span></strong><small>OPERATIONS PLATFORM</small></span>
      </a>
      <div class="topbar-right"><span class="status-dot"></span><span>Platform home</span></div>
    </header>

    <main>
      <section class="hero">
        <div class="eyebrow"><span></span> UNIFIED OPERATIONS WORKSPACE</div>
        <h1>Fleet intelligence,<br /><span>all in one place.</span></h1>
        <p class="hero-copy">Choose one of your two existing applications. Vehicle and Carrier Analysis remain together in their original combined platform.</p>
        <div class="hero-meta"><span class="meta-line"></span><span>SELECT A WORKSPACE</span></div>
      </section>

      <section class="modules-section" aria-label="Available workspaces">
        <div class="section-heading"><div><p class="section-kicker">YOUR WORKSPACES</p><h2>Choose a module</h2></div><span class="module-count">02 MODULES</span></div>
        <div class="module-grid">${cardMarkup}</div>
      </section>

      
    </main>

    <footer><span>FLEET INTELLIGENCE PLATFORM</span><span>ONE ENTRY POINT · TWO APPLICATIONS</span></footer>
  </div>
`;