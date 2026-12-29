const ADMIN_PASSCODE = "admin123";
const SHOP_PHONE = "213561151723";
const TIKTOK_CHANNEL_NAME = "COM-TECH NETWORKING";
const TIKTOK_HANDLE = "comtech16";
const TIKTOK_PROFILE_URL = "https://www.tiktok.com/@comtech16?_r=1&_t=ZS-9Cd4HM5t748";
let isAdminLoggedIn = false;

const I18N = {
    ar: {
        dir: "rtl",
        title: "قوة الأداء والشبكات بين يديك",
        sub: "حواسب مكتبية، لابتوبات، رام، كروت غرافيك، شاشات، طابعات، وكابلات أصلية بأسعار منافسة وضمان المحل",
        search: "ابحث عن حاسوب مكتبي، لابتوب، رام، كابل HDMI، طابعة...",
        store: "المتجر", cats: "فئات ▾", finder: "محتار واش تدي؟", compare: "مقارنة", cart: "السلة",
        catalogBtn: "تصفح المنتجات", compareBtn: "مقارنة الأجهزة",
        all: "الكل", newCond: "جديد", usedCond: "مستعمل", buy: "شراء", specs: "التفاصيل",
        inStock: "متوفر", lowStock: "منخفض", outStock: "نفذ",
        videoBtn: "▶ فيديو حول المنتج"
    },
    fr: {
        dir: "ltr",
        title: "Performance et réseaux à portée de main",
        sub: "PC fixes, portables, RAM, cartes graphiques, écrans, imprimantes et câbles d'origine",
        search: "Rechercher PC fixe, portable, RAM, câble HDMI, imprimante...",
        store: "Boutique", cats: "Catégories ▾", finder: "Trouver mon PC", compare: "Comparer", cart: "Panier",
        catalogBtn: "Voir produits", compareBtn: "Comparer",
        all: "Tout", newCond: "Neuf", usedCond: "Occasion", buy: "Acheter", specs: "Détails",
        inStock: "En stock", lowStock: "Faible", outStock: "Rupture",
        videoBtn: "▶ Vidéo du produit"
    },
    en: {
        dir: "ltr",
        title: "Hardware & Networking at Your Fingertips",
        sub: "Desktops, laptops, RAM, GPUs, monitors, printers, and original cables with shop warranty",
        search: "Search desktop, laptop, RAM, HDMI cable, printer...",
        store: "Store", cats: "Categories ▾", finder: "Find my PC", compare: "Compare", cart: "Cart",
        catalogBtn: "Browse products", compareBtn: "Compare devices",
        all: "All", newCond: "New", usedCond: "Used", buy: "Buy", specs: "Specs",
        inStock: "In stock", lowStock: "Low", outStock: "Out",
        videoBtn: "▶ Product video"
    }
};

const CATEGORIES = [
    { key: "desktop", ar: "حواسب مكتبية", fr: "PC Fixes", en: "Desktops" },
    { key: "laptop", ar: "لابتوب", fr: "Laptops", en: "Laptops" },
    { key: "ram", ar: "رام (RAM)", fr: "RAM", en: "RAM" },
    { key: "gpu", ar: "كارت غرافيك", fr: "GPU", en: "Graphics Cards" },
    { key: "monitor", ar: "شاشة", fr: "Écrans", en: "Monitors" },
    { key: "cpu", ar: "معالج (CPU)", fr: "Processeurs", en: "Processors" },
    { key: "printer", ar: "طابعات", fr: "Imprimantes", en: "Printers" },
    { key: "mouse", ar: "ماوسات", fr: "Souris", en: "Mice" },
    { key: "keyboard", ar: "كيبوردات", fr: "Claviers", en: "Keyboards" },
    { key: "headset", ar: "سماعات", fr: "Casques", en: "Headsets" },
    { key: "accessory", ar: "إكسسوارات", fr: "Accessoires", en: "Accessories" }
];
const CATEGORY_MAP = CATEGORIES.reduce((acc, c) => (acc[c.key] = c, acc), {});

