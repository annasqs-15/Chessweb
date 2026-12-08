import './styles.css';

const products = [
  { id: 1, name: 'The Club House Set', category: 'Chess Sets', art: 'set', badge: "Editor's Pick", price: '$89.99', audience: 'All players', summary: 'A handsome wooden set that makes an everyday game feel like an occasion.', description: 'Crafted for the player who wants a board that looks at home on a coffee table, The Club House Set pairs weighted Staunton pieces with a warm walnut finish. It is generous enough for relaxed study and polished enough to give as a gift.', highlights: ['Weighted wood pieces with a classic Staunton profile', 'Folding board with built-in piece storage', 'A thoughtful upgrade from a basic starter set'] },
  { id: 2, name: 'Tournament No. 5 Board', category: 'Chess Boards', art: 'board-art', badge: 'Best for Beginners', price: '$36.50', audience: 'New players', summary: 'Clear, tournament-inspired squares with a size that works on any desk.', description: 'The Tournament No. 5 is a practical first board for players building a daily chess habit. Its clean algebraic coordinates make it easy to follow lessons, while the modest footprint keeps your workspace uncluttered.', highlights: ['Easy-to-read coordinate notation', 'Compact 19-inch playing surface', 'Pairs well with weighted plastic or wood pieces'] },
  { id: 3, name: 'Chronos Strategy Clock', category: 'Chess Clocks', art: 'clock', badge: 'Serious players', price: '$119.00', audience: 'Club & tournament', summary: 'A crisp digital clock for timed games, training sessions, and tournament days.', description: 'When the clock becomes part of the game, reliability matters. Chronos Strategy Clock keeps time controls visible and simple, with the satisfying, tactile feel serious club players expect from their equipment.', highlights: ['Multiple preset and custom time controls', 'Large contrast display for over-the-board play', 'Built for regular club and tournament use'] },
  { id: 4, name: 'My 60 Memorable Games', category: 'Books & Learning', art: 'book', badge: 'Classic read', price: '$24.95', audience: 'Improving players', summary: 'An annotated masterclass that rewards a slow read and a real board.', description: 'Fischer’s celebrated collection is still a remarkable companion for players who want to understand the ideas behind great games. Keep it next to your board for a study session that feels both historic and personal.', highlights: ['Accessible annotations for intermediate readers', 'A landmark collection of instructive games', 'Ideal for a weekend study ritual'] },
  { id: 5, name: 'Pocket Knight Travel Set', category: 'Travel Chess', art: 'travel', badge: 'Best value', price: '$19.99', audience: 'On the go', summary: 'A magnetic travel companion for airport lounges, road trips, and small tables.', description: 'The Pocket Knight keeps a game within reach without asking for much room. Its magnetic pieces and compact case make it an easy pack for commutes, holidays, or a quiet game at the café.', highlights: ['Magnetic pieces stay in place while traveling', 'Fits easily into a day bag or carry-on', 'A low-commitment way to play more often'] },
  { id: 6, name: 'Walnut Heirloom Set', category: 'Gifts for Chess Players', art: 'gift', badge: 'Premium choice', price: '$249.00', audience: 'Gift-worthy', summary: 'An heirloom-leaning centerpiece for the player who already has the basics.', description: 'With deep walnut tones and a considered silhouette, this is the set to bring out when the game is part of the gathering. A premium gift for a new home, a milestone, or the player who has earned an upgrade.', highlights: ['Hand-finished walnut presentation board', 'Weighted pieces with felted bases', 'Designed to live on display between games'] },
  { id: 7, name: 'How to Win at Chess', category: 'Books & Learning', art: 'book', image: '/Chessweb/product-images/how-to-win-at-chess.jpg', badge: 'Best for beginners', price: '$20.10', audience: '0–1300 Elo', summary: 'Levy Rozman’s practical guide to openings, tactics, strategy, and endings.', description: 'Written by International Master Levy Rozman, this approachable hardcover guide helps new and improving players build strong fundamentals. It covers the four key areas of chess with more than 500 instructional illustrations and chapter-specific bonus content.', highlights: ['Hardcover, 272 pages', 'Covers players from beginner to intermediate level', 'Published by Ten Speed Press in 2023'], amazonUrl: 'https://www.amazon.com/How-Win-Chess-Ultimate-Beginners/dp/1984862073?crid=MCW1I37PKJC4&dib=eyJ2IjoiMSJ9.bbFP9ZZCWguQy7DW9IhhGwXVMFfKE05vmJXxNeJNBEbgLt8SorBQyPoKXywIAAb16pn_TyI4xoPOPnEOrRZ4w6jWUcH7Bs4lv6lsa-ZOcV46u2MX8PvWTH-HUR8MeLLXM8ISf2PHRjT4jaQKoPS7kGr0bFGoLYhFrqF5knrW54K4mZODIk4sw-H7blHX0G5fheGV3dqif7Lghje0egneyPXqFd027diRDK3Pc_tidsA204JsHzntBu-eug28u5Eo_pbPvjBokLCRm7oNWYGkNGFVPb_fRg6-ZYLROHgBrU4.M5dOTgz0YvY0618PEIUbanDoR12LG1WerKUcZ4wB6RE&dib_tag=se&keywords=chess&qid=1796730468&sprefix=%2Caps%2C955&sr=8-12-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9tdGY&psc=1&linkCode=ll2&tag=aqhou20-20&linkId=29a22151b69538a7e2fd0959ee0c28ac&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl' }
];

