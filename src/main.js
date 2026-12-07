import './styles.css';

const products = [
  { id: 1, name: 'The Club House Set', category: 'Chess Sets', art: 'set', badge: "Editor's Pick", price: '$89.99', audience: 'All players', summary: 'A handsome wooden set that makes an everyday game feel like an occasion.', description: 'Crafted for the player who wants a board that looks at home on a coffee table, The Club House Set pairs weighted Staunton pieces with a warm walnut finish. It is generous enough for relaxed study and polished enough to give as a gift.', highlights: ['Weighted wood pieces with a classic Staunton profile', 'Folding board with built-in piece storage', 'A thoughtful upgrade from a basic starter set'] },
  { id: 2, name: 'Tournament No. 5 Board', category: 'Chess Boards', art: 'board-art', badge: 'Best for Beginners', price: '$36.50', audience: 'New players', summary: 'Clear, tournament-inspired squares with a size that works on any desk.', description: 'The Tournament No. 5 is a practical first board for players building a daily chess habit. Its clean algebraic coordinates make it easy to follow lessons, while the modest footprint keeps your workspace uncluttered.', highlights: ['Easy-to-read coordinate notation', 'Compact 19-inch playing surface', 'Pairs well with weighted plastic or wood pieces'] },
  { id: 3, name: 'Chronos Strategy Clock', category: 'Chess Clocks', art: 'clock', badge: 'Serious players', price: '$119.00', audience: 'Club & tournament', summary: 'A crisp digital clock for timed games, training sessions, and tournament days.', description: 'When the clock becomes part of the game, reliability matters. Chronos Strategy Clock keeps time controls visible and simple, with the satisfying, tactile feel serious club players expect from their equipment.', highlights: ['Multiple preset and custom time controls', 'Large contrast display for over-the-board play', 'Built for regular club and tournament use'] },
  { id: 4, name: 'My 60 Memorable Games', category: 'Books & Learning', art: 'book', badge: 'Classic read', price: '$24.95', audience: 'Improving players', summary: 'An annotated masterclass that rewards a slow read and a real board.', description: 'Fischer’s celebrated collection is still a remarkable companion for players who want to understand the ideas behind great games. Keep it next to your board for a study session that feels both historic and personal.', highlights: ['Accessible annotations for intermediate readers', 'A landmark collection of instructive games', 'Ideal for a weekend study ritual'] },
  { id: 5, name: 'Pocket Knight Travel Set', category: 'Travel Chess', art: 'travel', badge: 'Best value', price: '$19.99', audience: 'On the go', summary: 'A magnetic travel companion for airport lounges, road trips, and small tables.', description: 'The Pocket Knight keeps a game within reach without asking for much room. Its magnetic pieces and compact case make it an easy pack for commutes, holidays, or a quiet game at the café.', highlights: ['Magnetic pieces stay in place while traveling', 'Fits easily into a day bag or carry-on', 'A low-commitment way to play more often'] },
  { id: 6, name: 'Walnut Heirloom Set', category: 'Gifts for Chess Players', art: 'gift', badge: 'Premium choice', price: '$249.00', audience: 'Gift-worthy', summary: 'An heirloom-leaning centerpiece for the player who already has the basics.', description: 'With deep walnut tones and a considered silhouette, this is the set to bring out when the game is part of the gathering. A premium gift for a new home, a milestone, or the player who has earned an upgrade.', highlights: ['Hand-finished walnut presentation board', 'Weighted pieces with felted bases', 'Designed to live on display between games'] }
];

const categories = ['All products', 'Chess Sets', 'Chess Boards', 'Chess Clocks', 'Books & Learning', 'Travel Chess', 'Gifts for Chess Players'];
let activeCategory = 'All products';
let searchTerm = '';

const app = document.querySelector('#app');

function logo() {
  return `<a class="wordmark" href="#top" aria-label="Chess Curated home"><span class="mark"><span>♞</span></span><span><strong>Chess Curated</strong><small>Thoughtful moves</small></span></a>`;
}

