// ===== AutoParts Pro V3 — App Logic =====
let cart = [];
let lang = "ar";
let currentVehicle = null;

// ---- Init ----
function init() {
  fillSelect("fBrand", BRANDS);
  fillSelect("fYear", YEARS.map(String));
  fillSelect("fEngine", ENGINES);
  fillSelect("filterCat", [...new Set(PRODUCTS.map(p => p.cat))]);
  fillSelect("filterBrand", [...new Set(PRODUCTS.map(p => p.brand))]);

  document.getElementById("fBrand").addEventListener("change", e => {
    const b = e.target.value;
    fillSelect("fModel", b ? MODELS[b] || [] : []);
  });
  document.getElementById("findBtn").addEventListener("click", findParts);
  document.getElementById("quickSearchBtn").addEventListener("click", quickSearch);
  document.getElementById("quickSearch").addEventListener("keyup", e => { if (e.key === "Enter") quickSearch(); });
  document.getElementById("filterCat").addEventListener("change", applyFilters);
  document.getElementById("filterBrand").addEventListener("change", applyFilters);
  document.getElementById("langBtn").addEventListener("click", toggleLang);
  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);
  document.getElementById("cartSend").addEventListener("click", sendCartWA);
  document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", closeModal);
  document.getElementById("modalAdd").addEventListener("click", () => { if (modalId) addToCart(modalId); closeModal(); });
  document.getElementById("modalWa").addEventListener("click", () => { if (modalId) { askWA(modalId); closeModal(); } });

  document.getElementById("storeAddress").textContent = STORE.address;
  document.getElementById("storeHours").textContent = STORE.hours;
  const wa = document.getElementById("storeWa");
  wa.href = "https://wa.me/" + STORE.wa.replace(/\D/g, "");
  wa.textContent = STORE.wa;
  document.getElementById("storeEmail").href = "mailto:" + STORE.email;
  document.getElementById("storeEmail").textContent = STORE.email;
  document.getElementById("floatWa").href = "https://wa.me/" + STORE.wa.replace(/\D/g, "");

  renderProducts(PRODUCTS);
  renderReviews();
  renderFAQ();
  applyLang();
}

function fillSelect(id, arr) {
  const sel = document.getElementById(id);
  arr.forEach(v => { const o = document.createElement("option"); o.value = v; o.textContent = v; sel.appendChild(o); });
}

// ---- Search & Filters ----
function quickSearch() {
  const q = document.getElementById("quickSearch").value.trim().toLowerCase();
  if (!q) { renderProducts(PRODUCTS); return; }
  const res = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q) ||
    (p.fr && p.fr.toLowerCase().includes(q)) || p.brand.toLowerCase().includes(q)
  );
  renderProducts(res.length ? res : PRODUCTS);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}
function applyFilters() {
  const fc = document.getElementById("filterCat").value;
  const fb = document.getElementById("filterBrand").value;
  const q = document.getElementById("quickSearch").value.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (!fc || p.cat === fc) && (!fb || p.brand === fb) &&
    (!q || p.name.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q))
  );
  renderProducts(list);
}

// ---- Finder ----
function findParts() {
  const b = document.getElementById("fBrand").value;
  const m = document.getElementById("fModel").value;
  const y = document.getElementById("fYear").value;
  const e = document.getElementById("fEngine").value;
  if (!b || !m) { toast(lang === "ar" ? "اختر الماركة والموديل" : "Choisissez marque et modèle"); return; }
  currentVehicle = `${b} ${m} ${y} ${e}`.trim();
  const matched = PRODUCTS.filter(p => p.compat.some(c => c.includes(b) || c.includes(m) || c.includes("جميع")));
  const list = matched.length ? matched : PRODUCTS.slice(0, 4);
  renderProducts(list);
  document.getElementById("finderNote").textContent = (lang === "ar" ? "قطع متوافقة مع: " : "Pièces pour: ") + currentVehicle;
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ---- Render Products ----
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-img"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.parentNode.innerHTML='${p.imgFallback||'🔧'}'"></div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <div class="card-meta">${lang === "ar" ? "Aftermarket Reference" : "Réf Aftermarket"}: <span class="card-ref">${p.ref}</span></div>
        <div class="card-meta">${lang === "ar" ? "الماركة" : "Marque"}: ${p.brand}</div>
        <div class="card-meta">${lang === "ar" ? "متوافق مع (تجريبي)" : "Compatible (démo)"}: ${p.compat.join("، ")}</div>
        ${p.stock ? `<div class="card-meta" style="color:var(--green)">${p.stock}</div>` : ""}
        <div class="card-price">${p.price}</div>
        <button class="card-btn" onclick="openDetails('${p.id}')">${lang === "ar" ? "تفاصيل" : "Détails"}</button>
        <button class="card-btn" style="background:var(--green);border-color:var(--green);color:#fff" onclick="askWA('${p.id}')">${lang === "ar" ? "استفسر عبر WhatsApp" : "Demander via WhatsApp"}</button>
        <button class="card-btn" style="background:#ff6b00" onclick="addToCart('${p.id}')">${lang === "ar" ? "أضف للسلة" : "Ajouter au panier"}</button>
      </div>`;
    grid.appendChild(card);
  });
}

// ---- Product Details Modal ----
let modalId = null;
function openDetails(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalId = id;
  document.getElementById("modalImg").innerHTML = `<img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.parentNode.textContent='${p.imgFallback||'🔧'}'">`;
  document.getElementById("modalName").textContent = p.name;
  document.getElementById("modalMeta").innerHTML = `
    <div>${lang === "ar" ? "Aftermarket Reference" : "Réf Aftermarket"}: <b>${p.ref}</b></div>
    <div>${lang === "ar" ? "الماركة" : "Marque"}: <b>${p.brand}</b></div>
    <div>${lang === "ar" ? "التصنيف" : "Catégorie"}: ${p.cat}</div>
    <div>${lang === "ar" ? "متوافق مع (تجريبي)" : "Compatible (démo)"}: ${p.compat.join("، ")}</div>
    ${p.stock ? `<div style="color:var(--green)">${p.stock}</div>` : ""}
    <div class="card-price">${p.price}</div>`;
  document.getElementById("modalDesc").textContent = p.desc || (lang === "ar" ? "قطعة عالية الجودة. (بيانات تجريبية)." : "Pièce de qualité. (données de démo).");
  document.getElementById("productModal").classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
}
function closeModal() {
  document.getElementById("productModal").classList.remove("open");
  document.getElementById("modalOverlay").classList.remove("open");
  modalId = null;
}

