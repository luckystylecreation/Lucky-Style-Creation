// Default Store Data
const DEFAULT_COLLECTION_IMAGES = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80"
];

const DEFAULT_DATA = {
  shopName: "Lucky Style Creation",
  bannerTitle: "স্টাইলিশ ফ্যাশন কালেকশন",
  bannerSubtitle: "সারা বাংলাদেশে দ্রুত হোম ডেলিভারি",
  categories: ["Men", "Women", "Shoes", "Accessories"],
  collectionImages: DEFAULT_COLLECTION_IMAGES,
  products: [
    {
      id: 1,
      name: "Navy Wool Slim Fit Blazer",
      category: "Men",
      price: 1550,
      oldPrice: 2200,
      stock: 14,
      sold: 85,
      img1: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80",
      img2: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80",
      sizes: ["M", "L", "XL", "XXL"],
      colors: ["Navy Blue", "Black"]
    },
    {
      id: 2,
      name: "Walkaroo Sporty Running Shoes",
      category: "Shoes",
      price: 540,
      oldPrice: 1200,
      stock: 25,
      sold: 210,
      img1: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
      img2: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80",
      sizes: ["40", "41", "42", "43"],
      colors: ["Red/Black", "Blue/White"]
    },
    {
      id: 3,
      name: "Gold Thread Silk Saree",
      category: "Women",
      price: 2450,
      oldPrice: 3200,
      stock: 9,
      sold: 64,
      img1: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80",
      img2: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80",
      sizes: ["Free Size"],
      colors: ["Maroon", "Royal Blue"]
    },
    {
      id: 4,
      name: "Smart Fitness Watch Pro",
      category: "Accessories",
      price: 890,
      oldPrice: 2500,
      stock: 30,
      sold: 340,
      img1: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
      img2: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&q=80",
      sizes: ["Standard"],
      colors: ["Black", "Silver"]
    }
  ],
  delivery: { inside: 60, outside: 120 },
  payments: [
    { id: "cod", name: "Cash on Delivery", enabled: true, instruction: "পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে টাকা পরিশোধ করুন।" },
    { id: "bkash", name: "bKash (Send Money)", enabled: true, instruction: "01776824385 (Personal) নম্বরে Send Money করে নিচে ট্রানজেকশন আইডি দিন।" },
    { id: "nagad", name: "Nagad (Send Money)", enabled: true, instruction: "01776824385 (Personal) নম্বরে Send Money করে নিচে ট্রানজেকশন আইডি দিন।" },
    { id: "rocket", name: "Rocket (Send Money)", enabled: false, instruction: "017768243857 (Personal) নম্বরে Send Money করে নিচে ট্রানজেকশন আইডি দিন।" },
    { id: "debit_card", name: "Debit Card", enabled: false, instruction: "ডেবিট কার্ড পেমেন্টের জন্য সাপোর্টে যোগাযোগ করুন বা ট্রানজেকশন রেফারেন্স দিন।" }
  ],
  socials: [
    { id: 1, name: "Telegram Support", url: "https://t.me/" },
    { id: 2, name: "WhatsApp Helpline", url: "https://wa.me/8801776824385" },
    { id: 3, name: "Facebook Page", url: "https://facebook.com" },
    { id: 4, name: "YouTube Channel", url: "https://youtube.com" }
  ],
  promo: {
    img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=200&q=80",
    tag: "FREE"
  },
  chats: [],
  userSession: null,
  userProfile: {
    name: "গ্রাহক অ্যাকাউন্ট",
    phone: "",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"
  },
  orders: [],
  cart: []
};

// Firebase Initialize (Lucky Style Creation)
const firebaseConfig = {
  apiKey: "AIzaSyD3IIdJw84bJhXAUW7Plx-znYS7WG79mEM",
  authDomain: "lucky-style-creation.firebaseapp.com",
  projectId: "lucky-style-creation",
  storageBucket: "lucky-style-creation.firebasestorage.app",
  messagingSenderId: "742202606355",
  appId: "1:742202606355:web:ae641583a01ac2417c10e6"
};

let auth = null;
let db = null;
if (typeof firebase !== "undefined") {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  auth = firebase.auth();
  db = firebase.firestore();
}

// Load or Initialize State
let savedStore = JSON.parse(localStorage.getItem("luckyStyleStore") || "null");
let store = {
  ...DEFAULT_DATA,
  ...(savedStore || {}),
  categories: Array.isArray(savedStore?.categories) && savedStore.categories.length > 0
    ? savedStore.categories
    : [...DEFAULT_DATA.categories],
  collectionImages: Array.isArray(savedStore?.collectionImages)
    ? savedStore.collectionImages
    : [...DEFAULT_COLLECTION_IMAGES],
  delivery: { ...DEFAULT_DATA.delivery, ...(savedStore?.delivery || {}) },
  payments: Array.isArray(savedStore?.payments) && savedStore.payments.length > 0
    ? savedStore.payments
    : [...DEFAULT_DATA.payments],
  socials: Array.isArray(savedStore?.socials) ? savedStore.socials : [...DEFAULT_DATA.socials],
  promo: { ...DEFAULT_DATA.promo, ...(savedStore?.promo || {}) },
  chats: Array.isArray(savedStore?.chats) ? savedStore.chats : [],
  userProfile: { ...DEFAULT_DATA.userProfile, ...(savedStore?.userProfile || {}) },
  orders: Array.isArray(savedStore?.orders) ? savedStore.orders : [],
  cart: Array.isArray(savedStore?.cart) ? savedStore.cart : []
};