const makePlaceholder = (label, bg, fg) =>
    `data:image/svg+xml;utf8,` +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="Arial,sans-serif" font-size="28" font-weight="700">${label}</text></svg>`);

const defaultProducts = [
    { id: 1, name: "حاسوب مكتبي للعمل (i5 / 16GB / SSD)", category: "desktop", condition: "new", useCase: "office", price: 68000, stock: 8, lowStockThreshold: 3, discountType: "none", discountValue: 0, tiktokUrl: "", specs: "المعالج: Intel Core i5\nالرام: 16GB\nالتخزين: 512GB SSD", images: [makePlaceholder("Desktop Front", "%23eaf3fc", "%23143663"), makePlaceholder("Desktop Side", "%23dbeafe", "%233b7dd8")] },
    { id: 2, name: "ASUS ROG Zephyrus M16 (i7 / RTX 4070)", category: "laptop", condition: "new", useCase: "creative", price: 285000, stock: 2, lowStockThreshold: 3, discountType: "percent", discountValue: 10, tiktokUrl: "", specs: "المعالج: Intel Core i7\nكارت الغرافيك: NVIDIA RTX 4070\nالرام: 16GB | التخزين: 1TB SSD", images: [makePlaceholder("Zephyrus Top", "%23eaf3fc", "%233b7dd8"), makePlaceholder("Zephyrus Open", "%23dbeafe", "%23143663")] },
    { id: 3, name: "Lenovo ThinkPad T14 (i5 / 16GB)", category: "laptop", condition: "used", useCase: "pro", price: 86000, stock: 5, lowStockThreshold: 2, discountType: "none", discountValue: 0, tiktokUrl: "", specs: "Intel Core i5\n16GB RAM\n256GB SSD", images: [makePlaceholder("ThinkPad T14", "%23eaf3fc", "%23143663")] },
    { id: 4, name: "NVIDIA GeForce RTX 5090 32GB", category: "gpu", condition: "new", useCase: "gaming", price: 420000, stock: 4, lowStockThreshold: 3, discountType: "fixed", discountValue: 395000, tiktokUrl: "", specs: "الذاكرة: 32GB GDDR7\nدعم 4K / 8K", images: [makePlaceholder("RTX 5090", "%23eaf3fc", "%233b7dd8")] },
    { id: 5, name: "Corsair Vengeance DDR5 32GB 6000MHz", category: "ram", condition: "new", useCase: "pro", price: 24000, stock: 9, lowStockThreshold: 3, discountType: "none", discountValue: 0, tiktokUrl: "", specs: "DDR5 32GB 6000MHz", images: [makePlaceholder("DDR5 32GB", "%23dbeafe", "%23143663")] },
    { id: 6, name: "Epson EcoTank L3250 Wi-Fi", category: "printer", condition: "new", useCase: "office", price: 36000, stock: 6, lowStockThreshold: 2, discountType: "none", discountValue: 0, tiktokUrl: "", specs: "طباعة، نسخ، مسح\nWi-Fi", images: [makePlaceholder("EcoTank L3250", "%23eaf3fc", "%231da1e2")] }
];

let products = JSON.parse(localStorage.getItem('ctn_v17_products')) || defaultProducts;
let orders = JSON.parse(localStorage.getItem('ctn_v17_orders')) || [];
let reviews = JSON.parse(localStorage.getItem('ctn_v17_reviews')) || {};
let lang = localStorage.getItem('ctn_v17_lang') || 'ar';

let cart = [];
let compareIds = [];
let currentCategory = 'all';
let heroIndex = 0;
let cardSlideIndex = {};
let currentModalProductId = null;
let currentModalSlide = 0;
let pendingNewImages = [];
let pendingEditImages = [];

function saveAll() {
    localStorage.setItem('ctn_v17_products', JSON.stringify(products));
    localStorage.setItem('ctn_v17_orders', JSON.stringify(orders));
    localStorage.setItem('ctn_v17_reviews', JSON.stringify(reviews));
    localStorage.setItem('ctn_v17_lang', lang);
}

function getImages(p) {
    return (Array.isArray(p.images) && p.images.length)
        ? p.images
        : [makePlaceholder(p.name.slice(0, 14), '%23eaf3fc', '%233b7dd8')];
}

function getEffectivePrice(p) {
    const base = Number(p.price) || 0;
    if (p.discountType === 'percent' && p.discountValue > 0) {
        return Math.max(0, Math.round(base * (1 - Number(p.discountValue) / 100)));
    }
    if (p.discountType === 'fixed' && p.discountValue > 0 && p.discountValue < base) {
        return Number(p.discountValue);
    }
    return base;
}

function getDiscountBadge(p) {
    const base = Number(p.price) || 0;
    const eff = getEffectivePrice(p);
    if (eff >= base || base <= 0) return '';
    return p.discountType === 'percent'
        ? `-${Number(p.discountValue)}%`
        : `-${Math.round(((base - eff) / base) * 100)}%`;
}

function getRatingStats(id) {
    const list = reviews[id] || [];
    if (!list.length) return { avg: 0, count: 0 };
    return {
        avg: (list.reduce((s, r) => s + Number(r.rating || 0), 0) / list.length).toFixed(1),
        count: list.length
    };
}

function normalizePhoneForWa(phone) {
    const digits = (phone || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('213')) return digits;
    if (digits.startsWith('0')) return `213${digits.slice(1)}`;
    return digits;
}

function getWaUrl(text) {
    const num = normalizePhoneForWa(SHOP_PHONE);
    return num
        ? `https://wa.me/${num}?text=${encodeURIComponent(text)}`
        : `https://wa.me/?text=${encodeURIComponent(text)}`;
}

function getTelUrl(phone) {
    const num = normalizePhoneForWa(phone);
    return num ? `tel:+${num}` : 'tel:';
}

