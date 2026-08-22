// ===================================================
// HASHVORA JEWELS - MAIN JAVASCRIPT APPLICATION ENGINE
// ===================================================

// Global Application State
let appState = {
  products: JEWELLERY_PRODUCTS || [],
  filteredProducts: [],
  cart: JSON.parse(localStorage.getItem("hashvora_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("hashvora_wishlist")) || [],
  currentSlide: 0,
  activeCategory: "all",
  activeCraft: "all",
  activeColor: null,
  activePlatings: [],
  maxPrice: 5000,
  searchQuery: "",
  sortBy: "featured",
  appliedCoupon: null,
  activeModalProduct: null,
  modalSelectedColor: null,
  modalSelectedSize: null,
  modalQty: 1,
  currentCheckoutStep: 1,
  shippingDetails: null,
  selectedPaymentMode: "COD"
};

// Available Coupons Database
const COUPONS = {
  SPARKLE15: { code: "SPARKLE15", discountPercent: 15, minOrder: 1499, description: "Flat 15% OFF on Orders Above ₹1,499" },
  FIRSTBUY10: { code: "FIRSTBUY10", discountPercent: 10, minOrder: 499, description: "10% OFF on Your First Order" },
  HASHVORA200: { code: "HASHVORA200", flatDiscount: 200, minOrder: 999, description: "Flat ₹200 OFF on Orders Above ₹999" }
};

// ================= INITIALIZATION =================
document.addEventListener("DOMContentLoaded", () => {
  initHeroSlider();
  initFilters();
  initSearch();
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  setupEventListeners();
});

// ================= HERO SLIDER =================
let slideInterval;
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dots .dot");
  if (!slides.length) return;

  function showSlide(index) {
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    appState.currentSlide = index;
  }

  window.goToSlide = (idx) => {
    showSlide(idx);
    resetSliderTimer();
  };

  document.getElementById("sliderPrevBtn")?.addEventListener("click", () => {
    let newIdx = (appState.currentSlide - 1 + slides.length) % slides.length;
    showSlide(newIdx);
    resetSliderTimer();
  });

  document.getElementById("sliderNextBtn")?.addEventListener("click", () => {
    let newIdx = (appState.currentSlide + 1) % slides.length;
    showSlide(newIdx);
    resetSliderTimer();
  });

  function startSliderTimer() {
    slideInterval = setInterval(() => {
      let newIdx = (appState.currentSlide + 1) % slides.length;
      showSlide(newIdx);
    }, 6000);
  }

  function resetSliderTimer() {
    clearInterval(slideInterval);
    startSliderTimer();
  }

  startSliderTimer();
}

// ================= PRODUCT RENDERING & FILTER ENGINE =================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const countText = document.getElementById("productCountText");
  const activeBadgesContainer = document.getElementById("activeFilterBadges");

  if (!grid) return;

  // Filter Algorithm
  let list = appState.products.filter(item => {
    // Category match
    if (appState.activeCategory !== "all" && item.category !== appState.activeCategory) {
      return false;
    }
    // Craft match
    if (appState.activeCraft !== "all" && item.craft !== appState.activeCraft) {
      return false;
    }
    // Color match
    if (appState.activeColor && !item.colorsAvailable.includes(appState.activeColor)) {
      return false;
    }
    // Plating match
    if (appState.activePlatings.length > 0 && !appState.activePlatings.includes(item.plating)) {
      return false;
    }
    // Price match
    if (item.price > appState.maxPrice) {
      return false;
    }
    // Checkboxes
    const codOnly = document.getElementById("codOnlyFilter")?.checked;
    if (codOnly && !item.isCodAvailable) return false;

    const freeDelOnly = document.getElementById("freeDeliveryFilter")?.checked;
    if (freeDelOnly && !item.isFreeShipping) return false;

    const bestOnly = document.getElementById("bestsellerFilter")?.checked;
    if (bestOnly && !item.isBestseller) return false;

    // Search query match
    if (appState.searchQuery) {
      const q = appState.searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      const matchCraft = item.craft.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (!matchName && !matchCat && !matchCraft && !matchDesc) return false;
    }

    return true;
  });

  // Sorting
  if (appState.sortBy === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (appState.sortBy === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (appState.sortBy === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  } else if (appState.sortBy === "discount") {
    list.sort((a, b) => b.discount - a.discount);
  } else if (appState.sortBy === "new") {
    list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  appState.filteredProducts = list;

  // Update counts & title
  if (countText) {
    countText.textContent = `Showing ${list.length} Hashvora design${list.length === 1 ? '' : 's'}`;
  }

  // Active Badges UI
  if (activeBadgesContainer) {
    let badgesHtml = "";
    if (appState.activeCategory !== "all") {
      badgesHtml += `<span class="filter-badge-item">${appState.activeCategory} <i class="fa-solid fa-xmark" onclick="filterByCategory('all')"></i></span>`;
    }
    if (appState.activeCraft !== "all") {
      badgesHtml += `<span class="filter-badge-item">${appState.activeCraft} <i class="fa-solid fa-xmark" onclick="filterByCraft('all')"></i></span>`;
    }
    if (appState.activeColor) {
      badgesHtml += `<span class="filter-badge-item">${appState.activeColor} <i class="fa-solid fa-xmark" onclick="toggleColorFilter('${appState.activeColor}')"></i></span>`;
    }
    if (appState.searchQuery) {
      badgesHtml += `<span class="filter-badge-item">Search: "${appState.searchQuery}" <i class="fa-solid fa-xmark" onclick="clearSearch()"></i></span>`;
    }
    activeBadgesContainer.innerHTML = badgesHtml;
  }

  // Check Empty State
  if (list.length === 0) {
    grid.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    return;
  } else {
    if (emptyState) emptyState.style.display = "none";
  }

  // Render Product Cards
  grid.innerHTML = list.map(item => {
    const isWishlisted = appState.wishlist.some(w => w.id === item.id);
    const colorDots = item.colorsAvailable.map(c => {
      const colorHex = getColorHex(c);
      return `<span class="card-color-dot" style="background-color: ${colorHex};" title="${c}"></span>`;
    }).join("");

    return `
      <div class="product-card" data-id="${item.id}">
        <div class="product-img-box">
          <img src="${item.images[0]}" alt="${item.name}" loading="lazy" onclick="openProductModal('${item.id}')">
          ${item.isBestseller ? '<span class="badge-flag bestseller">Bestseller</span>' : (item.isNew ? '<span class="badge-flag new">New Launch</span>' : '')}
          <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${item.id}', event)" title="Save to Wishlist">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <button class="quick-view-overlay-btn" onclick="openProductModal('${item.id}')">
            <i class="fa-solid fa-eye"></i> Quick View
          </button>
        </div>

        <div class="product-info-box">
          <span class="card-category-sub">${item.craft} • ${item.category}</span>
          <h3 class="card-product-title" onclick="openProductModal('${item.id}')">${item.name}</h3>
          
          <div class="card-rating-row">
            <div class="stars">
              ${getStarsHtml(item.rating)}
            </div>
            <span class="rating-count">(${item.reviewsCount})</span>
          </div>

          <div class="card-price-row">
            <span class="current-price">₹${item.price.toLocaleString('en-IN')}</span>
            <span class="mrp-price">₹${item.mrp.toLocaleString('en-IN')}</span>
            <span class="discount-tag">${item.discount}% OFF</span>
          </div>

          <div class="card-color-swatches" title="Available Stone Colors">
            ${colorDots}
          </div>

          <div class="card-actions-bottom">
            <button class="btn-card-add" onclick="quickAddToCart('${item.id}')">
              <i class="fa-solid fa-bag-shopping"></i> Add To Bag
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Helpers for colors & stars
function getColorHex(colorName) {
  const map = {
    "Emerald Green": "#0E5C42",
    "Ruby Red": "#9B111E",
    "Royal Blue": "#1A365D",
    "Pearl White": "#F4F0EA",
    "Pastel Pink": "#F8B4C4",
    "Mint Green": "#A8E6CF",
    "Champagne": "#EEDC9A",
    "Rose Gold": "#B76E79"
  };
  return map[colorName] || "#D4AF37";
}

function getStarsHtml(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<i class="fa-solid fa-star"></i>';
    } else if (i - rating < 1) {
      stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      stars += '<i class="fa-regular fa-star"></i>';
    }
  }
  return stars;
}

// ================= FILTER ACTIONS =================
function initFilters() {
  const priceSlider = document.getElementById("priceRangeInput");
  if (priceSlider) {
    priceSlider.value = appState.maxPrice;
  }
}

window.filterByCategory = function(category) {
  appState.activeCategory = category;
  
  // Highlight active navbar tab
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-category") === category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Sync checkboxes
  document.querySelectorAll("input[name='catFilter']").forEach(cb => {
    cb.checked = (category === "all" ? false : cb.value === category);
  });

  const catTitle = document.getElementById("catalogTitle");
  if (catTitle) {
    catTitle.textContent = category === "all" ? "All Hashvora Collections" : `${category} Collection`;
  }

  renderProducts();

  // Smooth scroll to catalog
  const catalogEl = document.getElementById("catalogSection");
  if (catalogEl && window.innerWidth < 768) {
    catalogEl.scrollIntoView({ behavior: 'smooth' });
  }
};

window.filterByCraft = function(craft) {
  appState.activeCraft = craft;
  renderProducts();
  document.getElementById("catalogSection")?.scrollIntoView({ behavior: 'smooth' });
};

window.filterByOccasion = function(occasion) {
  showToast(`Filtering for ${occasion}`);
  if (occasion.includes("Bridal")) {
    appState.activeCraft = "Kundan";
  } else if (occasion.includes("Sangeet") || occasion.includes("Cocktail")) {
    appState.activeCraft = "American Diamond";
  } else if (occasion.includes("Daily")) {
    appState.activeCraft = "Anti-Tarnish";
  } else {
    appState.activeCraft = "all";
  }
  renderProducts();
  document.getElementById("catalogSection")?.scrollIntoView({ behavior: 'smooth' });
};

window.toggleColorFilter = function(colorName, btnElement) {
  if (appState.activeColor === colorName) {
    appState.activeColor = null;
    document.querySelectorAll(".color-swatch-btn").forEach(b => b.classList.remove("active"));
    const lbl = document.getElementById("activeColorLabel");
    if (lbl) lbl.textContent = "";
  } else {
    appState.activeColor = colorName;
    document.querySelectorAll(".color-swatch-btn").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-color") === colorName);
    });
    const lbl = document.getElementById("activeColorLabel");
    if (lbl) lbl.textContent = `Active Color: ${colorName}`;
  }
  renderProducts();
};

window.updatePriceSlider = function(val) {
  appState.maxPrice = Number(val);
  const maxDisplay = document.getElementById("maxPriceDisplay");
  if (maxDisplay) maxDisplay.textContent = `₹${Number(val).toLocaleString('en-IN')}`;
  renderProducts();
};

window.applyFilters = function() {
  // Category checkboxes
  const checkedCats = Array.from(document.querySelectorAll("input[name='catFilter']:checked")).map(cb => cb.value);
  if (checkedCats.length === 1) {
    appState.activeCategory = checkedCats[0];
  } else if (checkedCats.length > 1) {
    appState.activeCategory = "all";
  } else {
    appState.activeCategory = "all";
  }

  // Craft checkboxes
  const checkedCrafts = Array.from(document.querySelectorAll("input[name='craftFilter']:checked")).map(cb => cb.value);
  if (checkedCrafts.length === 1) {
    appState.activeCraft = checkedCrafts[0];
  } else {
    appState.activeCraft = "all";
  }

  // Plating checkboxes
  appState.activePlatings = Array.from(document.querySelectorAll("input[name='platingFilter']:checked")).map(cb => cb.value);

  renderProducts();
};

window.resetAllFilters = function() {
  appState.activeCategory = "all";
  appState.activeCraft = "all";
  appState.activeColor = null;
  appState.activePlatings = [];
  appState.maxPrice = 5000;
  appState.searchQuery = "";
  appState.sortBy = "featured";

  // Reset UI inputs
  document.querySelectorAll("input[type='checkbox']").forEach(cb => cb.checked = false);
  document.querySelectorAll(".color-swatch-btn").forEach(b => b.classList.remove("active"));
  const slider = document.getElementById("priceRangeInput");
  if (slider) slider.value = 5000;
  const maxDisplay = document.getElementById("maxPriceDisplay");
  if (maxDisplay) maxDisplay.textContent = "₹4,999";
  const searchInp = document.getElementById("searchInput");
  if (searchInp) searchInp.value = "";
  const sortSel = document.getElementById("sortSelect");
  if (sortSel) sortSel.value = "featured";
  const colorLbl = document.getElementById("activeColorLabel");
  if (colorLbl) colorLbl.textContent = "";

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-category") === "all");
  });

  const catTitle = document.getElementById("catalogTitle");
  if (catTitle) catTitle.textContent = "All Hashvora Collections";

  renderProducts();
  showToast("All filters have been reset.");
};

window.handleSortChange = function(sortValue) {
  appState.sortBy = sortValue;
  renderProducts();
};

window.toggleMobileFilter = function() {
  const sidebar = document.getElementById("filterSidebar");
  if (sidebar) sidebar.classList.toggle("active");
};

// ================= LIVE SEARCH & AUTOCOMPLETE =================
function initSearch() {
  const searchInput = document.getElementById("searchInput");
  const dropdown = document.getElementById("searchDropdown");
  const resultsList = document.getElementById("searchResultsList");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    appState.searchQuery = val;
    clearBtn.style.display = val ? "block" : "none";

    if (val.length > 0) {
      dropdown.classList.add("active");
      const matched = appState.products.filter(p => 
        p.name.toLowerCase().includes(val.toLowerCase()) ||
        p.category.toLowerCase().includes(val.toLowerCase()) ||
        p.craft.toLowerCase().includes(val.toLowerCase())
      ).slice(0, 4);

      if (matched.length > 0) {
        resultsList.innerHTML = matched.map(m => `
          <div class="search-result-item" onclick="openProductModal('${m.id}')">
            <img src="${m.images[0]}" alt="${m.name}">
            <div class="sr-info">
              <h5>${m.name}</h5>
              <span>₹${m.price.toLocaleString('en-IN')}</span>
            </div>
          </div>
        `).join("");
      } else {
        resultsList.innerHTML = `<p style="font-size:0.8rem; color:#888; padding:8px;">No matching jewels found.</p>`;
      }
    } else {
      dropdown.classList.remove("active");
    }

    renderProducts();
  });

  clearBtn?.addEventListener("click", () => {
    searchInput.value = "";
    appState.searchQuery = "";
    clearBtn.style.display = "none";
    dropdown.classList.remove("active");
    renderProducts();
  });

  // Close dropdown on outside click
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".header-search-wrapper")) {
      dropdown?.classList.remove("active");
    }
  });
}

window.quickSearch = function(term) {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.value = term;
    appState.searchQuery = term;
    document.getElementById("clearSearchBtn").style.display = "block";
    document.getElementById("searchDropdown")?.classList.remove("active");
    renderProducts();
    document.getElementById("catalogSection")?.scrollIntoView({ behavior: 'smooth' });
  }
};

window.clearSearch = function() {
  window.quickSearch("");
};

// ================= CART DRAWER & OPERATIONS =================
function updateCartUI() {
  localStorage.setItem("hashvora_cart", JSON.stringify(appState.cart));
  
  const totalItems = appState.cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = appState.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Badge counters
  const headerCount = document.getElementById("cartCount");
  const drawerCount = document.getElementById("cartDrawerCount");
  const headerTotal = document.getElementById("headerCartTotal");

  if (headerCount) headerCount.textContent = totalItems;
  if (drawerCount) drawerCount.textContent = totalItems;
  if (headerTotal) headerTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

  // Free shipping progress calculation (Free above ₹499)
  const freeThreshold = 499;
  const progressFill = document.getElementById("shippingProgressFill");
  const shippingText = document.getElementById("freeShippingText");
  const billShipping = document.getElementById("billShipping");

  if (subtotal >= freeThreshold || totalItems === 0) {
    if (progressFill) progressFill.style.width = "100%";
    if (shippingText) shippingText.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#16A34A;"></i> You have unlocked <strong>FREE Delivery</strong>!`;
    if (billShipping) billShipping.textContent = "FREE";
  } else {
    const diff = freeThreshold - subtotal;
    const pct = Math.min((subtotal / freeThreshold) * 100, 100);
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (shippingText) shippingText.innerHTML = `<i class="fa-solid fa-truck"></i> Add <strong>₹${diff}</strong> more for <strong>FREE Delivery</strong>`;
    if (billShipping) billShipping.textContent = "₹70";
  }

  // Cart items listing
  const container = document.getElementById("cartItemsList");
  const footer = document.getElementById("cartFooter");

  if (!container) return;

  if (appState.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px 10px;">
        <i class="fa-solid fa-bag-shopping" style="font-size:3rem; color:#D4AF37; margin-bottom:12px;"></i>
        <h4 style="font-size:1.1rem; color:var(--primary-emerald);">Your Bag is Empty</h4>
        <p style="font-size:0.84rem; color:#888; margin-top:4px;">Explore Hashvora handcrafted collections and add your favorite jewels.</p>
        <button class="btn btn-primary" style="margin-top:16px; padding:10px 24px; font-size:0.85rem;" onclick="closeCartDrawer()">Start Shopping</button>
      </div>
    `;
    if (footer) footer.style.display = "none";
    return;
  }

  if (footer) footer.style.display = "block";

  container.innerHTML = appState.cart.map((item, index) => `
    <div class="cart-item-card">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-variant">Color: <strong>${item.selectedColor}</strong> ${item.selectedSize ? `• Size: ${item.selectedSize}` : ''}</div>
        <div class="cart-item-price-row">
          <span class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
          <div class="qty-counter">
            <button onclick="changeCartItemQty(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeCartItemQty(${index}, 1)">+</button>
          </div>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart(${index})" title="Remove item"><i class="fa-solid fa-trash-can"></i></button>
    </div>
  `).join("");

  // Bill Calculations
  const discountRow = document.getElementById("billDiscountRow");
  const discountVal = document.getElementById("billDiscount");
  const subtotalVal = document.getElementById("billSubtotal");
  const grandTotalVal = document.getElementById("billGrandTotal");

  if (subtotalVal) subtotalVal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

  let discountAmount = 0;
  if (appState.appliedCoupon) {
    if (appState.appliedCoupon.discountPercent) {
      discountAmount = Math.round((subtotal * appState.appliedCoupon.discountPercent) / 100);
    } else if (appState.appliedCoupon.flatDiscount) {
      discountAmount = appState.appliedCoupon.flatDiscount;
    }
  }

  if (discountAmount > 0 && discountRow) {
    discountRow.style.display = "flex";
    discountVal.textContent = `-₹${discountAmount.toLocaleString('en-IN')}`;
  } else if (discountRow) {
    discountRow.style.display = "none";
  }

  const shippingCost = (subtotal >= freeThreshold || totalItems === 0) ? 0 : 70;
  const finalPayable = Math.max(0, subtotal - discountAmount + shippingCost);

  if (grandTotalVal) grandTotalVal.textContent = `₹${finalPayable.toLocaleString('en-IN')}`;
}

window.quickAddToCart = function(productId) {
  const prod = appState.products.find(p => p.id === productId);
  if (!prod) return;

  const defaultColor = prod.colorsAvailable[0] || "Standard";
  const defaultSize = prod.sizes ? prod.sizes[0] : null;

  addToCart(prod, defaultColor, defaultSize, 1);
};

function addToCart(product, color, size, qty) {
  const existingIdx = appState.cart.findIndex(
    item => item.id === product.id && item.selectedColor === color && item.selectedSize === size
  );

  if (existingIdx > -1) {
    appState.cart[existingIdx].quantity += qty;
  } else {
    appState.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      mrp: product.mrp,
      image: product.images[0],
      selectedColor: color,
      selectedSize: size,
      quantity: qty
    });
  }

  updateCartUI();
  openCartDrawer();
  showToast(`Added "${product.name}" to your bag!`);
}

window.changeCartItemQty = function(index, delta) {
  if (appState.cart[index]) {
    appState.cart[index].quantity += delta;
    if (appState.cart[index].quantity <= 0) {
      appState.cart.splice(index, 1);
      showToast("Item removed from bag.");
    }
    updateCartUI();
  }
};

window.removeFromCart = function(index) {
  if (appState.cart[index]) {
    appState.cart.splice(index, 1);
    updateCartUI();
    showToast("Item removed from bag.");
  }
};

window.openCartDrawer = function() {
  document.getElementById("cartOverlay")?.classList.add("active");
  document.getElementById("cartDrawer")?.classList.add("active");
};

window.closeCartDrawer = function() {
  document.getElementById("cartOverlay")?.classList.remove("active");
  document.getElementById("cartDrawer")?.classList.remove("active");
};

// Apply Coupon Code Logic
window.applyCouponCode = function() {
  const input = document.getElementById("couponInput");
  const msg = document.getElementById("couponMessage");
  const couponNameLabel = document.getElementById("appliedCouponName");
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();
  const subtotal = appState.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (COUPONS[code]) {
    const coupon = COUPONS[code];
    if (subtotal < coupon.minOrder) {
      msg.className = "coupon-message";
      msg.style.color = "#E11D48";
      msg.textContent = `Code ${code} requires minimum order value of ₹${coupon.minOrder}.`;
      return;
    }

    appState.appliedCoupon = coupon;
    if (couponNameLabel) couponNameLabel.textContent = code;
    msg.className = "coupon-message success";
    msg.textContent = `Applied! ${coupon.description}`;
    updateCartUI();
    showToast(`Coupon ${code} applied successfully!`);
  } else {
    msg.className = "coupon-message";
    msg.style.color = "#E11D48";
    msg.textContent = "Invalid or expired coupon code. Try SPARKLE15";
  }
};

// ================= WISHLIST DRAWER & OPERATIONS =================
function updateWishlistUI() {
  localStorage.setItem("hashvora_wishlist", JSON.stringify(appState.wishlist));
  
  const headerWishCount = document.getElementById("wishlistCount");
  const drawerWishCount = document.getElementById("wishlistDrawerCount");

  if (headerWishCount) headerWishCount.textContent = appState.wishlist.length;
  if (drawerWishCount) drawerWishCount.textContent = appState.wishlist.length;

  const container = document.getElementById("wishlistItemsList");
  if (!container) return;

  if (appState.wishlist.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px 10px;">
        <i class="fa-regular fa-heart" style="font-size:3rem; color:#D4AF37; margin-bottom:12px;"></i>
        <h4 style="font-size:1.1rem; color:var(--primary-emerald);">Your Wishlist is Empty</h4>
        <p style="font-size:0.84rem; color:#888; margin-top:4px;">Save your favorite designs by tapping the heart icon.</p>
        <button class="btn btn-primary" style="margin-top:16px; padding:10px 24px; font-size:0.85rem;" onclick="closeWishlistDrawer()">Explore Jewels</button>
      </div>
    `;
    return;
  }

  container.innerHTML = appState.wishlist.map((item, index) => `
    <div class="cart-item-card">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-price-row">
          <span class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</span>
          <button class="btn btn-primary" style="padding:4px 12px; font-size:0.75rem;" onclick="moveWishlistToBag(${index})">Move To Bag</button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeFromWishlist(${index})" title="Remove from Wishlist"><i class="fa-solid fa-trash-can"></i></button>
    </div>
  `).join("");
}

window.toggleWishlist = function(productId, event) {
  if (event) event.stopPropagation();
  const prod = appState.products.find(p => p.id === productId);
  if (!prod) return;

  const idx = appState.wishlist.findIndex(w => w.id === productId);
  if (idx > -1) {
    appState.wishlist.splice(idx, 1);
    showToast("Removed from wishlist.");
  } else {
    appState.wishlist.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      mrp: prod.mrp,
      image: prod.images[0],
      colorsAvailable: prod.colorsAvailable,
      sizes: prod.sizes
    });
    showToast("Added to your wishlist!");
  }

  updateWishlistUI();
  renderProducts();
};

window.removeFromWishlist = function(index) {
  if (appState.wishlist[index]) {
    appState.wishlist.splice(index, 1);
    updateWishlistUI();
    renderProducts();
  }
};

window.moveWishlistToBag = function(index) {
  const item = appState.wishlist[index];
  if (!item) return;

  const prod = appState.products.find(p => p.id === item.id);
  if (prod) {
    quickAddToCart(prod.id);
    appState.wishlist.splice(index, 1);
    updateWishlistUI();
    closeWishlistDrawer();
  }
};

window.openWishlistDrawer = function() {
  document.getElementById("wishlistOverlay")?.classList.add("active");
  document.getElementById("wishlistDrawer")?.classList.add("active");
};

window.closeWishlistDrawer = function() {
  document.getElementById("wishlistOverlay")?.classList.remove("active");
  document.getElementById("wishlistDrawer")?.classList.remove("active");
};

// ================= PRODUCT DETAIL & QUICK VIEW MODAL =================
window.openProductModal = function(productId) {
  const prod = appState.products.find(p => p.id === productId);
  if (!prod) return;

  appState.activeModalProduct = prod;
  appState.modalSelectedColor = prod.colorsAvailable[0] || "Standard";
  appState.modalSelectedSize = prod.sizes ? prod.sizes[0] : null;
  appState.modalQty = 1;

  // Populate modal fields
  document.getElementById("modalMainImg").src = prod.images[0];
  document.getElementById("modalCategoryTag").textContent = `${prod.craft} • ${prod.category}`;
  document.getElementById("modalProductTitle").textContent = prod.name;
  document.getElementById("modalPrice").textContent = `₹${prod.price.toLocaleString('en-IN')}`;
  document.getElementById("modalMrp").textContent = `₹${prod.mrp.toLocaleString('en-IN')}`;
  document.getElementById("modalSavings").textContent = `Save ₹${(prod.mrp - prod.price).toLocaleString('en-IN')} (${prod.discount}%)`;
  document.getElementById("modalDiscountPill").textContent = `${prod.discount}% OFF`;
  document.getElementById("modalStars").innerHTML = getStarsHtml(prod.rating);
  document.getElementById("modalReviewCount").textContent = `${prod.rating} (${prod.reviewsCount} verified reviews)`;
  document.getElementById("modalSku").textContent = `SKU: ${prod.id}`;
  document.getElementById("modalQtyVal").textContent = "1";

  // Specs
  document.getElementById("specBaseMetal").textContent = prod.specs.baseMetal;
  document.getElementById("specPlating").textContent = prod.specs.plating;
  document.getElementById("specStone").textContent = prod.specs.stoneType;
  document.getElementById("specFinish").textContent = prod.specs.finish;

  // Thumbnails
  const thumbContainer = document.getElementById("modalThumbnails");
  if (thumbContainer) {
    thumbContainer.innerHTML = prod.images.map((img, i) => `
      <img class="modal-thumb-img ${i === 0 ? 'active' : ''}" src="${img}" alt="Angle ${i+1}" onclick="switchModalImage('${img}', this)">
    `).join("");
  }

  // Color Swatches
  const colorContainer = document.getElementById("modalColorDots");
  const colorNameLabel = document.getElementById("modalSelectedColorName");
  if (colorNameLabel) colorNameLabel.textContent = appState.modalSelectedColor;

  if (colorContainer) {
    colorContainer.innerHTML = prod.colorsAvailable.map((c, i) => `
      <button class="modal-color-swatch ${i === 0 ? 'active' : ''}" style="background-color: ${getColorHex(c)};" title="${c}" onclick="selectModalColor('${c}', this)"></button>
    `).join("");
  }

  // Sizes
  const sizeGroup = document.getElementById("modalSizeOptionGroup");
  const sizePillsContainer = document.getElementById("modalSizePills");
  if (prod.sizes && prod.sizes.length > 0) {
    sizeGroup.style.display = "block";
    sizePillsContainer.innerHTML = prod.sizes.map((s, i) => `
      <button class="size-pill ${i === 0 ? 'active' : ''}" onclick="selectModalSize('${s}', this)">${s}</button>
    `).join("");
  } else {
    sizeGroup.style.display = "none";
  }

  // Wishlist heart sync
  const isWish = appState.wishlist.some(w => w.id === prod.id);
  const wishBtn = document.getElementById("modalWishlistBtn");
  if (wishBtn) {
    wishBtn.className = `btn btn-wishlist-modal ${isWish ? 'active' : ''}`;
    wishBtn.innerHTML = `<i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  }

  // Clear previous inline pincode result
  const pinRes = document.getElementById("inlinePincodeResult");
  if (pinRes) pinRes.innerHTML = "";

  document.getElementById("productDetailModal")?.classList.add("active");
};

window.switchModalImage = function(imgSrc, thumbElement) {
  document.getElementById("modalMainImg").src = imgSrc;
  document.querySelectorAll(".modal-thumb-img").forEach(t => t.classList.remove("active"));
  thumbElement.classList.add("active");
};

window.selectModalColor = function(colorName, btnElement) {
  appState.modalSelectedColor = colorName;
  document.getElementById("modalSelectedColorName").textContent = colorName;
  document.querySelectorAll(".modal-color-swatch").forEach(b => b.classList.remove("active"));
  btnElement.classList.add("active");
};

window.selectModalSize = function(sizeVal, btnElement) {
  appState.modalSelectedSize = sizeVal;
  document.querySelectorAll(".size-pill").forEach(p => p.classList.remove("active"));
  btnElement.classList.add("active");
};

window.changeModalQty = function(delta) {
  let newQty = appState.modalQty + delta;
  if (newQty >= 1 && newQty <= 10) {
    appState.modalQty = newQty;
    document.getElementById("modalQtyVal").textContent = newQty;
  }
};

window.addCurrentModalToCart = function() {
  if (!appState.activeModalProduct) return;
  addToCart(
    appState.activeModalProduct,
    appState.modalSelectedColor,
    appState.modalSelectedSize,
    appState.modalQty
  );
  closeProductModal();
};

window.toggleModalWishlist = function() {
  if (!appState.activeModalProduct) return;
  toggleWishlist(appState.activeModalProduct.id);
  const isWish = appState.wishlist.some(w => w.id === appState.activeModalProduct.id);
  const wishBtn = document.getElementById("modalWishlistBtn");
  if (wishBtn) {
    wishBtn.className = `btn btn-wishlist-modal ${isWish ? 'active' : ''}`;
    wishBtn.innerHTML = `<i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  }
};

window.closeProductModal = function() {
  document.getElementById("productDetailModal")?.classList.remove("active");
};

// ================= CHECKOUT & MULTI-STEP FLOW =================
window.openCheckoutModal = function() {
  if (appState.cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  closeCartDrawer();
  goToCheckoutStep(1);
  document.getElementById("checkoutModal")?.classList.add("active");
};

window.closeCheckoutModal = function() {
  document.getElementById("checkoutModal")?.classList.remove("active");
};

window.goToCheckoutStep = function(stepNum) {
  appState.currentCheckoutStep = stepNum;

  // Indicators
  for (let i = 1; i <= 3; i++) {
    const ind = document.getElementById(`stepIndicator${i}`);
    const line = document.getElementById(`stepLine${i}`);
    const pane = document.getElementById(`checkoutStep${i}`);

    if (ind) ind.classList.toggle("active", i <= stepNum);
    if (line) line.classList.toggle("active", i < stepNum);
    if (pane) pane.style.display = (i === stepNum) ? "block" : "none";
  }

  // Step 2 Calculations
  if (stepNum === 2) {
    const subtotal = appState.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    let discountAmount = 0;
    if (appState.appliedCoupon) {
      if (appState.appliedCoupon.discountPercent) {
        discountAmount = Math.round((subtotal * appState.appliedCoupon.discountPercent) / 100);
      } else if (appState.appliedCoupon.flatDiscount) {
        discountAmount = appState.appliedCoupon.flatDiscount;
      }
    }
    const shipping = (subtotal >= 499) ? 0 : 70;
    const grand = Math.max(0, subtotal - discountAmount + shipping);

    document.getElementById("checkoutPayableAmount").textContent = `₹${grand.toLocaleString('en-IN')}`;
    document.getElementById("placeOrderAmountText").textContent = `₹${grand.toLocaleString('en-IN')}`;
    if (appState.shippingDetails) {
      document.getElementById("summaryRecipient").textContent = `${appState.shippingDetails.name} (${appState.shippingDetails.city})`;
    }
  }
};

window.handleShippingSubmit = function(e) {
  e.preventDefault();
  appState.shippingDetails = {
    name: document.getElementById("shipName").value,
    phone: document.getElementById("shipPhone").value,
    address: document.getElementById("shipAddress").value,
    pincode: document.getElementById("shipPincode").value,
    city: document.getElementById("shipCity").value,
    state: document.getElementById("shipState").value,
    note: document.getElementById("shipNote").value
  };
  goToCheckoutStep(2);
};

window.handlePaymentModeChange = function(mode) {
  appState.selectedPaymentMode = mode;
  document.querySelectorAll(".payment-card-option").forEach(card => {
    const radio = card.querySelector("input[type='radio']");
    card.classList.toggle("selected", radio && radio.value === mode);
  });

  const upiBox = document.getElementById("upiSimulatorBox");
  if (upiBox) {
    upiBox.style.display = (mode === "UPI") ? "block" : "none";
  }
};

window.completeOrderPlacement = function() {
  const orderId = `HV-${Math.floor(100000 + Math.random() * 900000)}`;
  const orderDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  
  const subtotal = appState.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  let discountAmount = 0;
  if (appState.appliedCoupon) {
    if (appState.appliedCoupon.discountPercent) {
      discountAmount = Math.round((subtotal * appState.appliedCoupon.discountPercent) / 100);
    } else if (appState.appliedCoupon.flatDiscount) {
      discountAmount = appState.appliedCoupon.flatDiscount;
    }
  }
  const shipping = (subtotal >= 499) ? 0 : 70;
  const grand = Math.max(0, subtotal - discountAmount + shipping);

  document.getElementById("confirmedOrderId").textContent = orderId;
  document.getElementById("confirmedOrderDate").textContent = orderDate;
  document.getElementById("confirmedPayMode").textContent = appState.selectedPaymentMode === "COD" ? "Cash On Delivery (COD)" : appState.selectedPaymentMode;
  document.getElementById("confirmedGrandTotal").textContent = `₹${grand.toLocaleString('en-IN')}`;

  const itemsContainer = document.getElementById("confirmedOrderItems");
  if (itemsContainer) {
    itemsContainer.innerHTML = appState.cart.map(item => `
      <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
        <span>${item.quantity}x ${item.name} (${item.selectedColor})</span>
        <strong>₹${(item.price * item.quantity).toLocaleString('en-IN')}</strong>
      </div>
    `).join("");
  }

  // Clear Cart
  appState.cart = [];
  updateCartUI();

  goToCheckoutStep(3);
  showToast(`Order ${orderId} placed with HASHVORA!`);
};

window.finishAndContinueShopping = function() {
  closeCheckoutModal();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ================= PINCODE & CARE MODALS =================
window.openCareGuideModal = function() {
  document.getElementById("careGuideModal")?.classList.add("active");
};
window.closeCareGuideModal = function() {
  document.getElementById("careGuideModal")?.classList.remove("active");
};

window.openSizeGuideModal = function(type) {
  document.getElementById("sizeGuideModal")?.classList.add("active");
};
window.closeSizeGuideModal = function() {
  document.getElementById("sizeGuideModal")?.classList.remove("active");
};

window.openPincodeModal = function() {
  document.getElementById("pincodeModal")?.classList.add("active");
};
window.closePincodeModal = function() {
  document.getElementById("pincodeModal")?.classList.remove("active");
};

window.verifyModalPincode = function() {
  const inp = document.getElementById("modalPincodeInput");
  const res = document.getElementById("modalPincodeResult");
  if (!inp || !res) return;

  const pin = inp.value.trim();
  if (pin.length === 6 && /^\d+$/.test(pin)) {
    res.innerHTML = `
      <p style="color:#16A34A; font-weight:700; margin-top:12px;"><i class="fa-solid fa-circle-check"></i> Delivery & Cash on Delivery (COD) available for Pincode ${pin}!</p>
      <p style="font-size:0.8rem; color:#666; margin-top:4px;">Estimated Delivery: <strong>3-4 Business Days via Bluedart Express</strong></p>
    `;
    document.getElementById("headerPincodeText").textContent = pin;
  } else {
    res.innerHTML = `<p style="color:#E11D48; font-weight:600; margin-top:12px;">Please enter a valid 6-digit Indian Pincode.</p>`;
  }
};

window.checkInlinePincode = function() {
  const inp = document.getElementById("inlinePincodeInput");
  const res = document.getElementById("inlinePincodeResult");
  if (!inp || !res) return;

  const pin = inp.value.trim();
  if (pin.length === 6 && /^\d+$/.test(pin)) {
    res.className = "pincode-result success";
    res.innerHTML = `<i class="fa-solid fa-circle-check"></i> COD available! Free delivery in 3-4 days to ${pin}.`;
    document.getElementById("headerPincodeText").textContent = pin;
  } else {
    res.className = "pincode-result";
    res.style.color = "#E11D48";
    res.innerHTML = `Enter valid 6-digit Pincode.`;
  }
};

window.handlePincodeAutoFill = function(pin) {
  if (pin.length === 6) {
    const cityInput = document.getElementById("shipCity");
    const stateInput = document.getElementById("shipState");
    // Sample state mapping heuristic
    if (pin.startsWith("11")) { cityInput.value = "New Delhi"; stateInput.value = "Delhi"; }
    else if (pin.startsWith("40")) { cityInput.value = "Mumbai"; stateInput.value = "Maharashtra"; }
    else if (pin.startsWith("56")) { cityInput.value = "Bengaluru"; stateInput.value = "Karnataka"; }
    else if (pin.startsWith("60")) { cityInput.value = "Chennai"; stateInput.value = "Tamil Nadu"; }
    else if (pin.startsWith("70")) { cityInput.value = "Kolkata"; stateInput.value = "West Bengal"; }
    else if (pin.startsWith("50")) { cityInput.value = "Hyderabad"; stateInput.value = "Telangana"; }
  }
};

window.handleModalBackdropClick = function(event, modalId) {
  if (event.target.id === modalId) {
    document.getElementById(modalId)?.classList.remove("active");
  }
};

window.handleNewsletterSubmit = function(e) {
  e.preventDefault();
  showToast("Welcome to Hashvora Luxe! Your ₹200 coupon is HASHVORA200.");
  e.target.reset();
};

// ================= TOAST NOTIFICATION UTILITY =================
function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-sparkles" style="color:var(--gold-primary);"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ================= GLOBAL EVENT LISTENERS =================
function setupEventListeners() {
  // Mobile Nav Drawer
  const mobBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("categoryNav");
  mobBtn?.addEventListener("click", () => {
    nav?.classList.toggle("active");
  });

  // Drawer Triggers
  document.getElementById("cartTriggerBtn")?.addEventListener("click", openCartDrawer);
  document.getElementById("wishlistTriggerBtn")?.addEventListener("click", openWishlistDrawer);
  document.getElementById("careGuideBtn")?.addEventListener("click", openCareGuideModal);
  document.getElementById("pincodeCheckBtn")?.addEventListener("click", openPincodeModal);

  // Close modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCartDrawer();
      closeWishlistDrawer();
      closeProductModal();
      closeCheckoutModal();
      closeCareGuideModal();
      closeSizeGuideModal();
      closePincodeModal();
    }
  });
}