function saveStore() {
  localStorage.setItem("luckyStyleStore", JSON.stringify(store));
}

let currentCategory = "All";
let currentSort = "default";
let checkoutItems = [];
let selectedSize = "";
let selectedColor = "";
let orderToCancelId = null;

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("productGrid")) {
    renderCategoryTabs();
    renderCollectionGallery();
    renderProducts();
    renderOffers();
    renderSocialLinks();
    renderChatMessages();
    renderUserProfileUI();
    updateCartBadge();
    renderUserOrders("All");
    loadPromoBanner();
    if (!store.userSession) {
      openAuthModal();
    }
  }
  if (document.getElementById("adminProductList")) {
    renderAdminAll();
  }
});

// Toast Notification
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 2500);
}

// Auth & Profile Management (Firebase Auth + Firestore Role Check)
function openAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.style.display = "flex";
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.style.display = "none";
}

async function submitSignIn() {
  const identifierEl = document.getElementById("authIdentifier");
  const passwordEl = document.getElementById("authPassword");
  const identifier = (identifierEl?.value || "").trim();
  const password = (passwordEl?.value || "").trim();

  if (!identifier || !password) {
    showToast("ইমেইল এবং পাসওয়ার্ড দিন!");
    return;
  }

  if (!identifier.includes("@")) {
    showToast("সঠিক ইমেইল ঠিকানা লিখুন!");
    return;
  }

  if (!auth || !db) {
    showToast("Firebase SDK লোড হয়নি!");
    return;
  }

  try {
    showToast("যাচাই করা হচ্ছে...");
    const userCredential = await auth.signInWithEmailAndPassword(identifier, password);
    const user = userCredential.user;

    const userDoc = await db.collection("users").doc(user.uid).get();
    const userData = userDoc.exists ? userDoc.data() : {};
    const role = userData.role || "user";

    store.userSession = {
      uid: user.uid,
      identifier: user.email,
      role: role,
      provider: "Firebase Email",
      signedInAt: new Date().toISOString()
    };

    if (!store.userProfile.name || store.userProfile.name === "গ্রাহক অ্যাকাউন্ট") {
      store.userProfile.name = userData.name || user.email.split("@")[0];
    }

    saveStore();
    renderUserProfileUI();
    closeAuthModal();
    showToast(role === "admin" ? "অ্যাডমিন হিসেবে লগইন সফল!" : "সফলভাবে সাইন ইন হয়েছে!");
  } catch (error) {
    console.error("Login Error:", error);
    if (
      error.code === "auth/user-not-found" ||
      error.code === "auth/wrong-password" ||
      error.code === "auth/invalid-credential" ||
      error.code === "auth/invalid-email"
    ) {
      showToast("ইমেইল বা পাসওয়ার্ড ভুল হয়েছে!");
    } else if (error.code === "auth/too-many-requests") {
      showToast("অনেকবার ভুল চেষ্টা করা হয়েছে, কিছুক্ষণ পর চেষ্টা করুন।");
    } else {
      showToast("লগইন ব্যর্থ হয়েছে: " + error.message);
    }
  }
}

