import './styles.css';

const amazonDefault = 'https://www.amazon.com/';
const products = [
  { id: 1, name: 'The Club House Set', category: 'Chess Sets', art: 'set', badge: "Editor's Pick", price: '$89.99', audience: 'All players', summary: 'A handsome wooden set for everyday games that feel like an occasion.', description: 'Weighted Staunton pieces and a warm walnut finish make this an easy centerpiece for a home chess ritual.', highlights: ['Weighted wood pieces', 'Folding board with storage', 'A polished everyday upgrade'] },
  { id: 2, name: 'Tournament No. 5 Board', category: 'Chess Boards', art: 'board-art', badge: 'Best for Beginners', price: '$36.50', audience: 'New players', summary: 'Clear, tournament-inspired squares for any desk or study setup.', description: 'A practical first board with readable coordinates and a compact footprint for daily practice.', highlights: ['Readable coordinate notation', 'Compact 19-inch surface', 'Works with wood or plastic pieces'] },
  { id: 3, name: 'Chronos Strategy Clock', category: 'Chess Clocks', art: 'clock', badge: 'Serious players', price: '$119.00', audience: 'Club & tournament', summary: 'A crisp digital clock for timed games and focused training.', description: 'Reliable time controls, clear visibility, and tactile controls for regular club play.', highlights: ['Custom time controls', 'High-contrast display', 'Tournament-ready construction'] },
  { id: 4, name: 'My 60 Memorable Games', category: 'Books & Learning', art: 'book', badge: 'Classic read', price: '$24.95', audience: 'Improving players', summary: 'An annotated masterclass for players who want to understand great games.', description: 'A landmark collection that rewards a slow read beside a real board.', highlights: ['Accessible annotations', 'Instructive master games', 'A lasting study companion'] },
  { id: 5, name: 'Pocket Knight Travel Set', category: 'Travel Chess', art: 'travel', badge: 'Best value', price: '$19.99', audience: 'On the go', summary: 'A magnetic travel companion for small tables and long journeys.', description: 'A compact case and magnetic pieces make it easy to keep a game close wherever you go.', highlights: ['Magnetic pieces', 'Carry-on friendly', 'Made for small spaces'] },
  { id: 6, name: 'Walnut Heirloom Set', category: 'Gifts for Chess Players', art: 'gift', badge: 'Premium choice', price: '$249.00', audience: 'Gift-worthy', summary: 'A display-worthy centerpiece for the player who has the basics.', description: 'Deep walnut tones and a considered silhouette turn a game set into a lasting object.', highlights: ['Hand-finished walnut board', 'Weighted felted pieces', 'Designed to stay on display'] },
  { id: 7, name: 'How to Win at Chess', category: 'Books & Learning', art: 'book', image: '/Chessweb/product-images/how-to-win-at-chess-cover.jpg', gallery: ['/Chessweb/product-images/how-to-win-at-chess-cover.jpg', '/Chessweb/product-images/how-to-win-at-chess-interior.jpg', '/Chessweb/product-images/how-to-win-at-chess.jpg'], badge: 'Best for beginners', price: '$20.10', audience: '0–1300 Elo', summary: 'Levy Rozman’s practical guide to openings, tactics, strategy, and endings.', description: 'Written by International Master Levy Rozman, this approachable hardcover guide builds strong fundamentals with more than 500 instructional illustrations.', highlights: ['Hardcover, 272 pages', 'Beginner to intermediate level', 'Published by Ten Speed Press in 2023'], amazonUrl: 'https://www.amazon.com/How-Win-Chess-Ultimate-Beginners/dp/1984862073?crid=MCW1I37PKJC4&dib=eyJ2IjoiMSJ9.bbFP9ZZCWguQy7DW9IhhGwXVMFfKE05vmJXxNeJNBEbgLt8SorBQyPoKXywIAAb16pn_TyI4xoPOPnEOrRZ4w6jWUcH7Bs4lv6lsa-ZOcV46u2MX8PvWTH-HUR8MeLLXM8ISf2PHRjT4jaQKoPS7kGr0bFGoLYhFrqF5knrW54K4mZODIk4sw-H7blHX0G5fheGV3dqif7Lghje0egneyPXqFd027diRDK3Pc_tidsA204JsHzntBu-eug28u5Eo_pbPvjBokLCRm7oNWYGkNGFVPb_fRg6-ZYLROHgBrU4.M5dOTgz0YvY0618PEIUbanDoR12LG1WerKUcZ4wB6RE&dib_tag=se&keywords=chess&qid=1796730468&sprefix=%2Caps%2C955&sr=8-12-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9tdGY&psc=1&linkCode=ll2&tag=aqhou20-20&linkId=29a22151b69538a7e2fd0959ee0c28ac&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl' }
];

const categories = ['All products', 'Chess Sets', 'Chess Boards', 'Chess Clocks', 'Books & Learning', 'Travel Chess', 'Gifts for Chess Players'];
let activeCategory = 'All products';
let searchTerm = '';
let sortOrder = 'featured';
const app = document.querySelector('#app');
const money = (value) => Number(value.replace(/[^0-9.]/g, ''));
const amazonUrl = (product) => product.amazonUrl || amazonDefault;

function logo() {
  return `<a class="brand" href="#top" aria-label="Chess Curated home"><span class="brand-symbol">♞</span><span class="brand-name">CHESS <b>CURATED</b></span></a>`;
}

