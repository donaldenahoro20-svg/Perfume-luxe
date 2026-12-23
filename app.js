
/* ============================================================
   VELVET & GOLD — FRONTEND APPLICATION
   All data below is DEMONSTRATION DATA stored in localStorage.
   Future integration: replace localStorage calls with Supabase.
   ============================================================ */

/* ------------------------------------------------------------
   1. DEMONSTRATION DATA
   ------------------------------------------------------------ */
const CATEGORIES = [
  { id: "electronics", name: "Women's Perfumes", icon: "sparkles", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80" },
  { id: "fashion", name: "Men's Perfumes", icon: "shirt", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&q=80" },
  { id: "phones", name: "Unisex Fragrances", icon: "gem", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&q=80" },
  { id: "home", name: "Oud & Arabian", icon: "flame", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80" },
  { id: "beauty", name: "Body Sprays & Mists", icon: "spray-can", image: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=400&q=80" },
  { id: "food", name: "Gift Sets", icon: "gift", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80" },
  { id: "health", name: "Floral Scents", icon: "flower-2", image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&q=80" },
  { id: "computers", name: "Woody Scents", icon: "trees", image: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=400&q=80" },
  { id: "sports", name: "Fresh & Citrus", icon: "citrus", image: "https://images.unsplash.com/photo-1595425964272-fc617fa7d8c9?w=400&q=80" },
  { id: "building", name: "Sweet & Vanilla", icon: "candy", image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&q=80" },
  { id: "auto", name: "Luxury Collection", icon: "crown", image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&q=80" },
  { id: "agriculture", name: "Discovery Sets", icon: "package-open", image: "https://images.unsplash.com/photo-1615634376658-c80abf877da6?w=400&q=80" }
];

const scentS = [
  'Floral','Woody','Oud','Citrus','Vanilla','Musk','Amber','Fresh','Sweet','Spicy','Powdery','Fruity'
];

const SELLERS = [
  { id: "s1", name: "Signature Collection", location: "Floral", category: "Women's Perfumes", rating: 4.8, logo: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&q=80", banner: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200&q=80", description: "Elegant everyday signatures with soft floral and musk notes.", phone: "08000000000", email: "hello@velvetandgold.ng" },
  { id: "s2", name: "Noir Collection", location: "Woody", category: "Men's Perfumes", rating: 4.7, logo: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=200&q=80", banner: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200&q=80", description: "Bold, confident scents for work, evenings and occasions.", phone: "08000000000", email: "hello@velvetandgold.ng" },
  { id: "s3", name: "Arabian Oud Collection", location: "Oud", category: "Oud & Arabian", rating: 4.9, logo: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=200&q=80", banner: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200&q=80", description: "Rich oud, amber and spice blends with long-lasting projection.", phone: "08000000000", email: "hello@velvetandgold.ng" },
  { id: "s4", name: "Golden Hour Collection", location: "Amber", category: "Luxury Collection", rating: 4.8, logo: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=200&q=80", banner: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=1200&q=80", description: "Warm, radiant fragrances that feel dressed-up and memorable.", phone: "08000000000", email: "hello@velvetandgold.ng" },
  { id: "s5", name: "Fresh Mist Collection", location: "Fresh", category: "Body Sprays & Mists", rating: 4.6, logo: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=200&q=80", banner: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=1200&q=80", description: "Light body sprays and mists for daily freshness.", phone: "08000000000", email: "hello@velvetandgold.ng" },
  { id: "s6", name: "Gift Atelier", location: "Sweet", category: "Gift Sets", rating: 4.9, logo: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80", banner: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=80", description: "Curated perfume gift sets, ready to give.", phone: "08000000000", email: "hello@velvetandgold.ng" }
];

const PRODUCTS = [
  { id: 1, name: 'Velvet Rose Eau de Parfum 100ml', category: 'electronics', price: 28500, discount: 15, rating: 4.8, collection: 's1', lga: 'Floral', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80', stock: 24, flash: true, sponsored: true, desc: 'Romantic rose, peony and soft musk in a long-lasting 100ml bottle.' },
  { id: 2, name: 'Midnight Oud Intense 100ml', category: 'home', price: 42000, discount: 20, rating: 4.9, collection: 's3', lga: 'Oud', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&q=80', stock: 18, flash: true, sponsored: true, desc: 'Deep oud, amber and warm spice with powerful projection.' },
  { id: 3, name: 'Golden Amber Elixir 75ml', category: 'auto', price: 36500, discount: 10, rating: 4.7, collection: 's4', lga: 'Amber', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&q=80', stock: 15, flash: false, sponsored: true, desc: 'Warm amber, vanilla and sandalwood for evenings and occasions.' },
  { id: 4, name: 'Noir Homme Eau de Toilette 100ml', category: 'fashion', price: 32000, discount: 12, rating: 4.6, collection: 's2', lga: 'Woody', image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&q=80', stock: 22, flash: true, sponsored: false, desc: 'Bergamot, cedarwood and leather — clean, bold and confident.' },
  { id: 5, name: 'Citrus Bloom Body Mist 250ml', category: 'beauty', price: 9500, discount: 25, rating: 4.5, collection: 's5', lga: 'Citrus', image: 'https://images.unsplash.com/photo-1595425964272-fc617fa7d8c9?w=500&q=80', stock: 60, flash: true, sponsored: false, desc: 'Bright citrus and white flowers in a refreshing daily body mist.' },
  { id: 6, name: 'Vanilla Silk Perfume 50ml', category: 'building', price: 21000, discount: 18, rating: 4.8, collection: 's1', lga: 'Vanilla', image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&q=80', stock: 30, flash: false, sponsored: true, desc: 'Creamy vanilla, tonka and soft musk with a cosy dry-down.' },
  { id: 7, name: 'Royal Musk Oil 12ml', category: 'phones', price: 14500, discount: 8, rating: 4.7, collection: 's3', lga: 'Musk', image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=500&q=80', stock: 45, flash: false, sponsored: false, desc: 'Concentrated perfume oil — a little goes a long way.' },
  { id: 8, name: 'Petal Whisper Eau de Parfum 75ml', category: 'health', price: 24500, discount: 15, rating: 4.6, collection: 's1', lga: 'Floral', image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=500&q=80', stock: 26, flash: true, sponsored: false, desc: 'Jasmine, lily and powdery musk for a soft feminine trail.' },
  { id: 9, name: 'Luxury Perfume Gift Set', category: 'food', price: 48000, discount: 20, rating: 4.9, collection: 's6', lga: 'Sweet', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&q=80', stock: 12, flash: true, sponsored: true, desc: 'A ready-to-gift set with perfume, body lotion and travel spray.' },
  { id: 10, name: 'Saffron Nights Arabian Perfume 100ml', category: 'home', price: 45500, discount: 15, rating: 4.9, collection: 's3', lga: 'Spicy', image: 'https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=500&q=80', stock: 14, flash: false, sponsored: true, desc: 'Saffron, rose and oud in a rich Arabian-style blend.' },
  { id: 11, name: 'Fresh Linen Body Spray 200ml', category: 'beauty', price: 7500, discount: 10, rating: 4.4, collection: 's5', lga: 'Fresh', image: 'https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=500&q=80', stock: 80, flash: true, sponsored: false, desc: 'Clean, fresh everyday spray for school, work and errands.' },
  { id: 12, name: 'Cedar & Sage Cologne 100ml', category: 'computers', price: 27500, discount: 12, rating: 4.6, collection: 's2', lga: 'Woody', image: 'https://images.unsplash.com/photo-1615634376658-c80abf877da6?w=500&q=80', stock: 20, flash: false, sponsored: false, desc: 'Herbal sage and dry cedar — understated and masculine.' },
  { id: 13, name: 'Blush Peony Perfume 50ml', category: 'electronics', price: 19800, discount: 22, rating: 4.7, collection: 's1', lga: 'Fruity', image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500&q=80', stock: 28, flash: true, sponsored: false, desc: 'Peony, pear and soft musk with a pretty blush finish.' },
  { id: 14, name: 'Amber Oud Discovery Set (6 x 5ml)', category: 'agriculture', price: 16500, discount: 10, rating: 4.8, collection: 's6', lga: 'Oud', image: 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=500&q=80', stock: 35, flash: false, sponsored: true, desc: 'Try six best-selling oud and amber scents before you commit.' },
  { id: 15, name: 'Golden Hour Shimmer Mist 150ml', category: 'auto', price: 13500, discount: 15, rating: 4.5, collection: 's4', lga: 'Sweet', image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=500&q=80', stock: 40, flash: true, sponsored: false, desc: 'Warm vanilla shimmer mist for glowing skin and evenings out.' },
  { id: 16, name: 'Ocean Breeze Unisex Perfume 100ml', category: 'sports', price: 23000, discount: 18, rating: 4.5, collection: 's5', lga: 'Fresh', image: 'https://images.unsplash.com/photo-1595425964272-fc617fa7d8c9?w=500&q=80', stock: 25, flash: false, sponsored: false, desc: 'Sea salt, bergamot and driftwood — fresh for him or her.' },
  { id: 17, name: 'Smoky Leather Eau de Parfum 75ml', category: 'fashion', price: 39000, discount: 10, rating: 4.7, collection: 's2', lga: 'Woody', image: 'https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=500&q=80', stock: 16, flash: false, sponsored: true, desc: 'Leather, tobacco leaf and amber for a bold signature.' },
  { id: 18, name: 'Honey Vanilla Body Mist 250ml', category: 'building', price: 8900, discount: 20, rating: 4.6, collection: 's5', lga: 'Vanilla', image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&q=80', stock: 55, flash: true, sponsored: false, desc: 'Sweet honey and vanilla mist that layers beautifully.' },
  { id: 19, name: 'Imperial Oud Royale 100ml', category: 'auto', price: 65000, discount: 8, rating: 4.9, collection: 's3', lga: 'Oud', image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500&q=80', stock: 8, flash: false, sponsored: true, desc: 'Our most luxurious oud blend, presented in a gift-ready box.' },
  { id: 20, name: 'Rosewater Musk Oil 12ml', category: 'health', price: 12500, discount: 12, rating: 4.6, collection: 's1', lga: 'Powdery', image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=500&q=80', stock: 50, flash: false, sponsored: false, desc: 'Soft rosewater and clean musk in a roll-on perfume oil.' },
  { id: 21, name: 'Tropical Mango Body Spray 200ml', category: 'sports', price: 7200, discount: 15, rating: 4.4, collection: 's5', lga: 'Fruity', image: 'https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=500&q=80', stock: 70, flash: true, sponsored: false, desc: 'Juicy mango and coconut for a sunny, playful scent.' },
  { id: 22, name: 'His & Hers Gift Duo', category: 'food', price: 52000, discount: 18, rating: 4.8, collection: 's6', lga: 'Amber', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&q=80', stock: 10, flash: false, sponsored: true, desc: 'Two matching fragrances, boxed together for couples.' },
  { id: 23, name: 'Sandalwood Serenity Perfume 75ml', category: 'computers', price: 29500, discount: 14, rating: 4.7, collection: 's4', lga: 'Woody', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&q=80', stock: 19, flash: true, sponsored: false, desc: 'Creamy sandalwood and iris — calm, smooth and elegant.' },
  { id: 24, name: 'Velvet Noir Travel Spray 15ml', category: 'phones', price: 9800, discount: 10, rating: 4.5, collection: 's2', lga: 'Spicy', image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&q=80', stock: 65, flash: false, sponsored: false, desc: 'Pocket-size travel spray for bags, cars and touch-ups.' }
];

const HERO_SLIDES = [
  { image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1600&q=80', headline: 'Signature Scents, Delivered to You', desc: 'Shop long-lasting perfumes, oud blends, body mists and gift sets — order in minutes, pay on delivery.', btn1: 'Shop Perfumes', btn2: 'Explore Categories' },
  { image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1600&q=80', headline: 'Arabian Oud Collection', desc: 'Rich oud, amber and saffron blends with serious staying power.', btn1: 'Shop Oud', btn2: 'View Deals' },
  { image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1600&q=80', headline: 'Gift Sets They Will Love', desc: 'Ready-to-give perfume sets for birthdays, weddings and thank-yous.', btn1: 'Shop Gift Sets', btn2: 'See Offers' }
];

const PROMO_BANNERS = [
  { title: "Women's Perfumes", desc: 'Floral, sweet & elegant', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80', cat: 'electronics' },
  { title: "Men's Perfumes", desc: 'Bold woody signatures', image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80', cat: 'fashion' },
  { title: 'Oud & Arabian', desc: 'Rich, long-lasting blends', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80', cat: 'home' },
  { title: 'Weekend Offers', desc: 'Flash sale live now', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80', cat: 'food' }
];

/* ------------------------------------------------------------
   2. STATE (localStorage persistence)
   ------------------------------------------------------------ */
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('velvetgold_' + key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('velvetgold_' + key, JSON.stringify(value)); } catch {}
  }
};

let cart = store.get('cart', []);
let wishlist = store.get('wishlist', []);
let currentProduct = null;
let shopPage = 1;
const SHOP_PAGE_SIZE = 12;

/* ------------------------------------------------------------
   3. UTILITY FUNCTIONS
   ------------------------------------------------------------ */
function formatNaira(n) {
  return '₦' + Number(n).toLocaleString('en-NG');
}
function finalPrice(p) {
  return Math.round(p.price * (1 - (p.discount || 0) / 100));
}
function getCollection(id) {
  return SELLERS.find(s => s.id === id) || SELLERS[0];
}
function getCategoryName(id) {
  const c = CATEGORIES.find(c => c.id === id);
  return c ? c.name : id;
}
function toast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast ' + (type === 'success' ? 'success' : type === 'error' ? 'error' : '');
  const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info';
  el.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4"></i><span>${msg}</span>`;
  container.appendChild(el);
  lucide.createIcons();
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 2800);
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function togglePassword(id, btn) {
  const input = document.getElementById(id);
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i data-lucide="eye-off" class="w-4 h-4"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i data-lucide="eye" class="w-4 h-4"></i>';
  }
  lucide.createIcons();
}

/* Password strength meter (sign up) */
function updatePasswordStrength(val) {
  const fill = document.getElementById('pw-strength-fill');
  const hint = document.getElementById('pw-hint');
  if (!fill) return;
  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 10) score++;
  if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
  if (/\d/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const pct = Math.min(100, score * 20);
  fill.style.width = pct + '%';
  if (score <= 1) { fill.style.background = '#dc2626'; hint.textContent = 'Weak password — add more characters.'; }
  else if (score === 2) { fill.style.background = '#f59e0b'; hint.textContent = 'Fair password — mix letters and numbers.'; }
  else if (score === 3) { fill.style.background = '#eab308'; hint.textContent = 'Good password — add symbols for more strength.'; }
  else if (score === 4) { fill.style.background = '#c9a227'; hint.textContent = 'Strong password 👍'; }
  else { fill.style.background = '#a83267'; hint.textContent = 'Excellent password 🔒'; }
}

/* ------------------------------------------------------------
   4. PAGE NAVIGATION
   ------------------------------------------------------------ */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();

  if (page === 'shop') { renderShop(); }
  if (page === 'collection-dashboard') { renderCollectionDashboard(); }
  if (page === 'admin-dashboard') { renderAdminDashboard(); }
  if (page === 'signin' || page === 'signup') {
    // Re-trigger logo shine / animation on each open
    const shell = target.querySelector('.auth-shell');
    if (shell) {
      shell.style.animation = 'none';
      void shell.offsetWidth; // reflow
      shell.style.animation = '';
    }
    lucide.createIcons();
  }
}

function closeMobileMenu() {
  document.getElementById('mobile-drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('open');
}

/* ------------------------------------------------------------
   5. HERO CAROUSEL
   ------------------------------------------------------------ */
let heroIndex = 0;
let heroTimer = null;

function renderHero() {
  const wrap = document.getElementById('hero-carousel');
  wrap.innerHTML = HERO_SLIDES.map((s, i) => `
    <div class="hero-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      <img src="${s.image}" alt="${s.headline}" class="hero-img" onerror="this.src='https://placehold.co/1600x600/e5e7eb/6b7280?text=VELVET & GOLD+MARKET'">
      <div class="hero-content w-full max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div class="max-w-xl">
          <h1 class="text-3xl md:text-5xl font-extrabold text-white leading-tight">${s.headline}</h1>
          <p class="text-white/90 mt-4 text-sm md:text-lg">${s.desc}</p>
          <div class="flex flex-wrap gap-3 mt-6">
            <button onclick="showPage('shop')" class="btn-primary !bg-white !text-green-900 hover:!bg-green-50 font-bold">${s.btn1}</button>
            <button onclick="showPage('home');document.getElementById('popular-categories').scrollIntoView({behavior:'smooth'})" class="btn-outline !bg-transparent !text-white !border-white hover:!bg-white/10">${s.btn2}</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  const indWrap = document.getElementById('hero-indicators');
  indWrap.innerHTML = HERO_SLIDES.map((_, i) =>
    `<button onclick="goToHero(${i})" class="w-2.5 h-2.5 rounded-full transition-all ${i === 0 ? 'bg-white w-6' : 'bg-white/50'}" aria-label="Slide ${i+1}"></button>`
  ).join('');

  startHeroTimer();
}
function goToHero(i) {
  heroIndex = i;
  updateHero();
  startHeroTimer();
}
function nextHero() { heroIndex = (heroIndex + 1) % HERO_SLIDES.length; updateHero(); startHeroTimer(); }
function prevHero() { heroIndex = (heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length; updateHero(); startHeroTimer(); }
function updateHero() {
  document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === heroIndex));
  document.querySelectorAll('#hero-indicators button').forEach((b, i) => {
    b.className = 'w-2.5 h-2.5 rounded-full transition-all ' + (i === heroIndex ? 'bg-white w-6' : 'bg-white/50');
  });
}
function startHeroTimer() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => { heroIndex = (heroIndex + 1) % HERO_SLIDES.length; updateHero(); }, 5000);
}

/* ------------------------------------------------------------
   6. PRODUCT CARD TEMPLATE
   ------------------------------------------------------------ */
function productCard(p, opts = {}) {
  const fp = finalPrice(p);
  const collection = getCollection(p.collection);
  return `
    <div class="product-card" data-product-id="${p.id}">
      <div class="product-img-wrap cursor-pointer" onclick="viewProduct(${p.id})">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500/e5e7eb/6b7280?text=${encodeURIComponent(p.name.slice(0,20))}'">
        ${p.discount ? `<span class="badge-discount">-${p.discount}%</span>` : ''}
        ${p.sponsored && opts.sponsored ? `<span class="badge-sponsored">SPONSORED</span>` : ''}
      </div>
      <div class="p-3 flex flex-col flex-1">
        <div class="text-[11px] text-gray-400 font-medium">${collection.name}</div>
        <h3 class="text-sm font-semibold mt-0.5 line-clamp-2 leading-snug cursor-pointer hover:text-green-700" onclick="viewProduct(${p.id})">${p.name}</h3>
        <div class="flex items-center gap-1 mt-1.5">
          <i data-lucide="star" class="w-3.5 h-3.5 text-yellow-500 fill-yellow-500"></i>
          <span class="text-xs text-gray-600 font-medium">${p.rating}</span>
          <span class="text-[11px] text-gray-400">• ${p.lga}</span>
        </div>
        <div class="mt-2 flex items-end gap-2">
          <span class="text-base font-bold brand-text">${formatNaira(fp)}</span>
          ${p.discount ? `<span class="text-xs text-gray-400 line-through">${formatNaira(p.price)}</span>` : ''}
        </div>
        <div class="text-[11px] mt-1 ${p.stock > 0 ? 'text-green-600' : 'text-red-500'} font-medium">
          ${p.stock > 0 ? `In stock (${p.stock})` : 'Out of stock'}
        </div>
        <div class="mt-3 flex gap-2">
          <button onclick="addToCart(${p.id})" class="btn-primary flex-1 !text-xs !py-2" ${p.stock === 0 ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>
            <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i> Add to Cart
          </button>
          <button onclick="toggleWishlist(${p.id})" class="btn-ghost !p-2 border border-gray-200 rounded-lg" aria-label="Wishlist">
            <i data-lucide="heart" class="w-4 h-4 ${wishlist.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ------------------------------------------------------------
   7. HOMEPAGE SECTIONS RENDER
   ------------------------------------------------------------ */
function renderHomeSections() {
  document.getElementById('promo-banners').innerHTML = PROMO_BANNERS.map(b => `
    <div onclick="filterByCategory('${b.cat}')" class="relative rounded-xl overflow-hidden cursor-pointer group h-44 sm:h-52">
      <img src="${b.image}" alt="${b.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='https://placehold.co/600x400/e5e7eb/6b7280?text=${encodeURIComponent(b.title)}'">
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div class="absolute bottom-4 left-4 text-white">
        <div class="font-bold text-lg">${b.title}</div>
        <div class="text-xs opacity-90">${b.desc}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('category-grid').innerHTML = CATEGORIES.map(c => `
    <div onclick="filterByCategory('${c.id}')" class="card overflow-hidden cursor-pointer hover:shadow-md transition group">
      <div class="aspect-[4/3] overflow-hidden bg-gray-100">
        <img src="${c.image}" alt="${c.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.src='https://placehold.co/400x300/e5e7eb/6b7280?text=${encodeURIComponent(c.name)}'">
      </div>
      <div class="p-3 text-center">
        <div class="text-xs sm:text-sm font-semibold leading-tight">${c.name}</div>
      </div>
    </div>
  `).join('');

  const flash = PRODUCTS.filter(p => p.flash).slice(0, 4);
  document.getElementById('flash-sales-grid').innerHTML = flash.map(p => productCard(p)).join('');

  document.getElementById('featured-grid').innerHTML = PRODUCTS.slice(0, 4).map(p => productCard(p)).join('');

  document.getElementById('trending-grid').innerHTML = PRODUCTS.slice(4, 8).map(p => productCard(p)).join('');

  document.getElementById('featured-collections-grid').innerHTML = SELLERS.slice(0, 6).map(s => `
    <div class="card p-5 flex flex-col sm:flex-row gap-4 items-start">
      <img src="${s.logo}" alt="${s.name}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-gray-200" onerror="this.src='https://placehold.co/100x100/e5e7eb/6b7280?text=${encodeURIComponent(s.name[0])}'">
      <div class="flex-1 min-w-0">
        <h3 class="font-bold text-sm">${s.name}</h3>
        <div class="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
          <i data-lucide="map-pin" class="w-3 h-3"></i> ${s.location}
        </div>
        <div class="text-xs text-gray-500 mt-1">${s.category}</div>
        <div class="flex items-center gap-1 mt-1">
          <i data-lucide="star" class="w-3.5 h-3.5 text-yellow-500 fill-yellow-500"></i>
          <span class="text-xs font-semibold">${s.rating}</span>
        </div>
        <button onclick="viewStorefront('${s.id}')" class="btn-outline !text-xs !py-1.5 !px-3 mt-3">View Store</button>
      </div>
    </div>
  `).join('');

  document.getElementById('lga-grid').innerHTML = scentS.map(lga => `
    <button onclick="filterByscent('${lga}')" class="card p-3 text-center hover:border-green-600 hover:shadow-sm transition">
      <i data-lucide="map-pin" class="w-4 h-4 mx-auto brand-text"></i>
      <div class="text-[11px] font-semibold mt-1 leading-tight">${lga}</div>
    </button>
  `).join('');

  document.getElementById('recent-grid').innerHTML = PRODUCTS.slice(-4).reverse().map(p => productCard(p)).join('');

  const sponsored = PRODUCTS.filter(p => p.sponsored).slice(0, 4);
  document.getElementById('sponsored-grid').innerHTML = sponsored.map(p => productCard(p, { sponsored: true })).join('');

  lucide.createIcons();
}

/* ------------------------------------------------------------
   8. FLASH SALE COUNTDOWN
   ------------------------------------------------------------ */
function startFlashCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 8, 0, 0, 0);
  function tick() {
    const diff = Math.max(0, end - new Date());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const eh = document.getElementById('flash-h');
    if (!eh) return;
    eh.textContent = pad(h);
    document.getElementById('flash-m').textContent = pad(m);
    document.getElementById('flash-s').textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);
}

/* ------------------------------------------------------------
   9. CART FUNCTIONALITY
   ------------------------------------------------------------ */
function addToCart(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p || p.stock === 0) { toast('Product is out of stock', 'error'); return; }
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  store.set('cart', cart);
  updateCartUI();
  toast(`${p.name} added to cart`, 'success');
}
function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  store.set('cart', cart);
  updateCartUI();
}
function updateQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(productId); return; }
  store.set('cart', cart);
  updateCartUI();
}
function clearCart() {
  cart = [];
  store.set('cart', cart);
  updateCartUI();
  toast('Cart cleared');
}
function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-count-label').textContent = `(${count} items)`;

  const itemsEl = document.getElementById('cart-items');
  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="text-center py-16">
        <i data-lucide="shopping-cart" class="w-12 h-12 mx-auto text-gray-300"></i>
        <p class="mt-3 text-sm text-gray-500 font-medium">Your cart is empty</p>
        <button onclick="closeCart();showPage('shop')" class="btn-outline mt-4 text-xs">Start Shopping</button>
      </div>`;
  } else {
    itemsEl.innerHTML = cart.map(c => {
      const p = PRODUCTS.find(x => x.id === c.id);
      if (!p) return '';
      const fp = finalPrice(p);
      return `
        <div class="flex gap-3 border border-gray-200 rounded-lg p-2">
          <img src="${p.image}" alt="${p.name}" class="w-16 h-16 rounded object-cover flex-shrink-0" onerror="this.src='https://placehold.co/100x100/e5e7eb/6b7280?text=Item'">
          <div class="flex-1 min-w-0">
            <div class="text-xs font-semibold line-clamp-2">${p.name}</div>
            <div class="text-sm font-bold brand-text mt-1">${formatNaira(fp)}</div>
            <div class="flex items-center gap-2 mt-1.5">
              <button onclick="updateQty(${p.id},-1)" class="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100">−</button>
              <span class="text-xs font-semibold w-5 text-center">${c.qty}</span>
              <button onclick="updateQty(${p.id},1)" class="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100">+</button>
              <button onclick="removeFromCart(${p.id})" class="ml-auto text-red-500 hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  const subtotal = cart.reduce((s, c) => {
    const p = PRODUCTS.find(x => x.id === c.id);
    return s + (p ? finalPrice(p) * c.qty : 0);
  }, 0);
  document.getElementById('cart-subtotal').textContent = formatNaira(subtotal);
  lucide.createIcons();
}
function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('drawer-overlay').classList.add('open');
}
function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('open');
}
function checkoutDemo() {
  if (cart.length === 0) { toast('Your cart is empty', 'error'); return; }
  toast('Checkout is a frontend demo. Payments will be integrated with Supabase.', 'info');
  closeCart();
}

/* ------------------------------------------------------------
   10. WISHLIST
   ------------------------------------------------------------ */
function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
    toast('Removed from wishlist');
  } else {
    wishlist.push(productId);
    toast('Added to wishlist', 'success');
  }
  store.set('wishlist', wishlist);
  renderHomeSections();
  if (document.getElementById('page-shop').classList.contains('active')) renderShop();
}

/* ------------------------------------------------------------
   11. CATEGORY / scent FILTER SHORTCUTS
   ------------------------------------------------------------ */
function filterByCategory(catId) {
  showPage('shop');
  setTimeout(() => {
    document.getElementById('filter-category').value = catId;
    applyFilters();
  }, 100);
}
function filterByscent(lga) {
  showPage('shop');
  setTimeout(() => {
    document.getElementById('filter-lga').value = lga;
    applyFilters();
  }, 100);
}

/* ------------------------------------------------------------
   12. SHOP / FILTERING / SORTING
   ------------------------------------------------------------ */
function populateShopSelects() {
  const catSel = document.getElementById('filter-category');
  catSel.innerHTML = '<option value="">All Categories</option>' + CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  const lgaSel = document.getElementById('filter-lga');
  lgaSel.innerHTML = '<option value="">All Scents</option>' + scentS.map(l => `<option value="${l}">${l}</option>`).join('');
}
function getFilteredProducts() {
  const search = (document.getElementById('filter-search').value || '').toLowerCase();
  const cat = document.getElementById('filter-category').value;
  const lga = document.getElementById('filter-lga').value;
  const min = parseFloat(document.getElementById('filter-min').value) || 0;
  const max = parseFloat(document.getElementById('filter-max').value) || Infinity;
  const sort = document.getElementById('shop-sort').value;

  let list = PRODUCTS.filter(p => {
    if (search && !p.name.toLowerCase().includes(search) && !getCollection(p.collection).name.toLowerCase().includes(search)) return false;
    if (cat && p.category !== cat) return false;
    if (lga && p.lga !== lga) return false;
    const fp = finalPrice(p);
    if (fp < min || fp > max) return false;
    return true;
  });

  if (sort === 'price-asc') list.sort((a, b) => finalPrice(a) - finalPrice(b));
  else if (sort === 'price-desc') list.sort((a, b) => finalPrice(b) - finalPrice(a));
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (sort === 'discount') list.sort((a, b) => b.discount - a.discount);

  return list;
}
function applyFilters() {
  shopPage = 1;
  renderShop();
}
function resetFilters() {
  document.getElementById('filter-search').value = '';
  document.getElementById('filter-category').value = '';
  document.getElementById('filter-lga').value = '';
  document.getElementById('filter-min').value = '';
  document.getElementById('filter-max').value = '';
  document.getElementById('shop-sort').value = 'default';
  shopPage = 1;
  renderShop();
}
function renderShop() {
  const list = getFilteredProducts();
  const shown = list.slice(0, shopPage * SHOP_PAGE_SIZE);
  const grid = document.getElementById('shop-grid');
  const empty = document.getElementById('shop-empty');
  const label = document.getElementById('shop-result-label');
  const countEl = document.getElementById('shop-count');

  if (countEl) countEl.textContent = list.length;
  label.textContent = list.length === PRODUCTS.length ? 'Showing all products' : `Showing ${shown.length} of ${list.length} products`;

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    grid.innerHTML = shown.map(p => productCard(p)).join('');
  }

  const loadMore = document.getElementById('load-more-btn');
  if (loadMore) loadMore.style.display = shown.length < list.length ? 'inline-flex' : 'none';
  lucide.createIcons();
}
function loadMoreProducts() {
  shopPage += 1;
  renderShop();
}

/* ------------------------------------------------------------
   13. PRODUCT DETAILS
   ------------------------------------------------------------ */
function viewProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  const collection = getCollection(p.collection);
  const fp = finalPrice(p);
  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);

  document.getElementById('product-detail-content').innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <div class="rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
          <img id="pd-main-img" src="${p.image}" alt="${p.name}" class="w-full aspect-square object-cover" onerror="this.src='https://placehold.co/600x600/e5e7eb/6b7280?text=Product'">
        </div>
        <div class="grid grid-cols-4 gap-2 mt-3">
          ${[p.image, p.image, p.image, p.image].map((img, i) => `
            <button onclick="swapMainImage('${img}')" class="rounded-lg overflow-hidden border-2 ${i===0?'border-green-700':'border-gray-200'} aspect-square">
              <img src="${img}" alt="thumb" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/150x150/e5e7eb/6b7280?text=Img'">
            </button>`).join('')}
        </div>
      </div>
      <div>
        <div class="flex items-center gap-2 text-xs text-gray-500 mb-2">
          <span class="font-medium brand-text">${getCategoryName(p.category)}</span>
          <span>•</span>
          <span>${p.lga}</span>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold leading-tight">${p.name}</h1>
        <div class="flex items-center gap-2 mt-2">
          <div class="flex items-center gap-1">
            ${Array(5).fill(0).map((_, i) => `<i data-lucide="star" class="w-4 h-4 ${i < Math.round(p.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}"></i>`).join('')}
          </div>
          <span class="text-sm font-semibold">${p.rating}</span>
          <span class="text-xs text-gray-400">(verified purchase demo)</span>
        </div>
        <div class="mt-4 flex items-end gap-3">
          <span class="text-3xl font-extrabold brand-text">${formatNaira(fp)}</span>
          ${p.discount ? `<span class="text-base text-gray-400 line-through">${formatNaira(p.price)}</span>` : ''}
          ${p.discount ? `<span class="text-xs font-bold bg-red-100 text-red-700 px-2 py-1 rounded">-${p.discount}%</span>` : ''}
        </div>
        <p class="text-sm text-gray-600 mt-4 leading-relaxed">${p.desc}</p>
        <div class="mt-4 space-y-1 text-sm">
          <div class="flex items-center gap-2"><i data-lucide="store" class="w-4 h-4 text-gray-400"></i> Sold by <button onclick="viewStorefront('${collection.id}')" class="brand-text font-semibold">${collection.name}</button></div>
          <div class="flex items-center gap-2"><i data-lucide="map-pin" class="w-4 h-4 text-gray-400"></i> ${collection.location}, Nigeria</div>
          <div class="flex items-center gap-2"><i data-lucide="package" class="w-4 h-4 text-gray-400"></i> ${p.stock > 0 ? `<span class="text-green-600 font-semibold">In stock (${p.stock} available)</span>` : `<span class="text-red-600 font-semibold">Out of stock</span>`}</div>
        </div>
        <div class="mt-6 flex items-center gap-3">
          <span class="text-sm font-semibold">Quantity</span>
          <div class="flex items-center border border-gray-300 rounded-lg">
            <button onclick="changeDetailQty(-1)" class="px-3 py-2 text-gray-600 hover:bg-gray-100">−</button>
            <span id="pd-qty" class="px-4 py-2 text-sm font-semibold">1</span>
            <button onclick="changeDetailQty(1)" class="px-3 py-2 text-gray-600 hover:bg-gray-100">+</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-3 mt-6">
          <button onclick="addToCartFromDetail(${p.id})" class="btn-primary flex-1 min-w-[160px]" ${p.stock === 0 ? 'disabled style="opacity:.5"' : ''}><i data-lucide="shopping-cart" class="w-4 h-4"></i> Add to Cart</button>
          <button onclick="toggleWishlist(${p.id});viewProduct(${p.id})" class="btn-outline"><i data-lucide="heart" class="w-4 h-4"></i> Wishlist</button>
          <button onclick="toast('Contact collection is a demo — messaging will be available via Supabase.','info')" class="btn-ghost border border-gray-300"><i data-lucide="message-circle" class="w-4 h-4"></i> Contact Collection</button>
        </div>
      </div>
    </div>
    ${related.length ? `
      <div class="mt-14">
        <h2 class="section-title mb-4">Related Products</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          ${related.map(r => productCard(r)).join('')}
        </div>
      </div>` : ''}
  `;
  showPage('product');
  lucide.createIcons();
}
function swapMainImage(src) {
  const img = document.getElementById('pd-main-img');
  if (img) img.src = src;
}
function changeDetailQty(delta) {
  const el = document.getElementById('pd-qty');
  let q = parseInt(el.textContent) + delta;
  if (q < 1) q = 1;
  el.textContent = q;
}
function addToCartFromDetail(id) {
  const qty = parseInt(document.getElementById('pd-qty')?.textContent || 1);
  const p = PRODUCTS.find(x => x.id === id);
  if (!p || p.stock === 0) { toast('Product is out of stock', 'error'); return; }
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  store.set('cart', cart);
  updateCartUI();
  toast(`${qty} × ${p.name} added to cart`, 'success');
}

/* ------------------------------------------------------------
   14. SELLER STOREFRONT
   ------------------------------------------------------------ */
function viewStorefront(collectionId) {
  const s = SELLERS.find(x => x.id === collectionId);
  if (!s) return;
  const collectionProducts = PRODUCTS.filter(p => p.collection === collectionId);
  const cats = [...new Set(collectionProducts.map(p => p.category))];

  document.getElementById('storefront-content').innerHTML = `
    <div class="relative h-48 md:h-64 bg-gray-200 overflow-hidden">
      <img src="${s.banner}" alt="${s.name} banner" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/1200x400/e5e7eb/6b7280?text=Store+Banner'">
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4">
      <div class="card -mt-12 relative z-10 p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-end">
        <img src="${s.logo}" alt="${s.name}" class="w-24 h-24 rounded-xl object-cover border-4 border-white shadow-md -mt-16 sm:-mt-20" onerror="this.src='https://placehold.co/150x150/e5e7eb/6b7280?text=${encodeURIComponent(s.name[0])}'">
        <div class="flex-1">
          <h1 class="text-2xl font-bold">${s.name}</h1>
          <div class="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1">
            <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ${s.location}</span>
            <span class="flex items-center gap-1"><i data-lucide="star" class="w-3.5 h-3.5 text-yellow-500 fill-yellow-500"></i> ${s.rating}</span>
            <span>${s.category}</span>
          </div>
          <p class="text-sm text-gray-600 mt-2">${s.description}</p>
          <div class="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
            <span class="flex items-center gap-1"><i data-lucide="phone" class="w-3 h-3"></i> ${s.phone}</span>
            <span class="flex items-center gap-1"><i data-lucide="mail" class="w-3 h-3"></i> ${s.email}</span>
          </div>
        </div>
        <div class="flex gap-2">
          <button onclick="toast('Follow Store is a frontend demo.','info')" class="btn-primary"><i data-lucide="heart" class="w-4 h-4"></i> Follow Store</button>
        </div>
      </div>

      <div class="mt-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div class="flex flex-wrap gap-2">
          ${cats.map(c => `<span class="text-xs bg-green-50 text-green-800 px-3 py-1 rounded-full font-medium">${getCategoryName(c)}</span>`).join('')}
        </div>
        <div class="relative w-full sm:w-64">
          <i data-lucide="search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input type="text" id="store-search" placeholder="Search in store..." class="input-field pl-9" oninput="filterStorefront('${collectionId}', this.value)">
        </div>
      </div>

      <div id="storefront-products" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6 pb-12">
        ${collectionProducts.map(p => productCard(p)).join('')}
      </div>
    </div>
  `;
  showPage('storefront');
  lucide.createIcons();
}
function filterStorefront(collectionId, query) {
  const q = query.toLowerCase();
  const collectionProducts = PRODUCTS.filter(p => p.collection === collectionId && p.name.toLowerCase().includes(q));
  const el = document.getElementById('storefront-products');
  if (el) {
    el.innerHTML = collectionProducts.length ? collectionProducts.map(p => productCard(p)).join('') :
      '<div class="col-span-full text-center py-12 text-gray-500 text-sm">No products match your search.</div>';
    lucide.createIcons();
  }
}

/* ------------------------------------------------------------
   15. AUTH (DEMO ONLY) — GLASSMORPHISM
   ------------------------------------------------------------ */
function handleSignIn(e) {
  e.preventDefault();
  const email = document.getElementById('signin-email').value.trim();
  const pass = document.getElementById('signin-password').value;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!emailOk) { toast('Please enter a valid email address', 'error'); return; }
  if (!pass) { toast('Please enter your password', 'error'); return; }
  if (pass.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }

  toast('Signed in (demo only — no real authentication).', 'success');
  e.target.reset();
  showPage('home');
}
function handleSignUp(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const phone = document.getElementById('signup-phone').value.trim();
  const pass = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;
  const terms = document.getElementById('signup-terms').checked;

  if (!name) { toast('Please enter your full name', 'error'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Please enter a valid email address', 'error'); return; }
  if (!/^[0-9+\-\s]{7,}$/.test(phone)) { toast('Please enter a valid phone number', 'error'); return; }
  if (pass.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }
  if (pass !== confirm) { toast('Passwords do not match', 'error'); return; }
  if (!terms) { toast('Please accept the Terms & Conditions', 'error'); return; }

  toast(`Welcome ${name.split(' ')[0]}! Account created (demo).`, 'success');
  e.target.reset();
  if (document.getElementById('pw-strength-fill')) {
    document.getElementById('pw-strength-fill').style.width = '0%';
    document.getElementById('pw-hint').textContent = 'Use 6+ characters. Mix letters & numbers for a stronger password.';
  }
  showPage('home');
}
function handleCollectionRegistration(e) {
  e.preventDefault();
  const storeName = document.getElementById('collection-store').value.trim();
  const pass = document.getElementById('collection-password').value;
  const confirm = document.getElementById('collection-confirm').value;
  const terms = document.getElementById('collection-terms').checked;

  if (pass.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }
  if (pass !== confirm) { toast('Passwords do not match', 'error'); return; }
  if (!terms) { toast('Please accept the Collection Terms', 'error'); return; }

  toast(`Application submitted for "${storeName}"! Our team will review it.`, 'success');
  e.target.reset();
  setTimeout(() => showPage('collection-dashboard'), 800);
}

/* ------------------------------------------------------------
   16. NEWSLETTER
   ------------------------------------------------------------ */
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value.trim();
  const msg = document.getElementById('newsletter-msg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Please enter a valid email address.';
    msg.className = 'mt-3 text-sm font-medium text-red-200';
    return;
  }
  msg.textContent = "You're subscribed! (Demo only — no data is sent.)";
  msg.className = 'mt-3 text-sm font-medium text-green-100';
  e.target.reset();
}

/* ------------------------------------------------------------
   17. SELLER DASHBOARD
   ------------------------------------------------------------ */
function switchCollectionTab(tab) {
  document.querySelectorAll('[data-collection-tab]').forEach(el => el.classList.toggle('active', el.dataset.collectionTab === tab));
  document.querySelectorAll('.collection-tab').forEach(el => el.classList.add('hidden'));
  document.getElementById('collection-tab-' + tab).classList.remove('hidden');
  renderCollectionTab(tab);
}
function renderCollectionDashboard() {
  renderCollectionTab('overview');
  lucide.createIcons();
}
function renderCollectionTab(tab) {
  const el = document.getElementById('collection-tab-' + tab);
  if (!el || el.dataset.rendered === 'true') return;

  if (tab === 'overview') {
    el.innerHTML = `
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div class="stat-card"><div class="stat-label">Total Products</div><div class="stat-value">${PRODUCTS.filter(p=>p.collection==='s1').length}</div></div>
        <div class="stat-card"><div class="stat-label">Total Orders</div><div class="stat-value">28</div></div>
        <div class="stat-card"><div class="stat-label">Total Sales</div><div class="stat-value">${formatNaira(1250000)}</div></div>
        <div class="stat-card"><div class="stat-label">Pending Orders</div><div class="stat-value">5</div></div>
        <div class="stat-card"><div class="stat-label">Completed Orders</div><div class="stat-value">21</div></div>
      </div>
      <div class="card p-5 mt-6">
        <h3 class="font-bold mb-3">Recent Activity</h3>
        <ul class="space-y-2 text-sm text-gray-600">
          <li class="flex items-center gap-2"><i data-lucide="shopping-bag" class="w-4 h-4 brand-text"></i> New order #ORD-1042 — Velvet Rose Eau de Parfum</li>
          <li class="flex items-center gap-2"><i data-lucide="package" class="w-4 h-4 brand-text"></i> Stock updated: Midnight Oud Intense (22 left)</li>
          <li class="flex items-center gap-2"><i data-lucide="star" class="w-4 h-4 brand-text"></i> New 5-star review received</li>
        </ul>
      </div>`;
  }
  if (tab === 'products') {
    const collectionProducts = PRODUCTS.filter(p => p.collection === 's1');
    el.innerHTML = `
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-bold text-lg">Manage Products</h2>
        <button onclick="openProductModal()" class="btn-primary"><i data-lucide="plus" class="w-4 h-4"></i> Add Product</button>
      </div>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Discount</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            ${collectionProducts.map(p => `
              <tr>
                <td class="flex items-center gap-2"><img src="${p.image}" class="w-9 h-9 rounded object-cover" onerror="this.src='https://placehold.co/60x60/e5e7eb/6b7280?text=P'"><span class="font-medium">${p.name}</span></td>
                <td>${getCategoryName(p.category)}</td>
                <td>${formatNaira(p.price)}</td>
                <td>${p.discount}%</td>
                <td>${p.stock}</td>
                <td class="flex gap-1">
                  <button onclick="toast('Edit is a frontend demo.','info')" class="btn-ghost !p-1.5"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                  <button onclick="toast('Delete is a frontend demo.','info')" class="btn-ghost !p-1.5 text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'orders') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Orders</h2>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${[['ORD-1042','Chidi O.','Velvet Rose Eau de Parfum',425000,'processing'],['ORD-1041','Amina B.','Midnight Oud Intense',22500,'completed'],['ORD-1040','Tope A.','Luxury Perfume Gift Set',465000,'pending']].map(o => `
              <tr>
                <td class="font-semibold">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${formatNaira(o[3])}</td>
                <td><span class="status-pill status-${o[4]}">${o[4]}</span></td>
                <td><button onclick="toast('Order status update is a demo.','info')" class="btn-outline !text-xs !py-1 !px-2">Update</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'store') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Store Settings</h2>
      <form onsubmit="toast('Store settings saved (demo).','success');return false;" class="card p-5 space-y-4 max-w-lg">
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Store Name</label><input class="input-field" value="Ade Electronics"></div>
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Store Description</label><textarea rows="2" class="input-field">Trusted electronics retailer in your city.</textarea></div>
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Store Logo URL</label><input class="input-field" placeholder="https://..."></div>
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Store Banner URL</label><input class="input-field" placeholder="https://..."></div>
        <button type="submit" class="btn-primary">Save Changes</button>
      </form>`;
  }
  if (tab === 'analytics') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Analytics</h2>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="card p-5"><h3 class="font-semibold mb-3">Sales Overview (last 6 months)</h3>
          <div class="flex items-end gap-2 h-40">
            ${[35,50,42,68,55,80].map((h,i)=>`<div class="flex-1 flex flex-col items-center justify-end"><div class="w-full brand-bg rounded-t" style="height:${h}%"></div><span class="text-[10px] text-gray-500 mt-1">M${i+1}</span></div>`).join('')}
          </div>
        </div>
        <div class="card p-5"><h3 class="font-semibold mb-3">Top Products</h3>
          <ul class="space-y-2 text-sm">
            <li class="flex justify-between"><span>Velvet Rose Eau de Parfum</span><span class="font-semibold">₦285k</span></li>
            <li class="flex justify-between"><span>Midnight Oud Intense</span><span class="font-semibold">₦340k</span></li>
            <li class="flex justify-between"><span>Luxury Perfume Gift Set</span><span class="font-semibold">₦280k</span></li>
          </ul>
        </div>
      </div>`;
  }
  el.dataset.rendered = 'true';
  lucide.createIcons();
}
function openProductModal() {
  const sel = document.getElementById('pm-category');
  sel.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  openModal('product-modal');
}
function previewProductImage(url) {
  const wrap = document.getElementById('pm-image-preview');
  const img = document.getElementById('pm-image-preview-img');
  if (url && /^https?:\/\//.test(url)) {
    img.src = url;
    wrap.classList.remove('hidden');
  } else {
    wrap.classList.add('hidden');
  }
}
function saveProductDemo(e) {
  e.preventDefault();
  const name = document.getElementById('pm-name').value;
  toast(`Product "${name}" saved (demo only).`, 'success');
  closeModal('product-modal');
  e.target.reset();
  document.getElementById('pm-image-preview').classList.add('hidden');
}

/* ------------------------------------------------------------
   18. ADMIN DASHBOARD
   ------------------------------------------------------------ */
function switchAdminTab(tab) {
  document.querySelectorAll('[data-admin-tab]').forEach(el => el.classList.toggle('active', el.dataset.adminTab === tab));
  document.querySelectorAll('.admin-tab').forEach(el => el.classList.add('hidden'));
  document.getElementById('admin-tab-' + tab).classList.remove('hidden');
  renderAdminTab(tab);
}
function renderAdminDashboard() {
  renderAdminTab('overview');
  lucide.createIcons();
}
function renderAdminTab(tab) {
  const el = document.getElementById('admin-tab-' + tab);
  if (!el || el.dataset.rendered === 'true') return;

  if (tab === 'overview') {
    el.innerHTML = `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-value">${formatNaira(8450000)}</div></div>
        <div class="stat-card"><div class="stat-label">Total Orders</div><div class="stat-value">156</div></div>
        <div class="stat-card"><div class="stat-label">Total Customers</div><div class="stat-value">2,340</div></div>
        <div class="stat-card"><div class="stat-label">Total Collections</div><div class="stat-value">${SELLERS.length}</div></div>
        <div class="stat-card"><div class="stat-label">Total Products</div><div class="stat-value">${PRODUCTS.length}</div></div>
        <div class="stat-card"><div class="stat-label">Pending Applications</div><div class="stat-value">3</div></div>
      </div>
      <div class="card p-5 mt-6">
        <h3 class="font-bold mb-3">Platform Overview</h3>
        <p class="text-sm text-gray-600">This dashboard is a frontend demonstration. Real data will come from Supabase.</p>
      </div>`;
  }
  if (tab === 'collections') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Collection Management</h2>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Collection</th><th>Location</th><th>Category</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${SELLERS.map(s => `
              <tr>
                <td class="flex items-center gap-2"><img src="${s.logo}" class="w-8 h-8 rounded object-cover" onerror="this.src='https://placehold.co/50x50/e5e7eb/6b7280?text=S'"><span class="font-medium">${s.name}</span></td>
                <td>${s.location}</td><td>${s.category}</td><td>${s.rating}</td>
                <td><span class="status-pill status-active">Active</span></td>
                <td class="flex gap-1">
                  <button onclick="toast('Collection approved (demo).','success')" class="btn-outline !text-xs !py-1 !px-2">Approve</button>
                  <button onclick="toast('Collection suspended (demo).','info')" class="btn-ghost !text-xs !py-1 !px-2 text-red-500">Suspend</button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'customers') {
    el.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 class="font-bold text-lg">Customer Management</h2>
        <div class="relative w-full sm:w-64">
          <i data-lucide="search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input type="text" placeholder="Search customers..." class="input-field pl-9">
        </div>
      </div>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Orders</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${[['Chidi Okeke','chidi@example.com','08011112222',5,'active'],['Amina Bello','amina@example.com','08033334444',3,'active'],['Tope Adeyemi','tope@example.com','08055556666',1,'suspended']].map(c => `
              <tr>
                <td class="font-medium">${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td><td>${c[3]}</td>
                <td><span class="status-pill status-${c[4]}">${c[4]}</span></td>
                <td><button onclick="toast('Customer status updated (demo).','info')" class="btn-outline !text-xs !py-1 !px-2">${c[4]==='active'?'Suspend':'Activate'}</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'products') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Product Management</h2>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Product</th><th>Collection</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${PRODUCTS.slice(0,10).map(p => `
              <tr>
                <td class="flex items-center gap-2"><img src="${p.image}" class="w-8 h-8 rounded object-cover" onerror="this.src='https://placehold.co/50x50/e5e7eb/6b7280?text=P'"><span class="font-medium">${p.name}</span></td>
                <td>${getCollection(p.collection).name}</td><td>${getCategoryName(p.category)}</td><td>${formatNaira(p.price)}</td>
                <td><span class="status-pill status-active">Approved</span></td>
                <td class="flex gap-1">
                  <button onclick="toast('Feature toggle (demo).','info')" class="btn-ghost !p-1.5"><i data-lucide="star" class="w-4 h-4"></i></button>
                  <button onclick="toast('Delete (demo).','info')" class="btn-ghost !p-1.5 text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'categories') {
    el.innerHTML = `
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-bold text-lg">Category Management</h2>
        <button onclick="toast('Add category (demo).','info')" class="btn-primary"><i data-lucide="plus" class="w-4 h-4"></i> Add Category</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${CATEGORIES.map(c => `
          <div class="card p-4 flex items-center gap-3">
            <img src="${c.image}" class="w-12 h-12 rounded-lg object-cover" onerror="this.src='https://placehold.co/80x80/e5e7eb/6b7280?text=C'">
            <div class="flex-1"><div class="font-semibold text-sm">${c.name}</div><div class="text-xs text-gray-400">${PRODUCTS.filter(p=>p.category===c.id).length} products</div></div>
            <button onclick="toast('Edit category (demo).','info')" class="btn-ghost !p-1.5"><i data-lucide="pencil" class="w-4 h-4"></i></button>
            <button onclick="toast('Delete category (demo).','info')" class="btn-ghost !p-1.5 text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
          </div>`).join('')}
      </div>`;
  }
  if (tab === 'promotions') {
    el.innerHTML = `
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-bold text-lg">Promotion Manager</h2>
        <button onclick="toast('Create promotion (demo).','info')" class="btn-primary"><i data-lucide="plus" class="w-4 h-4"></i> New Promotion</button>
      </div>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Title</th><th>Start</th><th>End</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${PROMO_BANNERS.map(b => `
              <tr>
                <td class="font-medium">${b.title}</td><td>2025-01-01</td><td>2025-12-31</td>
                <td><span class="status-pill status-active">Active</span></td>
                <td class="flex gap-1">
                  <button onclick="toast('Edit promotion (demo).','info')" class="btn-ghost !p-1.5"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                  <button onclick="toast('Deactivate (demo).','info')" class="btn-ghost !p-1.5 text-yellow-600"><i data-lucide="pause" class="w-4 h-4"></i></button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'homepage') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Homepage Management</h2>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="card p-5">
          <h3 class="font-semibold mb-3">Hero Slider</h3>
          <form onsubmit="toast('Hero saved (demo).','success');return false;" class="space-y-3">
            <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Headline</label><input class="input-field" value="${HERO_SLIDES[0].headline}"></div>
            <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Description</label><textarea rows="2" class="input-field">${HERO_SLIDES[0].desc}</textarea></div>
            <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Image URL</label><input class="input-field" value="${HERO_SLIDES[0].image}"></div>
            <div class="grid grid-cols-2 gap-2">
              <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Button 1</label><input class="input-field" value="${HERO_SLIDES[0].btn1}"></div>
              <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Button 2</label><input class="input-field" value="${HERO_SLIDES[0].btn2}"></div>
            </div>
            <button class="btn-primary w-full">Save Hero</button>
          </form>
        </div>
        <div class="card p-5">
          <h3 class="font-semibold mb-3">Announcement Bar</h3>
          <form onsubmit="saveAnnouncement(event)" class="space-y-3">
            <textarea id="admin-announcement" rows="2" class="input-field">${document.getElementById('announcement-text').textContent}</textarea>
            <button class="btn-primary w-full">Update Announcement</button>
          </form>
          <h3 class="font-semibold mt-6 mb-3">Featured Collections</h3>
          <div class="space-y-2">
            ${SELLERS.slice(0,3).map(s => `
              <label class="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked class="rounded border-gray-300"> ${s.name}
              </label>`).join('')}
          </div>
        </div>
      </div>`;
  }
  if (tab === 'orders') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Order Management</h2>
      <div class="card overflow-x-auto">
        <table class="data-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Collection</th><th>Total</th><th>Status</th><th>Details</th></tr></thead>
          <tbody>
            ${[['ORD-1042','Chidi O.','Ade Electronics',425000,'processing'],['ORD-1041','Amina B.','Ade Electronics',22500,'completed'],['ORD-1040','Tope A.','Ade Electronics',465000,'pending']].map(o => `
              <tr>
                <td class="font-semibold">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${formatNaira(o[3])}</td>
                <td><span class="status-pill status-${o[4]}">${o[4]}</span></td>
                <td><button onclick="toast('Order details (demo).','info')" class="btn-ghost !text-xs !py-1 !px-2">View</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (tab === 'settings') {
    el.innerHTML = `
      <h2 class="font-bold text-lg mb-4">Platform Settings</h2>
      <form onsubmit="toast('Platform settings saved (demo).','success');return false;" class="card p-5 space-y-4 max-w-xl">
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Shop Name</label><input class="input-field" value="VELVET & GOLD"></div>
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Logo URL</label><input class="input-field" placeholder="https://..."></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Primary Brand Colour</label><input type="color" class="input-field h-11" value="#581c3f"></div>
          <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Accent Colour</label><input type="color" class="input-field h-11" value="#9d2c5f"></div>
        </div>
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Contact Email</label><input class="input-field" value="hello@velvetandgold.ng"></div>
        <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Contact Phone</label><input class="input-field" value="+234 800 000 0000"></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Facebook</label><input class="input-field" placeholder="https://facebook.com/..."></div>
          <div><label class="text-xs font-semibold text-gray-600 mb-1 block">Instagram</label><input class="input-field" placeholder="https://instagram.com/..."></div>
        </div>
        <button class="btn-primary">Save Settings</button>
      </form>`;
  }
  el.dataset.rendered = 'true';
  lucide.createIcons();
}
function saveAnnouncement(e) {
  e.preventDefault();
  const text = document.getElementById('admin-announcement').value.trim();
  if (!text) { toast('Announcement cannot be empty', 'error'); return; }
  document.getElementById('announcement-text').textContent = text;
  toast('Announcement updated (demo).', 'success');
}

/* ------------------------------------------------------------
   19. INITIALIZATION
   ------------------------------------------------------------ */
function init() {
  document.getElementById('footer-year').textContent = new Date().getFullYear();
  renderHero();
  renderHomeSections();
  startFlashCountdown();
  populateShopSelects();
  updateCartUI();
  lucide.createIcons();

  // Mobile menu
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.add('open');
    document.getElementById('drawer-overlay').classList.add('open');
  });

  // Search inputs
  function handleSearch(val) {
    showPage('shop');
    setTimeout(() => {
      document.getElementById('filter-search').value = val;
      applyFilters();
    }, 100);
  }
  document.getElementById('desktop-search').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSearch(e.target.value);
  });
  document.getElementById('mobile-search').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSearch(e.target.value);
  });

  // Collection registration scent & category selects
  const collectionLga = document.getElementById('collection-lga');
  if (collectionLga) collectionLga.innerHTML = scentS.map(l => `<option value="${l}">${l}</option>`).join('');
  const collectionCat = document.getElementById('collection-category');
  if (collectionCat) collectionCat.innerHTML = CATEGORIES.map(c => `<option value="${c.name}">${c.name}</option>`).join('');

  // Shop filter enter key
  document.getElementById('filter-search').addEventListener('keydown', e => {
    if (e.key === 'Enter') applyFilters();
  });
}

document.addEventListener('DOMContentLoaded', init);

/* ------------------------------------------------------------
   20. FUTURE SUPABASE INTEGRATION NOTES
   ------------------------------------------------------------
   - Replace `store.get/set` with Supabase table queries.
   - Replace auth demo functions with supabase.auth.signIn/signUp.
   - Product images should be uploaded to Supabase Storage.
   - Orders, payments, collection commissions, reviews and notifications
     will be handled by Supabase tables and Edge Functions.
   - This demo uses localStorage only for UI state persistence.
   - Never expose Supabase service keys in frontend code.
   ------------------------------------------------------------ */