async function signInWithGoogle() {
  if (!auth || !db) {
    showToast("Firebase SDK লোড হয়নি!");
    return;
  }

  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const result = await auth.signInWithPopup(provider);
    const user = result.user;

    const userRef = db.collection("users").doc(user.uid);
    const snap = await userRef.get();

    let role = "user";
    if (!snap.exists) {
      await userRef.set({
        name: user.displayName || "Google Customer",
        email: user.email,
        role: "user",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    } else {
      role = snap.data()?.role || "user";
    }

    store.userSession = {
      uid: user.uid,
      identifier: user.email,
      role: role,
      provider: "Google",
      signedInAt: new Date().toISOString()
    };

    if (!store.userProfile.name || store.userProfile.name === "গ্রাহক অ্যাকাউন্ট") {
      store.userProfile.name = user.displayName || "Google Customer";
    }

    saveStore();
    renderUserProfileUI();
    closeAuthModal();
    showToast("Google দিয়ে সাইন ইন সম্পন্ন হয়েছে!");
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    showToast("Google সাইন ইন ব্যর্থ হয়েছে!");
  }
}

async function handleForgotPassword() {
  const identifier = (document.getElementById("authIdentifier")?.value || "").trim();
  if (!identifier || !identifier.includes("@")) {
    showToast("পাসওয়ার্ড রিসেট করতে সঠিক ইমেইল লিখুন!");
    return;
  }

  if (!auth) {
    showToast("Firebase Auth লোড হয়নি!");
    return;
  }

  try {
    await auth.sendPasswordResetEmail(identifier);
    showToast(`"${identifier}" ঠিকানায় পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে।`);
  } catch (error) {
    console.error("Reset Error:", error);
    showToast("রিসেট ইমেইল পাঠানো যায়নি!");
  }
}

async function signOutUser() {
  try {
    if (auth) await auth.signOut();
  } catch (e) {
    console.error("Sign out error:", e);
  }
  store.userSession = null;
  saveStore();
  renderUserProfileUI();
  openAuthModal();
  showToast("আপনি সাইন আউট হয়েছেন।");
}

function renderUserProfileUI() {
  const nameEl = document.getElementById("userDisplayName");
  const phoneEl = document.getElementById("userDisplayPhone");
  const avatarEl = document.getElementById("userAvatarImg");
  const editNameEl = document.getElementById("setProfileName");
  const editPhoneEl = document.getElementById("setProfilePhone");
  const editPhotoEl = document.getElementById("setProfilePhoto");

  if (nameEl) nameEl.textContent = store.userProfile.name || "গ্রাহক অ্যাকাউন্ট";
  if (phoneEl) {
    phoneEl.textContent = store.userSession?.identifier
      ? `${store.userSession.identifier} (${store.userSession.provider || "Account"})`
      : (store.userProfile.phone || "সাইন ইন করুন");
  }
  if (avatarEl && store.userProfile.photo) avatarEl.src = store.userProfile.photo;
  if (editNameEl) editNameEl.value = store.userProfile.name || "";
  if (editPhoneEl) editPhoneEl.value = store.userProfile.phone || "";
  if (editPhotoEl) editPhotoEl.value = store.userProfile.photo || "";
}

function handleProfilePhotoFile(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const editPhotoEl = document.getElementById("setProfilePhoto");
    const avatarEl = document.getElementById("userAvatarImg");
    if (editPhotoEl) editPhotoEl.value = reader.result;
    if (avatarEl) avatarEl.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function saveProfileSettings() {
  const nameVal = (document.getElementById("setProfileName")?.value || "").trim();
  const phoneVal = (document.getElementById("setProfilePhone")?.value || "").trim();
  const photoVal = (document.getElementById("setProfilePhoto")?.value || "").trim();

  store.userProfile = {
    name: nameVal || store.userProfile.name || "গ্রাহক অ্যাকাউন্ট",
    phone: phoneVal || store.userProfile.phone || "",
    photo: photoVal || store.userProfile.photo || DEFAULT_DATA.userProfile.photo
  };
  saveStore();
  renderUserProfileUI();
  closeModal("settingsModal");
  showToast("প্রোফাইল আপডেট হয়েছে!");
}

function openSettingsModal() {
  renderUserProfileUI();
  const modal = document.getElementById("settingsModal");
  if (modal) modal.style.display = "block";
}

// Collection / Banner Gallery
function renderCollectionGallery() {
  const gallery = document.getElementById("collectionGallery");
  const titleEl = document.getElementById("bannerTitleText");
  const subEl = document.getElementById("bannerSubtitleText");

  if (titleEl && store.bannerTitle) titleEl.textContent = store.bannerTitle;
  if (subEl && store.bannerSubtitle) subEl.textContent = store.bannerSubtitle;

  if (!gallery) return;
  const imgs = store.collectionImages || [];
  if (imgs.length === 0) {
    gallery.innerHTML = `<p class="muted-text">কালেকশন ইমেজ যোগ করা হয়নি।</p>`;
    return;
  }
  gallery.innerHTML = imgs.map((url, idx) => `
    <div class="collection-slide">
      <img src="${url}" alt="Collection ${idx + 1}" />
    </div>
  `).join("");
}

// Categories
function renderCategoryTabs() {
  const container = document.getElementById("categoryTabs");
  if (!container) return;
  const allCats = ["All", ...(store.categories || [])];
  if (!allCats.includes(currentCategory)) currentCategory = "All";

  container.innerHTML = allCats.map(cat => `
    <button class="cat-pill ${currentCategory === cat ? "active" : ""}" onclick="filterCategory('${cat.replace(/'/g, "\\'")}', this)">
      ${cat === "All" ? "সব প্রোডাক্ট" : cat}
    </button>
  `).join("");
}

// Floating Promo Banner
function loadPromoBanner() {
  const img = document.getElementById("promoImg");
  const tag = document.getElementById("promoTagText");
  if (img && store.promo) {
    img.src = store.promo.img;
    if (tag) tag.textContent = store.promo.tag;
  }
}

function closeFloatingPromo() {
  const el = document.getElementById("floatingPromo");
  if (el) el.style.display = "none";
}

// Navigation Tabs
function switchTab(tabName, btnEl) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
  const target = document.getElementById("tab-" + tabName);
  if (target) target.classList.add("active");

  if (btnEl) {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  if (tabName === "cart") renderCart();
  if (tabName === "account") {
    renderUserProfileUI();
    renderUserOrders("All");
  }
  if (tabName === "messages") renderChatMessages();
}

// Calculate Discount Percentage & Badge Class (<50% Yellow/Black, >=50% Red/White)
function getDiscountHTML(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return "";
  const pct = Math.round(((oldPrice - price) / oldPrice) * 100);
  const badgeClass = pct >= 50 ? "discount-over-50" : "discount-under-50";
  return `<span class="discount-badge ${badgeClass}">-${pct}%</span>`;
}

// Render Products on Home
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const query = (document.getElementById("searchInput")?.value || "").toLowerCase();

  let list = store.products.filter(p => {
    const matchCat = currentCategory === "All" || p.category === currentCategory;
    const matchQuery = p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (currentSort === "sales") list.sort((a, b) => b.sold - a.sold);
  if (currentSort === "price-asc") list.sort((a, b) => a.price - a.price);
  if (currentSort === "price-desc") list.sort((a, b) => b.price - a.price);

  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:30px; color:#64748b;">কোনো প্রোডাক্ট পাওয়া যায়নি!</p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      ${getDiscountHTML(p.price, p.oldPrice)}
      <div class="dual-img-box" onclick="openProductModal(${p.id})">
        <img src="${p.img1}" alt="${p.name}">
        <img src="${p.img2 || p.img1}" alt="${p.name}">
      </div>
      <div class="p-info">
        <div class="p-title" onclick="openProductModal(${p.id})">${p.name}</div>
        <div class="p-meta">${p.category} • Sold: ${p.sold}</div>
        <div class="p-price-row">
          <span class="p-price">৳${p.price}</span>
          ${p.oldPrice ? `<span class="p-old-price">৳${p.oldPrice}</span>` : ""}
        </div>
        <div class="card-actions">
          <button class="btn-cart" onclick="quickAddToCart(${p.id})">Add to Cart</button>
          <button class="btn-buy" onclick="openProductModal(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join("");
}

function handleSearch() {
  switchTab("home");
  renderProducts();
}

function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll("#categoryTabs .cat-pill").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderProducts();
}

function sortProducts(type, btn) {
  currentSort = type;
  document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderProducts();
}

// Render Super Deals (>=40% Discount)
function renderOffers() {
  const grid = document.getElementById("offerGrid");
  if (!grid) return;
  const deals = store.products.filter(p => p.oldPrice && ((p.oldPrice - p.price) / p.oldPrice) * 100 >= 40);
  grid.innerHTML = deals.map(p => `
    <div class="product-card">
      ${getDiscountHTML(p.price, p.oldPrice)}
      <div class="dual-img-box" onclick="openProductModal(${p.id})">
        <img src="${p.img1}" alt="${p.name}">
        <img src="${p.img2 || p.img1}" alt="${p.name}">
      </div>
      <div class="p-info">
        <div class="p-title">${p.name}</div>
        <div class="p-price-row">
          <span class="p-price">৳${p.price}</span>
          <span class="p-old-price">৳${p.oldPrice}</span>
        </div>
        <div class="card-actions">
          <button class="btn-cart" onclick="quickAddToCart(${p.id})">Add to Cart</button>
          <button class="btn-buy" onclick="openProductModal(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join("");
}

// Product Details Modal (Sizes, Colors, Chat, Buy Now, Add to Cart)
function openProductModal(id) {
  const p = store.products.find(item => item.id === id);
  if (!p) return;

  selectedSize = p.sizes[0] || "Standard";
  selectedColor = p.colors[0] || "Default";

  const body = document.getElementById("productModalBody");
  body.innerHTML = `
    <div class="dual-img-box" style="height:220px;">
      <img src="${p.img1}">
      <img src="${p.img2 || p.img1}">
    </div>
    <div class="card-box">
      <div class="p-price-row">
        <span class="p-price" style="font-size:22px;">৳${p.price}</span>
        ${p.oldPrice ? `<span class="p-old-price">৳${p.oldPrice}</span>` : ""}
      </div>
      <h3>${p.name}</h3>
      <p class="muted-text">স্টক: ${p.stock} টি | বিক্রি হয়েছে: ${p.sold} টি</p>

      <strong>সাইজ নির্বাচন করুন:</strong>
      <div class="variation-chips" id="sizeChips">
        ${p.sizes.map((s, i) => `<span class="chip ${i===0?'selected':''}" onclick="selectChip(this, 'size', '${s}')">${s}</span>`).join("")}
      </div>

      <strong>কালার নির্বাচন করুন:</strong>
      <div class="variation-chips" id="colorChips">
        ${p.colors.map((c, i) => `<span class="chip ${i===0?'selected':''}" onclick="selectChip(this, 'color', '${c}')">${c}</span>`).join("")}
      </div>

      <div style="display:grid; grid-template-columns: 1fr 2fr 2fr; gap:8px; margin-top:14px;">
        <button class="btn-primary" onclick="closeModal('productModal'); switchTab('messages');"><i class="fa-solid fa-comment-dots"></i> Chat</button>
        <button class="btn-cart" style="padding:12px; font-size:13px;" onclick="addWithVariation(${p.id})">Add to Cart</button>
        <button class="btn-buy" style="padding:12px; font-size:13px;" onclick="buyNowDirect(${p.id})">Buy Now</button>
      </div>
    </div>
  `;
  document.getElementById("productModal").style.display = "block";
}

function selectChip(el, type, val) {
  el.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");
  if (type === "size") selectedSize = val;
  if (type === "color") selectedColor = val;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
}

// Cart Functions
function quickAddToCart(id) {
  const p = store.products.find(item => item.id === id);
  if (!p) return;
  store.cart.push({ ...p, qty: 1, size: p.sizes[0] || "Standard", color: p.colors[0] || "Default" });
  saveStore();
  updateCartBadge();
  showToast("কার্টে যোগ করা হয়েছে!");
}

function addWithVariation(id) {
  const p = store.products.find(item => item.id === id);
  if (!p) return;
  store.cart.push({ ...p, qty: 1, size: selectedSize, color: selectedColor });
  saveStore();
  updateCartBadge();
  closeModal("productModal");
  showToast("কার্টে যোগ করা হয়েছে!");
}

function updateCartBadge() {
  const count = store.cart.length;
  const navBadge = document.getElementById("navCartCount");
  const headBadge = document.getElementById("cartHeaderCount");
  if (navBadge) navBadge.textContent = count;
  if (headBadge) headBadge.textContent = count;
}

function renderCart() {
  const list = document.getElementById("cartItemsList");
  const box = document.getElementById("cartSummaryBox");
  if (!list || !box) return;
  if (store.cart.length === 0) {
    list.innerHTML = `<div class="card-box" style="text-align:center; padding:30px;">আপনার কার্ট খালি!</div>`;
    box.style.display = "none";
    return;
  }
  let sub = 0;
  list.innerHTML = store.cart.map((item, idx) => {
    sub += item.price * item.qty;
    return `
      <div class="card-box" style="display:flex; gap:10px; align-items:center;">
        <img src="${item.img1}" style="width:60px; height:60px; object-fit:cover; border-radius:6px;">
        <div style="flex:1;">
          <div style="font-size:13px; font-weight:700;">${item.name}</div>
          <div class="muted-text">Size: ${item.size} | Color: ${item.color}</div>
          <strong style="color:#0056d2;">৳${item.price}</strong>
        </div>
        <button onclick="removeCartItem(${idx})" style="background:none; border:none; color:#e53935; font-size:16px;"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join("");
  document.getElementById("cartSubtotal").textContent = "৳" + sub;
  box.style.display = "block";
}

function removeCartItem(idx) {
  store.cart.splice(idx, 1);
  saveStore();
  updateCartBadge();
  renderCart();
}

// Checkout & Order Placement
function buyNowDirect(id) {
  const p = store.products.find(item => item.id === id);
  if (!p) return;
  checkoutItems = [{ ...p, qty: 1, size: selectedSize, color: selectedColor }];
  closeModal("productModal");
  openCheckoutModal();
}

function openCheckoutFromCart() {
  checkoutItems = [...store.cart];
  openCheckoutModal();
}

function openCheckoutModal() {
  const container = document.getElementById("paymentMethodsContainer");
  const activePayments = store.payments.filter(pm => pm.enabled);

  container.innerHTML = activePayments.map((pm, idx) => `
    <label class="payment-option-item">
      <input type="radio" name="payMethod" value="${pm.id}" ${idx===0?'checked':''} onchange="showPayInstruction('${pm.id}')">
      <strong>${pm.name}</strong>
    </label>
  `).join("");

  if (activePayments.length > 0) showPayInstruction(activePayments[0].id);
  updateCheckoutTotal();
  document.getElementById("checkoutModal").style.display = "block";
}

function showPayInstruction(id) {
  const pm = store.payments.find(p => p.id === id);
  const box = document.getElementById("paymentInstructionBox");
  if (!pm || !box) return;
  box.style.display = "block";
  box.innerHTML = `
    <p>${pm.instruction}</p>
    ${pm.id !== "cod" ? `<input type="text" id="trxIdInput" class="form-input" style="margin-top:6px;" placeholder="Transaction ID (TrxID) লিখুন">` : ""}
  `;
}

function updateCheckoutTotal() {
  const area = document.getElementById("deliveryArea")?.value || "outside";
  const delCharge = area === "inside" ? Number(store.delivery.inside) : Number(store.delivery.outside);
  const sub = checkoutItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const subEl = document.getElementById("chkSubtotal");
  const delEl = document.getElementById("chkDelivery");
  const totEl = document.getElementById("chkTotal");
  if (subEl) subEl.textContent = "৳" + sub;
  if (delEl) delEl.textContent = "৳" + delCharge;
  if (totEl) totEl.textContent = "৳" + (sub + delCharge);
}

function placeOrder() {
  const name = (document.getElementById("custName")?.value || "").trim();
  const phone = (document.getElementById("custPhone")?.value || "").trim();
  const address = (document.getElementById("custAddress")?.value || "").trim();
  const payRadio = document.querySelector('input[name="payMethod"]:checked');

  if (!name || !phone || !address || !payRadio) {
    showToast("সব তথ্য সঠিকভাবে পূরণ করুন!");
    return;
  }

  const pm = store.payments.find(p => p.id === payRadio.value);
  const trxInput = document.getElementById("trxIdInput");
  if (pm && pm.id !== "cod" && (!trxInput || !trxInput.value.trim())) {
    showToast("পেমেন্টের Transaction ID দিন!");
    return;
  }

  const area = document.getElementById("deliveryArea")?.value || "outside";
  const delCharge = area === "inside" ? Number(store.delivery.inside) : Number(store.delivery.outside);
  const sub = checkoutItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const newOrder = {
    orderId: "LS-" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString("bn-BD"),
    customer: { name, phone, address },
    items: checkoutItems,
    total: sub + delCharge,
    paymentMethod: pm ? pm.name : "Cash on Delivery",
    trxId: trxInput ? trxInput.value.trim() : "COD",
    status: "Pending"
  };

  store.orders.unshift(newOrder);
  store.cart = [];
  saveStore();
  updateCartBadge();
  closeModal("checkoutModal");
  showToast("অর্ডার সফলভাবে সম্পন্ন হয়েছে!");
  switchTab("account");
}

// User Orders & Cancel System
function renderUserOrders(filterStatus) {
  const counts = { "Pending": 0, "To Pay": 0, "To Ship": 0, "To Receive": 0, "To Review": 0, "Cancelled": 0 };
  store.orders.forEach(o => { if (counts[o.status] !== undefined) counts[o.status]++; });

  if (document.getElementById("count-Pending")) document.getElementById("count-Pending").textContent = counts["Pending"];
  if (document.getElementById("count-ToPay")) document.getElementById("count-ToPay").textContent = counts["To Pay"];
  if (document.getElementById("count-ToShip")) document.getElementById("count-ToShip").textContent = counts["To Ship"];
  if (document.getElementById("count-ToReceive")) document.getElementById("count-ToReceive").textContent = counts["To Receive"];
  if (document.getElementById("count-ToReview")) document.getElementById("count-ToReview").textContent = counts["To Review"];
  if (document.getElementById("count-Cancelled")) document.getElementById("count-Cancelled").textContent = counts["Cancelled"];

  const container = document.getElementById("userOrdersList");
  if (!container) return;
  const filtered = filterStatus === "All" ? store.orders : store.orders.filter(o => o.status === filterStatus);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="card-box" style="text-align:center; color:#64748b;">এই ক্যাটাগরিতে কোনো অর্ডার নেই।</div>`;
    return;
  }

  container.innerHTML = filtered.map(o => `
    <div class="card-box">
      <div class="box-title-row">
        <strong>Order #${o.orderId}</strong>
        <span class="badge-pill" style="background:#eef5ff; color:#0056d2;">${o.status}</span>
      </div>
      <div class="muted-text">তারিখ: ${o.date} | পেমেন্ট: ${o.paymentMethod}</div>
      ${o.items.map(i => `<div style="font-size:13px; margin:4px 0;">• ${i.name} (${i.size}, ${i.color}) - ৳${i.price}</div>`).join("")}
      <div class="box-title-row" style="margin-top:8px; border-top:1px solid #eee; padding-top:8px;">
        <strong>মোট: ৳${o.total}</strong>
        ${(o.status === "Pending" || o.status === "To Pay" || o.status === "To Ship") ? `<button class="btn-buy" onclick="openCancelModal('${o.orderId}')">Cancel Order</button>` : ""}
      </div>
    </div>
  `).join("");
}

function filterOrders(status) {
  renderUserOrders(status);
}

function openCancelModal(orderId) {
  orderToCancelId = orderId;
  document.getElementById("cancelModal").style.display = "block";
}

function confirmCancelOrder() {
  const order = store.orders.find(o => o.orderId === orderToCancelId);
  if (order) {
    order.status = "Cancelled";
    order.cancelReason = document.getElementById("cancelReason").value;
    saveStore();
    renderUserOrders("All");
    closeModal("cancelModal");
    showToast("অর্ডার বাতিল করা হয়েছে।");
  }
}

// Social Links & Live Chat (With Admin Reply Sync)
function renderSocialLinks() {
  const grid = document.getElementById("customerSocialLinks");
  if (!grid) return;
  grid.innerHTML = store.socials.map(s => `
    <a href="${s.url}" target="_blank" class="social-link-btn">
      <i class="fa-solid fa-headset"></i> ${s.name}
    </a>
  `).join("");
}

function renderChatMessages() {
  const box = document.getElementById("chatMessages");
  if (!box) return;

  const welcome = `<div class="msg admin">আসসালামু আলাইকুম! Lucky Style Creation-এ আপনাকে স্বাগতম। কীভাবে সাহায্য করতে পারি?</div>`;
  const list = store.chats || [];
  if (list.length === 0) {
    box.innerHTML = welcome;
    return;
  }

  box.innerHTML = welcome + list.map(c => `
    <div class="msg user">${c.text}</div>
    ${c.reply ? `<div class="msg admin"><strong>Admin Reply:</strong> ${c.reply}</div>` : ""}
  `).join("");
  box.scrollTop = box.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById("chatInput");
  const txt = (input?.value || "").trim();
  if (!txt) return;

  store.chats.push({
    id: Date.now(),
    sender: store.userProfile?.name || store.userSession?.identifier || "Customer",
    text: txt,
    reply: "",
    time: new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" })
  });
  saveStore();
  input.value = "";
  renderChatMessages();
}

// ================= ADMIN PANEL FUNCTIONS =================
function showAdminSection(secId, btn) {
  document.querySelectorAll(".admin-sec").forEach(s => s.classList.remove("active"));
  const sec = document.getElementById(secId);
  if (sec) sec.classList.add("active");
  document.querySelectorAll(".admin-tabs .cat-pill").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
}

function renderAdminAll() {
  const catBox = document.getElementById("adminCategoryList");
  if (catBox) {
    catBox.innerHTML = (store.categories || []).map((cat, idx) => `
      <span class="cat-pill active" style="display:inline-flex; align-items:center; gap:6px; margin:2px;">
        <span>${cat}</span>
        <button onclick="adminDeleteCategory(${idx})" style="background:none; border:none; color:#fff; font-weight:bold; cursor:pointer;">✕</button>
      </span>
    `).join("");
  }

  if (document.getElementById("admBannerTitle")) document.getElementById("admBannerTitle").value = store.bannerTitle || "";
  if (document.getElementById("admBannerSubtitle")) document.getElementById("admBannerSubtitle").value = store.bannerSubtitle || "";

  const colBox = document.getElementById("adminCollectionList");
  if (colBox) {
    const imgs = store.collectionImages || [];
    colBox.innerHTML = imgs.length === 0
      ? `<p class="muted-text">কোনো কালেকশন ইমেজ নেই।</p>`
      : imgs.map((url, idx) => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; border-bottom:1px solid #eee;">
            <div style="display:flex; align-items:center; gap:8px; min-width:0;">
              <img src="${url}" style="width:48px; height:48px; object-fit:cover; border-radius:6px; flex-shrink:0;">
              <small style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${url}</small>
            </div>
            <button class="btn-buy" onclick="adminDeleteCollectionImage(${idx})">Delete</button>
          </div>
        `).join("");
  }

  document.getElementById("adminProductList").innerHTML = store.products.map(p => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #eee;">
      <div>
        <strong>${p.name}</strong><br>
        <small>৳${p.price} (আগের দাম: ৳${p.oldPrice || 0}) | স্টক: ${p.stock}</small>
      </div>
      <button class="btn-buy" onclick="adminDeleteProduct(${p.id})">Delete</button>
    </div>
  `).join("");

  const orderStatuses = ["Pending", "To Pay", "To Ship", "To Receive", "To Review", "Cancelled"];
  document.getElementById("adminOrderList").innerHTML = store.orders.length === 0 ? "<p>কোনো অর্ডার নেই</p>" : store.orders.map(o => `
    <div style="padding:10px 0; border-bottom:1px solid #eee;">
      <strong>#${o.orderId} - ${o.customer.name} (${o.customer.phone})</strong><br>
      <small>ঠিকানা: ${o.customer.address} | পেমেন্ট: ${o.paymentMethod} (${o.trxId}) | মোট: ৳${o.total}</small>
      <select class="form-input" style="margin-top:6px;" onchange="adminChangeOrderStatus('${o.orderId}', this.value)">
        ${orderStatuses.map(st => `<option value="${st}" ${(o.status || "Pending")===st?'selected':''}>${st}</option>`).join("")}
      </select>
    </div>
  `).join("");

  document.getElementById("admInsideCharge").value = store.delivery.inside;
  document.getElementById("admOutsideCharge").value = store.delivery.outside;

  document.getElementById("adminPaymentList").innerHTML = store.payments.map((pm, idx) => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #eee;">
      <div>
        <strong>${pm.name}</strong><br>
        <small>${pm.instruction}</small>
      </div>
      <button class="${pm.enabled ? 'btn-primary' : 'btn-buy'}" onclick="adminTogglePayment(${idx})">
        ${pm.enabled ? 'ON' : 'OFF'}
      </button>
    </div>
  `).join("");

  document.getElementById("admPromoImg").value = store.promo.img;
  document.getElementById("admPromoTag").value = store.promo.tag;

  document.getElementById("adminSocialList").innerHTML = store.socials.map((s, idx) => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 0; border-bottom:1px solid #eee;">
      <span><strong>${s.name}</strong>: <small>${s.url}</small></span>
      <button class="btn-buy" onclick="adminDeleteSocial(${idx})">Remove</button>
    </div>
  `).join("");

  const chatAdminBox = document.getElementById("adminChatList");
  if (chatAdminBox) {
    chatAdminBox.innerHTML = (store.chats || []).length === 0
      ? `<p class="muted-text">কোনো কাস্টমার চ্যাট নেই।</p>`
      : store.chats.map(c => `
          <div style="padding:8px 0; border-bottom:1px solid #eee;">
            <strong>${c.sender || "Customer"}</strong> <small>(${c.time || ""})</small><br>
            <p style="margin:4px 0;">মেসেজ: ${c.text}</p>
            ${c.reply ? `<p style="color:#0f766e; margin:4px 0;"><strong>রিপ্লাই:</strong> ${c.reply}</p>` : ""}
            <div style="display:flex; gap:6px; margin-top:6px;">
              <input type="text" id="adminReplyInput_${c.id}" class="form-input" value="${c.reply || ""}" placeholder="রিপ্লাই লিখুন...">
              <button class="btn-primary" onclick="adminReplyChat(${c.id})">রিপ্লাই</button>
            </div>
          </div>
        `).join("");
  }
}

function adminAddCategory() {
  const input = document.getElementById("newCategoryName");
  const name = (input?.value || "").trim();
  if (!name) return;
  if (!store.categories.includes(name)) {
    store.categories.push(name);
    saveStore();
    renderAdminAll();
    showToast("নতুন ক্যাটাগরি যোগ হয়েছে!");
  }
  if (input) input.value = "";
}

function adminDeleteCategory(idx) {
  store.categories.splice(idx, 1);
  saveStore();
  renderAdminAll();
  showToast("ক্যাটাগরি মুছে ফেলা হয়েছে!");
}

function adminAddCollectionImage() {
  const titleVal = (document.getElementById("admBannerTitle")?.value || "").trim();
  const subVal = (document.getElementById("admBannerSubtitle")?.value || "").trim();
  const urlInput = document.getElementById("newCollectionImgUrl");
  const url = (urlInput?.value || "").trim();

  if (titleVal) store.bannerTitle = titleVal;
  if (subVal) store.bannerSubtitle = subVal;
  if (url) {
    store.collectionImages.push(url);
    if (urlInput) urlInput.value = "";
  }
  saveStore();
  renderAdminAll();
  showToast("কালেকশন ব্যানার/ইমেজ আপডেট হয়েছে!");
}

function handleAdminCollectionFile(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const urlInput = document.getElementById("newCollectionImgUrl");
    if (urlInput) urlInput.value = reader.result;
  };
  reader.readAsDataURL(file);
}

function adminDeleteCollectionImage(idx) {
  store.collectionImages.splice(idx, 1);
  saveStore();
  renderAdminAll();
  showToast("কালেকশন ইমেজ ডিলিট হয়েছে!");
}

function adminReplyChat(chatId) {
  const input = document.getElementById("adminReplyInput_" + chatId);
  const replyText = (input?.value || "").trim();
  if (!replyText) return;
  const target = (store.chats || []).find(c => c.id === chatId);
  if (target) {
    target.reply = replyText;
    saveStore();
    renderAdminAll();
    showToast("রিপ্লাই সেভ হয়েছে!");
  }
}

function adminAddProduct() {
  const name = document.getElementById("pName").value.trim();
  const category = document.getElementById("pCategory").value;
  const stock = Number(document.getElementById("pStock").value) || 10;
  const price = Number(document.getElementById("pPrice").value);
  const oldPrice = Number(document.getElementById("pOldPrice").value) || 0;
  const img1 = document.getElementById("pImg1").value.trim() || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400";
  const img2 = document.getElementById("pImg2").value.trim() || img1;
  const sizes = document.getElementById("pSizes").value.split(",").map(s => s.trim()).filter(Boolean);
  const colors = document.getElementById("pColors").value.split(",").map(c => c.trim()).filter(Boolean);

  if (!name || !price) {
    showToast("প্রোডাক্টের নাম এবং দাম দিন!");
    return;
  }

  store.products.unshift({
    id: Date.now(),
    name, category, price, oldPrice, stock, sold: 0,
    img1, img2,
    sizes: sizes.length ? sizes : ["Standard"],
    colors: colors.length ? colors : ["Default"]
  });
  saveStore();
  renderAdminAll();
  showToast("নতুন প্রোডাক্ট যুক্ত হয়েছে!");
}

function adminDeleteProduct(id) {
  store.products = store.products.filter(p => p.id !== id);
  saveStore();
  renderAdminAll();
  showToast("প্রোডাক্ট মুছে ফেলা হয়েছে।");
}

function adminChangeOrderStatus(orderId, newStatus) {
  const o = store.orders.find(item => item.orderId === orderId);
  if (o) {
    o.status = newStatus;
    saveStore();
    showToast("অর্ডার স্ট্যাটাস আপডেট হয়েছে!");
  }
}

function adminSaveDelivery() {
  store.delivery.inside = Number(document.getElementById("admInsideCharge").value);
  store.delivery.outside = Number(document.getElementById("admOutsideCharge").value);
  saveStore();
  showToast("ডেলিভারি চার্জ সেভ হয়েছে!");
}

function adminTogglePayment(idx) {
  store.payments[idx].enabled = !store.payments[idx].enabled;
  saveStore();
  renderAdminAll();
}

function adminAddPayment() {
  const name = document.getElementById("newPayName").value.trim();
  const instruction = document.getElementById("newPayDetail").value.trim();
  if (!name || !instruction) return;
  store.payments.push({ id: "pay_" + Date.now(), name, enabled: true, instruction });
  saveStore();
  renderAdminAll();
  showToast("নতুন পেমেন্ট মেথড যুক্ত হয়েছে!");
}

function adminSavePromo() {
  store.promo.img = document.getElementById("admPromoImg").value.trim();
  store.promo.tag = document.getElementById("admPromoTag").value.trim();
  saveStore();
  showToast("অফার ব্যানার আপডেট হয়েছে!");
}

function adminAddSocial() {
  const name = document.getElementById("newSocName").value.trim();
  const url = document.getElementById("newSocUrl").value.trim();
  if (!name || !url) return;
  store.socials.push({ id: Date.now(), name, url });
  saveStore();
  renderAdminAll();
  showToast("নতুন লিংক যুক্ত হয়েছে!");
}

function adminDeleteSocial(idx) {
  store.socials.splice(idx, 1);
  saveStore();
  renderAdminAll();
}