function sanitizeUrl(url) {
    const trimmed = (url || '').trim();
    if (!trimmed) return '';
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function getProductVideoUrl(p) {
    return sanitizeUrl(p?.tiktokUrl) || sanitizeUrl(TIKTOK_PROFILE_URL) || 'https://www.tiktok.com/';
}

function syncContactLinks() {
    const profileHref = sanitizeUrl(TIKTOK_PROFILE_URL) || 'https://www.tiktok.com/';
    ['headerTikTokLink', 'heroTikTokLink', 'srvTikTokLink', 'stickyTikTok', 'footerTikTokLink'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = profileHref;
    });
    const waHref = getWaUrl(`السلام عليكم ${TIKTOK_CHANNEL_NAME}، أود الاستفسار عن المنتجات.`);
    ['waLink', 'stickyWa'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = waHref;
    });
    const telEl = document.getElementById('telLink');
    if (telEl) telEl.href = getTelUrl(SHOP_PHONE);
}

// Direct Upload + Drag & Drop + Ctrl+V Paste
function compressImageFile(file) {
    return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = e => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const scale = Math.min(1, 900 / img.width);
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', 0.82));
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function setupUploadZone(zoneId, inputId, previewsId, getArr) {
    const zone = document.getElementById(zoneId);
    const input = document.getElementById(inputId);
    if (!zone || !input) return;

    const addFiles = async files => {
        for (const f of Array.from(files).filter(x => x.type.startsWith('image/'))) {
            getArr().push(await compressImageFile(f));
        }
        renderUploadPreviews(previewsId, getArr);
    };

    zone.addEventListener('click', e => {
        if (!e.target.classList.contains('preview-remove')) input.click();
    });
    input.addEventListener('change', () => addFiles(input.files));
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
    zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('dragover');
        addFiles(e.dataTransfer.files);
    });
    zone.addEventListener('paste', e => {
        const files = [];
        for (const item of (e.clipboardData?.items || [])) {
            if (item.type.startsWith('image/')) files.push(item.getAsFile());
        }
        if (files.length) {
            e.preventDefault();
            addFiles(files);
            showToast('تم لصق الصورة مباشرة');
        }
    });
}

function renderUploadPreviews(containerId, getArr) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = getArr().map((src, i) => `
        <div class="preview-thumb-wrap">
            <img src="${src}" alt="preview">
            <button type="button" class="preview-remove" onclick="removePreviewImg('${containerId}', ${i})">&times;</button>
        </div>
    `).join('');
}

function removePreviewImg(containerId, i) {
    if (containerId === 'newImagePreviews') {
        pendingNewImages.splice(i, 1);
        renderUploadPreviews(containerId, () => pendingNewImages);
    } else {
        pendingEditImages.splice(i, 1);
        renderUploadPreviews(containerId, () => pendingEditImages);
    }
}

setupUploadZone('newUploadZone', 'newImageFiles', 'newImagePreviews', () => pendingNewImages);
setupUploadZone('editUploadZone', 'editImageFiles', 'editImagePreviews', () => pendingEditImages);

// Hero Carousel
function renderHeroSlide() {
    if (!products.length) return;
    heroIndex = (heroIndex + products.length) % products.length;
    const p = products[heroIndex];
    const el = document.getElementById('heroSlideContent');
    if (!el) return;
    el.innerHTML = `
        <img src="${getImages(p)[0]}" alt="${p.name}" onclick="openSpecsModal(${p.id})">
        <div class="hero-slide-title">${p.name}</div>
        <div class="hero-slide-price">${getEffectivePrice(p).toLocaleString()} دج</div>
    `;
}
function stepHeroSlide(d) { heroIndex += d; renderHeroSlide(); }

// Language & Categories
function initCategoriesUI() {
    const bar = document.getElementById('categoriesBar');
    const menu = document.getElementById('categoriesDropdown');
    bar.innerHTML = '';
    menu.innerHTML = '';

    const addCat = (key, label) => {
        const b = document.createElement('button');
        b.className = `cat-btn ${currentCategory === key ? 'active' : ''}`;
        b.textContent = label;
        b.onclick = () => { currentCategory = key; initCategoriesUI(); applyFilters(); };
        bar.appendChild(b);

        const d = document.createElement('button');
        d.className = `dropdown-item ${currentCategory === key ? 'active' : ''}`;
        d.textContent = label;
        d.onclick = () => {
            currentCategory = key;
            closeCategoriesMenu();
            showSection('store-section');
            initCategoriesUI();
            applyFilters();
        };
        menu.appendChild(d);
    };

    addCat('all', I18N[lang].all);
    CATEGORIES.forEach(c => addCat(c.key, c[lang]));

    document.querySelectorAll('.category-select').forEach(sel => {
        const prev = sel.value;
        sel.innerHTML = `<option value="" disabled ${!prev ? 'selected' : ''}>الفئات</option>` +
            CATEGORIES.map(c => `<option value="${c.key}">${c[lang]}</option>`).join('');
        if (prev) sel.value = prev;
    });
}