function productVisual(product, modal = false) {
  return `<div class="product-visual ${product.art} ${modal ? 'modal-visual' : ''}">${product.image ? `<img class="cover-image" src="${product.image}" alt="${product.name} cover" />` : ''}<span class="visual-mark" aria-hidden="true"></span><span class="badge">${product.badge}</span></div>`;
}

function galleryThumbs(product) {
  const images = product.gallery || (product.image ? [product.image] : []);
  if (images.length < 2) return '';
  return `<div class="modal-gallery" aria-label="Product images">${images.map((image, index) => `<button class="gallery-thumb ${index === 0 ? 'active' : ''}" data-src="${image}" aria-label="View product image ${index + 1}"><img src="${image}" alt="${product.name} image ${index + 1}" /></button>`).join('')}</div>`;
}

function card(product) {
  return `<article class="product-card"><button class="quick-view" data-product="${product.id}" aria-label="Quick view ${product.name}">+</button>${productVisual(product)}<div class="card-copy"><div class="card-topline"><span>${product.category}</span><span>${product.audience}</span></div><h2>${product.name}</h2><p>${product.summary}</p><div class="card-bottom"><strong>${product.price}</strong><a href="${amazonUrl(product)}" target="_blank" rel="sponsored noopener">View on Amazon <span>↗</span></a></div></div></article>`;
}

function filteredProducts() {
  const query = searchTerm.trim().toLowerCase();
  const result = products.filter((product) => {
    const categoryMatch = activeCategory === 'All products' || product.category === activeCategory;
    const searchMatch = !query || [product.name, product.category, product.audience, product.summary].join(' ').toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });
  if (sortOrder === 'price-low') result.sort((a, b) => money(a.price) - money(b.price));
  if (sortOrder === 'price-high') result.sort((a, b) => money(b.price) - money(a.price));
  return result;
}

function renderProducts() {
  const result = filteredProducts();
  const grid = document.querySelector('#product-grid');
  if (!grid) return;
  grid.innerHTML = result.length ? result.map(card).join('') : '<div class="empty-state">No products found. Try another search.</div>';
  grid.querySelectorAll('.quick-view').forEach((button) => button.addEventListener('click', () => openModal(Number(button.dataset.product))));
  grid.querySelectorAll('.product-card').forEach((productCardElement) => productCardElement.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    openModal(Number(productCardElement.querySelector('.quick-view').dataset.product));
  }));
  const count = document.querySelector('#result-count');
  if (count) count.textContent = `${result.length} ${result.length === 1 ? 'item' : 'items'}`;
}

function openModal(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const overlay = document.createElement('div');
  overlay.className = 'modal-backdrop';
  overlay.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" aria-label="Close">×</button><div class="modal-media">${productVisual(product, true)}${galleryThumbs(product)}</div><div class="modal-copy"><span class="modal-kicker">${product.category} / ${product.badge}</span><h2 id="modal-title">${product.name}</h2><p>${product.description}</p><ul>${product.highlights.map((item) => `<li>${item}</li>`).join('')}</ul><a class="modal-buy" href="${amazonUrl(product)}" target="_blank" rel="sponsored noopener">View on Amazon <span>↗</span></a></div></section>`;
  const close = () => overlay.remove();
  overlay.addEventListener('click', (event) => { if (event.target === overlay) close(); });
  overlay.querySelector('.modal-close').addEventListener('click', close);
  const modalImage = overlay.querySelector('.modal-visual .cover-image');
  overlay.querySelectorAll('.gallery-thumb').forEach((thumb) => thumb.addEventListener('click', () => {
    if (modalImage) modalImage.src = thumb.dataset.src;
    overlay.querySelectorAll('.gallery-thumb').forEach((item) => item.classList.toggle('active', item === thumb));
  }));
  document.body.appendChild(overlay);
}

function render() {
  app.innerHTML = `<div class="shop-shell" id="top"><div class="notice">SELECTED CHESS GEAR <span>·</span> SIMPLE CHOICES FOR BETTER GAMES</div><header class="shop-header">${logo()}<label class="search"><span>⌕</span><input id="search-input" type="search" placeholder="Search the collection" aria-label="Search products" /></label><div class="header-actions"><button class="header-link" type="button">Wishlist <span>0</span></button><button class="menu-trigger" type="button" aria-label="Menu">☰</button></div></header><nav class="category-bar" aria-label="Categories">${categories.map((category) => `<button class="category-chip ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>`).join('')}</nav><main class="catalogue"><div class="catalogue-head"><div><span class="section-index">01 / COLLECTION</span><h1>Chess gear, <i>edited.</i></h1></div><div class="catalogue-meta"><span id="result-count">7 items</span><select id="sort-select" aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div></div><div class="catalogue-rule"></div><div class="product-grid" id="product-grid"></div></main><footer class="shop-footer">${logo()}<span>© 2026 Chess Curated</span></footer></div>`;
  renderProducts();
  document.querySelector('#search-input').addEventListener('input', (event) => { searchTerm = event.target.value; renderProducts(); });
  document.querySelector('#sort-select').addEventListener('change', (event) => { sortOrder = event.target.value; renderProducts(); });
  document.querySelectorAll('.category-chip').forEach((button) => button.addEventListener('click', () => { activeCategory = button.dataset.category; document.querySelectorAll('.category-chip').forEach((item) => item.classList.toggle('active', item === button)); renderProducts(); }));
}

render();