const categories = ['All products', 'Chess Sets', 'Chess Boards', 'Chess Clocks', 'Books & Learning', 'Travel Chess', 'Gifts for Chess Players'];
let activeCategory = 'All products';
let searchTerm = '';
let sortOrder = 'featured';

const app = document.querySelector('#app');

function logo() {
  return `<a class="wordmark" href="#top" aria-label="Chess Curated home"><span class="mark"><span>♞</span></span><span><strong>Chess Curated</strong><small>Thoughtful moves</small></span></a>`;
}

function productCard(product) {
  return `<article class="product-card">
    <div class="product-art ${product.art}">${product.image ? `<img class="product-image" src="${product.image}" alt="${product.name} book cover" />` : ''}<span class="product-badge">${product.badge}</span></div>
    <div class="product-card-body">
      <div class="product-meta"><span>${product.category}</span><span>${product.audience}</span></div>
      <h3>${product.name}</h3>
      <p>${product.summary}</p>
      <div class="card-footer"><span class="price">${product.price}</span><button class="details-btn" data-product="${product.id}">Quick view</button></div>
      <a class="card-amazon" href="${product.amazonUrl || 'https://www.amazon.com/'}" target="_blank" rel="sponsored noopener">View on Amazon <span>↗</span></a>
    </div>
  </article>`;
}

function renderProducts() {
  const query = searchTerm.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const inCategory = activeCategory === 'All products' || product.category === activeCategory;
    const inSearch = !query || [product.name, product.category, product.audience, product.summary].join(' ').toLowerCase().includes(query);
    return inCategory && inSearch;
  });
  if (sortOrder === 'price-low') filtered.sort((a, b) => Number(a.price.replace(/[^0-9.]/g, '')) - Number(b.price.replace(/[^0-9.]/g, '')));
  if (sortOrder === 'price-high') filtered.sort((a, b) => Number(b.price.replace(/[^0-9.]/g, '')) - Number(a.price.replace(/[^0-9.]/g, '')));
  const grid = document.querySelector('#product-grid');
  if (!grid) return;
  grid.innerHTML = filtered.length ? filtered.map(productCard).join('') : '<div class="empty-state">No recommendations match that search. Try a broader move.</div>';
  grid.querySelectorAll('.details-btn').forEach((button) => button.addEventListener('click', () => openModal(Number(button.dataset.product))));
  const count = document.querySelector('#result-count');
  if (count) count.textContent = `${filtered.length} recommendation${filtered.length === 1 ? '' : 's'}`;
}

function openModal(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button class="modal-close" aria-label="Close details">×</button>
    <div class="modal-art ${product.art}">${product.image ? `<img class="product-image" src="${product.image}" alt="${product.name} book cover" />` : ''}</div>
    <div class="modal-content">
      <span class="eyebrow">${product.badge} · ${product.category}</span>
      <h2 id="modal-title">${product.name}</h2>
      <p>${product.description}</p>
      <ul class="modal-highlights">${product.highlights.map((highlight) => `<li>${highlight}</li>`).join('')}</ul>
      <a class="primary-btn" href="${product.amazonUrl || 'https://www.amazon.com/'}" target="_blank" rel="sponsored noopener">View on Amazon</a>
      <p class="hero-note">Price and availability may change on Amazon.</p>
    </div>
  </section>`;
  const close = () => modal.remove();
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  modal.querySelector('.modal-close').addEventListener('click', close);
  document.body.appendChild(modal);
}

function render() {
  app.innerHTML = `<div class="site-shell" id="top">
    <div class="announcement">Curated chess gear · New picks added regularly</div>
    <header class="site-header">
      ${logo()}
      <label class="header-search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg><input id="search-input" type="search" placeholder="Search chess products..." aria-label="Search products" /></label>
      <nav class="nav"><a href="#catalogue">Shop all</a><a href="#catalogue">Best sellers</a></nav>
      <button class="menu-btn" aria-label="Open menu">☰</button>
    </header>
    <nav class="category-nav" aria-label="Product categories">${categories.map((category) => `<button class="filter-btn ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>`).join('')}</nav>
    <main>
      <section class="catalogue" id="catalogue"><div class="section-wrap"><div class="section-intro"><div><span class="eyebrow">Chess essentials</span><h1>Shop chess gear.</h1></div><p id="result-count">6 products</p></div><div class="catalogue-toolbar"><div class="filter-label">Filter by category</div><select id="sort-select" aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select></div><div class="product-layout"><aside class="side-intro"><strong>Made for the board.</strong><p>Sets, boards, clocks, books, and gifts.</p></aside><div class="product-grid" id="product-grid"></div></div></div></section>
    </main>
    <footer class="footer"><div class="footer-inner">${logo()}<p class="footer-note">Chess products, clearly chosen.</p></div><div class="copyright">© 2026 Chess Curated</div></footer>
  </div>`;
  renderProducts();
  document.querySelector('#search-input').addEventListener('input', (event) => { searchTerm = event.target.value; renderProducts(); });
  document.querySelector('#sort-select').addEventListener('change', (event) => { sortOrder = event.target.value; renderProducts(); });
  document.querySelectorAll('.filter-btn').forEach((button) => button.addEventListener('click', () => { activeCategory = button.dataset.category; document.querySelectorAll('.filter-btn').forEach((item) => item.classList.toggle('active', item === button)); renderProducts(); }));
}

render();