function toggleCategoriesMenu(e) {
    e.stopPropagation();
    document.getElementById('categoriesDropdown').classList.toggle('open');
}
function closeCategoriesMenu() {
    document.getElementById('categoriesDropdown').classList.remove('open');
}
document.addEventListener('click', closeCategoriesMenu);

function applyLanguageUI() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    langSelect.value = lang;
    bannerTitle.textContent = t.title;
    bannerSub.textContent = t.sub;
    searchInput.placeholder = t.search;
    navStoreBtn.textContent = t.store;
    categoriesMenuBtn.textContent = t.cats;
    navFinderBtn.textContent = t.finder;
    navCompareBtn.innerHTML = `⚖️ <span id="compareLabel">${t.compare}</span> (<span id="compareCount">${compareIds.length}</span>)`;
    navCartBtn.innerHTML = `🛒 <span id="cartLabel">${t.cart}</span> (<span id="cartCount">${cart.reduce((s, i) => s + i.qty, 0)}</span>)`;
    heroCatalogBtn.textContent = t.catalogBtn;
    heroCompareBtn.textContent = t.compareBtn;
    heroFinderBtn.textContent = t.finder;
    syncContactLinks();
    initCategoriesUI();
    applyFilters();
    renderHeroSlide();
}

langSelect.addEventListener('change', e => { lang = e.target.value; saveAll(); applyLanguageUI(); });
searchInput.addEventListener('input', applyFilters);