function productCard(product) {
  return `<article class="product-card">
    <div class="product-art ${product.art}"><span class="product-badge">${product.badge}</span></div>
    <div class="product-card-body">
      <div class="product-meta"><span>${product.category}</span><span>${product.audience}</span></div>
      <h3>${product.name}</h3>
      <p>${product.summary}</p>
      <div class="card-footer"><span class="price">${product.price}</span><button class="details-btn" data-product="${product.id}">Details</button></div>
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
    <div class="modal-art ${product.art}"></div>
    <div class="modal-content">
      <span class="eyebrow">${product.badge} · ${product.category}</span>
      <h2 id="modal-title">${product.name}</h2>
      <p>${product.description}</p>
      <ul class="modal-highlights">${product.highlights.map((highlight) => `<li>${highlight}</li>`).join('')}</ul>
      <a class="primary-btn" href="https://www.amazon.com/" target="_blank" rel="sponsored noopener">View on Amazon</a>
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
    <div class="announcement">Independent recommendations for your next move <span>·</span> Amazon affiliate disclosure below</div>
    <header class="site-header">
      ${logo()}
      <nav class="nav"><a href="#catalogue">Browse gear</a><a href="#guides">Buying guides</a><a class="nav-amazon" href="#disclosure">About our links</a></nav>
      <button class="menu-btn" aria-label="Open menu">☰</button>
    </header>
    <main>
      <section class="hero">
        <div class="hero-copy"><span class="eyebrow">Curated chess gear</span><h1>Find your <em>next move.</em></h1><p>Good sets, boards, clocks, books, and gifts — chosen for the way you play.</p><div class="hero-actions"><a class="primary-btn" href="#catalogue">Shop the collection</a></div></div>
        <div class="hero-visual"><div class="hero-frame"><div class="board"></div></div><div class="visual-card"><span>♕</span><strong>Thoughtful picks</strong><small>Less noise. Better gear.</small></div></div>
      </section>
      <section class="catalogue" id="catalogue"><div class="section-wrap"><div class="section-intro"><div><span class="eyebrow">The collection</span><h2>Good gear, clearly chosen.</h2></div><p id="result-count">6 recommendations</p></div><div class="catalogue-toolbar"><label class="search-box"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg><input id="search-input" type="search" placeholder="Search the collection..." aria-label="Search products" /></label><div class="filter-tabs" role="tablist">${categories.map((category) => `<button class="filter-btn ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>`).join('')}</div></div><div class="product-layout"><aside class="side-intro"><strong>Start with the way you play.</strong><p>From first board to tournament clock, each recommendation has a reason for being here.</p></aside><div class="product-grid" id="product-grid"></div></div></div></section>
      <section class="discovery" id="guides"><div class="section-wrap"><div class="section-intro"><div><span class="eyebrow">Shop by intention</span><h2>Find the right fit.</h2></div></div><div class="discovery-grid"><article class="discovery-card"><span class="number">01 / BEGINNERS</span><h3>Build a first setup</h3><p>Boards, pieces, and essentials for starting well.</p></article><article class="discovery-card"><span class="number">02 / IMPROVING</span><h3>Study with purpose</h3><p>Books and clocks for focused sessions.</p></article><article class="discovery-card"><span class="number">03 / GIFTS</span><h3>Give a better gift</h3><p>Useful upgrades for a player you know.</p></article></div></div></section>
    </main>
    <footer class="footer" id="disclosure"><div class="footer-inner">${logo()}<p class="footer-note">Chess Curated participates in the Amazon Associates Program. We may earn a commission from qualifying purchases made through links on this site. Prices and availability are subject to change on Amazon.</p></div><div class="copyright">© 2026 Chess Curated · Curated with care in the USA</div></footer>
  </div>`;
  renderProducts();
  document.querySelector('#search-input').addEventListener('input', (event) => { searchTerm = event.target.value; renderProducts(); });
  document.querySelectorAll('.filter-btn').forEach((button) => button.addEventListener('click', () => { activeCategory = button.dataset.category; document.querySelectorAll('.filter-btn').forEach((item) => item.classList.toggle('active', item === button)); renderProducts(); }));
}

render();