// ---- WhatsApp from product ----
function askWA(id) {
  const p = PRODUCTS.find(x => x.id === id);
  let msg = `مرحباً، أرغب في الاستفسار عن:\nالقطعة: ${p.name}\nالمرجع: ${p.ref}\nالماركة: ${p.brand}`;
  if (currentVehicle) msg += `\nالسيارة: ${currentVehicle}`;
  window.open("https://wa.me/" + STORE.wa.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank");
}

// ---- Cart ----
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  cart.push(p);
  updateCartCount();
  toast(lang === "ar" ? "تمت الإضافة للسلة" : "Ajouté au panier");
}
function updateCartCount() { document.getElementById("cartCount").textContent = cart.length; }
function openCart() {
  const box = document.getElementById("cartItems");
  box.innerHTML = "";
  if (!cart.length) { box.innerHTML = "<p style='color:#999'>السلة فارغة</p>"; }
  cart.forEach((p, i) => {
    const d = document.createElement("div");
    d.className = "cart-item";
    d.innerHTML = `<span>${p.name}<br><small>${p.ref}</small></span><button onclick="removeCart(${i})">✕</button>`;
    box.appendChild(d);
  });
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}
function removeCart(i) { cart.splice(i, 1); updateCartCount(); openCart(); }
function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}
function sendCartWA() {
  if (!cart.length) { toast(lang === "ar" ? "السلة فارغة" : "Panier vide"); return; }
  let msg = lang === "ar" ? "طلب قطع غيار:\n" : "Demande de pièces:\n";
  cart.forEach((p, i) => { msg += `${i + 1}. ${p.name} | ${lang === "ar" ? "المرجع" : "Réf"}: ${p.ref} | ${p.price}\n`; });
  if (currentVehicle) msg += `\nالسيارة: ${currentVehicle}`;
  msg += `\n${lang === "ar" ? "الاسم/الهاتف:" : "Nom/tél:"} _`;
  window.open("https://wa.me/" + STORE.wa.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank");
}

// ---- Reviews & FAQ ----
function renderReviews() {
  const g = document.getElementById("reviewsGrid");
  REVIEWS.forEach(r => {
    const s = "★".repeat(r.stars) + "☆".repeat(5 - r.stars);
    const d = document.createElement("div");
    d.className = "review-card";
    d.innerHTML = `<div class="review-stars">${s}</div><div class="review-name">${r.name}</div><div class="review-text">${r.text}</div>`;
    g.appendChild(d);
  });
}
function renderFAQ() {
  const l = document.getElementById("faqList");
  FAQ.forEach(f => {
    const d = document.createElement("div");
    d.className = "faq-item";
    d.innerHTML = `<div class="faq-q">${f.q} <span>+</span></div><div class="faq-a">${f.a}</div>`;
    d.querySelector(".faq-q").addEventListener("click", () => d.classList.toggle("open"));
    l.appendChild(d);
  });
}

// ---- Language ----
function toggleLang() {
  lang = lang === "ar" ? "fr" : "ar";
  document.getElementById("langBtn").textContent = lang === "ar" ? "FR" : "AR";
  applyLang();
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar]").forEach(el => {
    el.textContent = lang === "ar" ? el.dataset.ar : (el.dataset.fr || el.dataset.ar);
  });
  document.querySelectorAll("[data-ar-ph]").forEach(el => {
    el.placeholder = lang === "ar" ? el.dataset.arPh : (el.dataset.frPh || el.dataset.arPh);
  });
}

document.addEventListener("DOMContentLoaded", init);