// Products Grid
function applyFilters() {
    const q = searchInput.value.toLowerCase();
    const cond = conditionFilter.value;
    const filtered = products.filter(p =>
        (currentCategory === 'all' || p.category === currentCategory) &&
        (cond === 'all' || (p.condition || 'new') === cond) &&
        (p.name.toLowerCase().includes(q) || (p.specs || '').toLowerCase().includes(q))
    );

    productsGrid.innerHTML = '';
    if (!filtered.length) {
        productsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;">لا توجد منتجات مطابقة.</p>';
        return;
    }

    filtered.forEach(p => {
        const imgs = getImages(p);
        const sIdx = (cardSlideIndex[p.id] || 0) % imgs.length;
        const eff = getEffectivePrice(p);
        const base = Number(p.price) || 0;
        const badge = getDiscountBadge(p);
        const rating = getRatingStats(p.id);
        const isOut = p.stock <= 0;
        const isLow = !isOut && p.stock <= Number(p.lowStockThreshold || 3);
        const videoHref = getProductVideoUrl(p);

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="gallery-box" onclick="openSpecsModal(${p.id})">
                ${badge ? `<span class="promo-badge">${badge}</span>` : ''}
                <span class="cond-badge">${p.condition === 'used' ? I18N[lang].usedCond : I18N[lang].newCond}</span>
                <img src="${imgs[sIdx]}" alt="${p.name}">
                ${imgs.length > 1 ? `
                    <button type="button" class="gallery-arrow prev" onclick="stepCardGallery(${p.id},-1,event)">‹</button>
                    <button type="button" class="gallery-arrow next" onclick="stepCardGallery(${p.id},1,event)">›</button>
                    <div class="gallery-dots">${imgs.map((_, i) => `<button type="button" class="gallery-dot ${i === sIdx ? 'active' : ''}" onclick="setCardGallery(${p.id},${i},event)"></button>`).join('')}</div>
                ` : ''}
            </div>
            <div class="product-category">${CATEGORY_MAP[p.category]?.[lang] || p.category}</div>
            <div class="product-title">${p.name}</div>
            <div class="rating-line">${rating.count ? `★ ${rating.avg} (${rating.count})` : '☆ 0'}</div>
            <div class="product-specs-preview">${(p.specs || '').split('\n')[0]}</div>
            <div class="stock-row">
                <span class="product-stock ${isOut ? 'out-of-stock' : (isLow ? 'low-stock' : 'in-stock')}">${isOut ? `${I18N[lang].outStock} (0)` : (isLow ? `${I18N[lang].lowStock} (${p.stock})` : `${I18N[lang].inStock} (${p.stock})`)}</span>
                <div class="price-wrap">
                    <span class="product-price">${eff.toLocaleString()} دج</span>
                    ${eff < base ? `<span class="old-price">${base.toLocaleString()}</span>` : ''}
                </div>
            </div>
            <div class="card-video-row"><a class="video-link-btn" href="${videoHref}" target="_blank" rel="noopener">${I18N[lang].videoBtn}</a></div>
            <div class="card-buttons">
                <button class="buy-btn" ${isOut ? 'disabled' : ''} onclick="addToCart(${p.id})">${I18N[lang].buy}</button>
                <button class="specs-btn" onclick="openSpecsModal(${p.id})">${I18N[lang].specs}</button>
                <button class="compare-btn ${compareIds.includes(p.id) ? 'active' : ''}" onclick="toggleCompare(${p.id})">⚖️</button>
            </div>`;
        productsGrid.appendChild(card);
    });
}

function stepCardGallery(id, d, e) {
    e.stopPropagation();
    const p = products.find(x => x.id === id);
    cardSlideIndex[id] = ((cardSlideIndex[id] || 0) + d + getImages(p).length) % getImages(p).length;
    applyFilters();
}
function setCardGallery(id, i, e) { e.stopPropagation(); cardSlideIndex[id] = i; applyFilters(); }

// PC Finder
function nextFinderStep(step) {
    document.querySelectorAll('.finder-step').forEach(el => {
        el.style.display = Number(el.dataset.step) === step ? 'block' : 'none';
    });
}

function showFinderResults() {
    const cond = document.querySelector('input[name="fCond"]:checked').value;
    const budget = document.querySelector('input[name="fBudget"]:checked').value;
    const matched = products.filter(p => {
        const eff = getEffectivePrice(p);
        return (cond === 'any' || (p.condition || 'new') === cond) &&
            (budget === 'low' ? eff <= 90000 : budget === 'mid' ? eff <= 300000 : eff > 200000);
    });
    const list = matched.length ? matched : products.slice(0, 3);
    finderResults.innerHTML = list.map(p => `
        <div class="product-card">
            <img src="${getImages(p)[0]}" style="height:140px;object-fit:cover;border-radius:12px;margin-bottom:8px;" alt="${p.name}">
            <div class="product-title">${p.name}</div>
            <div class="product-price" style="margin-bottom:8px;">${getEffectivePrice(p).toLocaleString()} دج</div>
            <button class="buy-btn" onclick="addToCart(${p.id})">${I18N[lang].buy}</button>
        </div>
    `).join('');
}

// Compare
function toggleCompare(id) {
    const i = compareIds.indexOf(id);
    if (i > -1) compareIds.splice(i, 1);
    else if (compareIds.length < 4) compareIds.push(id);
    else { showToast('الحد الأقصى 4 منتجات'); return; }
    applyLanguageUI();
}
function clearCompare() { compareIds = []; renderCompare(); applyLanguageUI(); }
function renderCompare() {
    const items = products.filter(p => compareIds.includes(p.id));
    if (!items.length) {
        compareContainer.innerHTML = '<p style="padding:24px;text-align:center;">لم تختر منتجات للمقارنة بعد.</p>';
        return;
    }
    const row = (lbl, fn) => `<tr><th>${lbl}</th>${items.map(p => `<td>${fn(p)}</td>`).join('')}</tr>`;
    compareContainer.innerHTML = `<table class="compare-table">
        ${row('المنتج', p => `<img class="compare-img" src="${getImages(p)[0]}" alt="${p.name}"><br><strong>${p.name}</strong>`)}
        ${row('الفئة', p => CATEGORY_MAP[p.category]?.[lang] || p.category)}
        ${row('الحالة', p => p.condition === 'used' ? I18N[lang].usedCond : I18N[lang].newCond)}
        ${row('السعر', p => `<strong>${getEffectivePrice(p).toLocaleString()} دج</strong>`)}
        ${row('التقييم', p => { const s = getRatingStats(p.id); return s.count ? `★ ${s.avg} (${s.count})` : '—'; })}
        ${row('المتوفر', p => `${p.stock}`)}
        ${row('المواصفات', p => (p.specs || '').replace(/\n/g, '<br>'))}
        ${row('إجراء', p => `<button class="buy-btn" ${p.stock <= 0 ? 'disabled' : ''} onclick="addToCart(${p.id})">إضافة للسلة</button>`)}
    </table>`;
}

// Modal + Reviews
function openSpecsModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    currentModalProductId = id;
    currentModalSlide = cardSlideIndex[id] || 0;
    modalTitle.textContent = p.name;
    modalCategory.textContent = CATEGORY_MAP[p.category]?.[lang] || p.category;
    modalSpecs.innerHTML = (p.specs || '').replace(/\n/g, '<br>');

    const eff = getEffectivePrice(p);
    const base = Number(p.price) || 0;
    modalPriceBox.innerHTML = `<span class="product-price">${eff.toLocaleString()} دج</span>${eff < base ? `<span class="old-price">${base.toLocaleString()}</span>` : ''}`;
    modalBuyBtn.disabled = p.stock <= 0;
    modalBuyBtn.onclick = () => { addToCart(p.id); closeModalById('specsModal'); };

    modalVideoBtn.style.display = 'inline-flex';
    modalVideoBtn.href = getProductVideoUrl(p);
    modalVideoBtn.textContent = I18N[lang].videoBtn;
    modalWaBtn.href = getWaUrl(`${TIKTOK_CHANNEL_NAME} - ${p.name} (${eff.toLocaleString()} دج)`);

    renderModalGallery(p);
    renderModalReviews(id);
    specsModal.style.display = 'flex';
}

function renderModalGallery(p) {
    const imgs = getImages(p);
    currentModalSlide = currentModalSlide % imgs.length;
    modalMainImage.src = imgs[currentModalSlide];
    modalThumbs.innerHTML = imgs.map((src, i) => `
        <img class="modal-thumb ${i === currentModalSlide ? 'active' : ''}" src="${src}" alt="thumb"
             onclick="currentModalSlide=${i};renderModalGallery(products.find(x=>x.id===currentModalProductId))">
    `).join('');
}

function stepModalGallery(d) {
    const p = products.find(x => x.id === currentModalProductId);
    currentModalSlide = (currentModalSlide + d + getImages(p).length) % getImages(p).length;
    renderModalGallery(p);
}

function submitReview(e) {
    e.preventDefault();
    reviews[currentModalProductId] = reviews[currentModalProductId] || [];
    reviews[currentModalProductId].unshift({
        id: Date.now(),
        author: revAuthor.value.trim(),
        rating: Number(revRating.value),
        comment: revComment.value.trim(),
        date: new Date().toLocaleDateString('ar-DZ')
    });
    saveAll();
    e.target.reset();
    renderModalReviews(currentModalProductId);
    applyFilters();
    showToast('تمت إضافة تقييمك');
}

function renderModalReviews(id) {
    const list = reviews[id] || [];
    const s = getRatingStats(id);
    reviewsSummary.textContent = `التقييمات (${s.count}) • المتوسط: ${s.avg || 0} / 5`;
    modalReviewsList.innerHTML = list.length
        ? list.map(r => `<div class="review-card"><strong>${r.author}</strong> — <span style="color:#f59e0b;">${'★'.repeat(r.rating)}</span><p>${r.comment}</p><small>${r.date}</small></div>`).join('')
        : '<p style="color:#64748b;font-size:13px;">لا توجد تقييمات بعد.</p>';
}

// Cart & Orders
function addToCart(id) {
    if (isAdminLoggedIn) { showToast('وضع المدير لا يسمح بالشراء'); return; }
    const p = products.find(x => x.id === id);
    if (!p || p.stock <= 0) return;
    const ex = cart.find(c => c.id === id);
    if (ex) {
        if (ex.qty >= p.stock) { showToast('وصلت للحد الأقصى'); return; }
        ex.qty++;
    } else {
        cart.push({ id: p.id, name: p.name, price: getEffectivePrice(p), qty: 1 });
    }
    applyLanguageUI();
    showToast(`تمت إضافة "${p.name}" إلى السلة`);
}

function renderCart() {
    if (!cart.length) {
        cartItemsContainer.innerHTML = '<p style="text-align:center;padding:20px;background:#fff;border-radius:14px;">السلة فارغة حالياً.</p>';
        cartTotal.textContent = '0';
        return;
    }
    let total = 0;
    cartItemsContainer.innerHTML = cart.map((c, i) => {
        total += c.price * c.qty;
        return `
            <div class="cart-item">
                <div><strong>${c.name}</strong><br><span>${c.price.toLocaleString()} دج</span></div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateCartQty(${i},-1)">-</button>
                    <strong>${c.qty}</strong>
                    <button class="qty-btn" onclick="updateCartQty(${i},1)">+</button>
                    <button class="btn-danger" onclick="cart.splice(${i},1);renderCart();applyLanguageUI();">حذف</button>
                </div>
            </div>`;
    }).join('');
    cartTotal.textContent = total.toLocaleString();
}

function updateCartQty(i, d) {
    const item = cart[i];
    const prod = products.find(p => p.id === item.id);
    const next = item.qty + d;
    if (next <= 0) cart.splice(i, 1);
    else if (prod && next > prod.stock) { showToast('الكمية غير متوفرة'); return; }
    else item.qty = next;
    renderCart();
    applyLanguageUI();
}

function confirmPurchase(e) {
    e.preventDefault();
    if (!cart.length) return;
    const now = new Date();
    let total = 0;
    const purchased = [];
    cart.forEach(c => {
        const p = products.find(x => x.id === c.id);
        const qty = p ? Math.min(c.qty, p.stock) : c.qty;
        if (qty > 0) {
            total += c.price * qty;
            purchased.push({ id: c.id, name: c.name, qty, price: c.price });
            if (p) p.stock = Math.max(0, p.stock - qty);
        }
    });
    orders.unshift({
        id: Date.now(),
        year: now.getFullYear(),
        month: now.getMonth(),
        date: now.toLocaleString('ar-DZ'),
        customer: `${custFirstName.value.trim()} ${custLastName.value.trim()}`,
        phone: custPhone.value.trim(),
        location: custLocation.value.trim(),
        items: purchased,
        total,
        status: 'pending'
    });
    saveAll();
    cart = [];
    e.target.reset();
    applyLanguageUI();
    showToast('تم إرسال الطلبية إلى لوحة المدير');
    showSection('store-section');
}

// Admin
secretLogo.addEventListener('dblclick', () => {
    if (isAdminLoggedIn) { showSection('admin-section'); return; }
    if (prompt('أدخل الكود السري للمدير:') === ADMIN_PASSCODE) {
        isAdminLoggedIn = true;
        cart = [];
        showSection('admin-section');
        showToast('تم تسجيل الدخول إلى لوحة المدير');
    }
});

function logoutAdmin() {
    isAdminLoggedIn = false;
    cart = [];
    showSection('store-section');
    showToast('تم إنهاء جلسة المدير');
}

function showSection(id) {
    if (id === 'admin-section' && !isAdminLoggedIn) return;
    if (id !== 'admin-section' && isAdminLoggedIn) { isAdminLoggedIn = false; cart = []; }
    ['store-section', 'finder-section', 'compare-section', 'cart-section', 'admin-section'].forEach(s => {
        document.getElementById(s).style.display = s === id ? 'block' : 'none';
    });
    if (id === 'compare-section') renderCompare();
    if (id === 'cart-section') renderCart();
    if (id === 'admin-section') renderAdminDashboard();
    if (id === 'store-section') applyFilters();
}

function switchAdminTab(tab) {
    ['overview', 'products', 'orders', 'reviews'].forEach(t => {
        document.getElementById('admin' + t[0].toUpperCase() + t.slice(1) + 'Tab').style.display = t === tab ? 'block' : 'none';
        document.getElementById('tab' + t[0].toUpperCase() + t.slice(1)).classList.toggle('active', t === tab);
    });
}

function toggleDiscountInput(prefix) {
    const type = document.getElementById(prefix + 'DiscountType').value;
    const inp = document.getElementById(prefix + 'DiscountValue');
    inp.disabled = type === 'none';
    if (type === 'none') inp.value = '';
}

function addNewProduct(e) {
    e.preventDefault();
    const name = newName.value.trim();
    const images = pendingNewImages.length
        ? [...pendingNewImages]
        : [makePlaceholder(name.slice(0, 14), '%23eaf3fc', '%233b7dd8')];

    products.push({
        id: Date.now(),
        name,
        category: newCategory.value,
        condition: newCondition.value,
        useCase: newUseCase.value,
        price: Number(newPrice.value),
        stock: Number(newStock.value),
        lowStockThreshold: Number(newLowStock.value || 3),
        discountType: newDiscountType.value,
        discountValue: Number(newDiscountValue.value || 0),
        tiktokUrl: sanitizeUrl(newTiktokUrl.value),
        specs: newSpecs.value.trim(),
        images
    });
    saveAll();
    pendingNewImages = [];
    renderUploadPreviews('newImagePreviews', () => pendingNewImages);
    e.target.reset();
    toggleDiscountInput('new');
    renderAdminDashboard();
    showToast('تمت إضافة المنتج');
}

function openEditModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    editId.value = p.id;
    editName.value = p.name;
    editPrice.value = p.price;
    editStock.value = p.stock;
    editCategory.value = p.category;
    editCondition.value = p.condition || 'new';
    editUseCase.value = p.useCase || 'office';
    editLowStock.value = p.lowStockThreshold || 3;
    editDiscountType.value = p.discountType || 'none';
    editDiscountValue.value = p.discountValue || '';
    editTiktokUrl.value = p.tiktokUrl || '';
    editSpecs.value = p.specs || '';
    pendingEditImages = [...getImages(p)];
    renderUploadPreviews('editImagePreviews', () => pendingEditImages);
    toggleDiscountInput('edit');
    editModal.style.display = 'flex';
}

function saveEditedProduct(e) {
    e.preventDefault();
    const p = products.find(x => x.id === Number(editId.value));
    if (!p) return;
    p.name = editName.value.trim();
    p.price = Number(editPrice.value);
    p.stock = Number(editStock.value);
    p.category = editCategory.value;
    p.condition = editCondition.value;
    p.useCase = editUseCase.value;
    p.lowStockThreshold = Number(editLowStock.value || 3);
    p.discountType = editDiscountType.value;
    p.discountValue = Number(editDiscountValue.value || 0);
    p.tiktokUrl = sanitizeUrl(editTiktokUrl.value);
    p.specs = editSpecs.value.trim();
    if (pendingEditImages.length) p.images = [...pendingEditImages];
    saveAll();
    closeModalById('editModal');
    renderAdminDashboard();
    showToast('تم حفظ التعديلات');
}

function renderAdminDashboard() {
    ordersCount.textContent = orders.length;
    const now = new Date();
    const active = orders.filter(o => o.status !== 'cancelled');
    const totalSales = active.reduce((s, o) => s + Number(o.total || 0), 0);
    const monthSales = active.filter(o => o.year === now.getFullYear() && o.month === now.getMonth())
        .reduce((s, o) => s + Number(o.total || 0), 0);

    adminStatsGrid.innerHTML = `
        <div class="stat-card"><div class="stat-label">إجمالي المبيعات</div><div class="stat-value">${totalSales.toLocaleString()} دج</div></div>
        <div class="stat-card"><div class="stat-label">مبيعات هذا الشهر</div><div class="stat-value">${monthSales.toLocaleString()} دج</div></div>
        <div class="stat-card"><div class="stat-label">عدد الطلبيات</div><div class="stat-value">${orders.length}</div></div>
        <div class="stat-card"><div class="stat-label">عدد المنتجات</div><div class="stat-value">${products.length}</div></div>`;

    const low = products.filter(p => p.stock <= Number(p.lowStockThreshold || 3));
    lowStockAlert.style.display = low.length ? 'block' : 'none';
    lowStockAlert.textContent = low.length
        ? `تنبيه نقص المخزون (${low.length}): ` + low.map(p => `${p.name} [${p.stock}]`).join(' • ')
        : '';

    const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    const totals = months.map((_, i) =>
        active.filter(o => o.year === now.getFullYear() && o.month === i)
            .reduce((s, o) => s + Number(o.total || 0), 0)
    );
    const max = Math.max(1, ...totals);
    monthlyChart.innerHTML = months.map((m, i) => `
        <div class="bar-col">
            <div class="bar-fill" style="height:${Math.round((totals[i] / max) * 100)}%"></div>
            <span class="bar-label">${m.slice(0, 3)}</span>
        </div>`).join('');

    orderStatusBreakdown.innerHTML = `
        <div class="status-row"><span>بانتظار التأكيد</span><strong>${orders.filter(o => o.status === 'pending').length}</strong></div>
        <div class="status-row"><span>مؤكدة</span><strong>${orders.filter(o => o.status === 'confirmed').length}</strong></div>
        <div class="status-row"><span>ملغاة</span><strong>${orders.filter(o => o.status === 'cancelled').length}</strong></div>`;

    inventorySummaryBar.innerHTML = `
        <span class="inv-chip">الإجمالي: ${products.length}</span>
        <span class="inv-chip">منخفض: ${products.filter(p => p.stock > 0 && p.stock <= Number(p.lowStockThreshold || 3)).length}</span>
        <span class="inv-chip">نفد: ${products.filter(p => p.stock <= 0).length}</span>`;

    adminProductsList.innerHTML = products.map(p => `
        <div class="admin-item">
            <div><strong>${p.name}</strong> (${getImages(p).length} صور) • المتوفر: <strong>${p.stock}</strong>${p.tiktokUrl ? ' • <em>فيديو حول المنتج مضاف</em>' : ''}</div>
            <div style="display:flex;gap:6px;">
                <button class="btn-nav" onclick="openEditModal(${p.id})">تعديل</button>
                <button class="btn-danger" onclick="products=products.filter(x=>x.id!==${p.id});saveAll();renderAdminDashboard();">حذف</button>
            </div>
        </div>`).join('');

    renderAdminOrders();

    const allRev = [];
    Object.entries(reviews).forEach(([pid, arr]) => arr.forEach(r => allRev.push({ pid, ...r })));
    adminReviewsList.innerHTML = allRev.length
        ? allRev.map(r => `<div class="admin-item"><div><strong>${r.author}</strong> (${'★'.repeat(r.rating)}) — ${r.comment}</div><button class="btn-danger" onclick="reviews[${r.pid}]=reviews[${r.pid}].filter(x=>x.id!==${r.id});saveAll();renderAdminDashboard();">حذف</button></div>`).join('')
        : '<p style="padding:16px;background:#fff;border-radius:14px;">لا توجد تقييمات.</p>';
}

function renderAdminOrders() {
    const q = (orderSearchInput?.value || '').toLowerCase();
    const st = orderStatusFilter?.value || 'all';
    const list = orders.filter(o =>
        (st === 'all' || o.status === st) &&
        (o.customer.toLowerCase().includes(q) || o.phone.includes(q))
    );
    adminOrdersList.innerHTML = list.length
        ? list.map(o => `
            <div class="order-card ${o.status}">
                <div class="order-card-top"><strong>#${String(o.id).slice(-5)}</strong><span class="order-badge order-${o.status}">${o.status}</span></div>
                <div class="order-meta">${o.customer} • ${o.phone} • ${o.location}</div>
                <div class="order-items-list">${o.items.map(i => `• ${i.name} ×${i.qty}`).join('<br>')}</div>
                <div class="product-price">${Number(o.total).toLocaleString()} دج</div>
                <div class="order-actions">
                    <button class="btn-success" onclick="orders.find(x=>x.id===${o.id}).status='confirmed';saveAll();renderAdminDashboard();">تأكيد</button>
                    <button class="btn-warning" onclick="orders.find(x=>x.id===${o.id}).status='cancelled';saveAll();renderAdminDashboard();">إلغاء</button>
                    <button class="btn-danger" onclick="orders=orders.filter(x=>x.id!==${o.id});saveAll();renderAdminDashboard();">حذف</button>
                </div>
            </div>`).join('')
        : '<p style="grid-column:1/-1;text-align:center;padding:20px;background:#fff;border-radius:14px;">لا توجد طلبيات.</p>';
}

function closeModal(e, id) { if (e.target.id === id) closeModalById(id); }
function closeModalById(id) { document.getElementById(id).style.display = 'none'; }
function showToast(msg) {
    toast.textContent = msg;
    toast.style.display = 'block';
    clearTimeout(window._tt);
    window._tt = setTimeout(() => toast.style.display = 'none', 2800);
}

applyLanguageUI();