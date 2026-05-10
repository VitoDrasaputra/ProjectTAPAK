/* ========== PRODUCTS.JS ========== */

// === PRODUCT FILTER BY CATEGORY ===
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.prod-card');
const resultCount = document.getElementById('result-count');

function updateResultCount() {
  const visible = document.querySelectorAll('.prod-card:not(.hidden)').length;
  if (resultCount) {
    resultCount.textContent = `Menampilkan ${visible} produk`;
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      const category = card.dataset.category;
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });

    updateResultCount();
  });
});

// === SORT PRODUCTS ===
const sortSelect = document.getElementById('sort-select');
const productsGrid = document.getElementById('products-grid');

if (sortSelect && productsGrid) {
  sortSelect.addEventListener('change', () => {
    const sortVal = sortSelect.value;
    const cards = [...productsGrid.querySelectorAll('.prod-card')];

    cards.sort((a, b) => {
      const pa = parseInt(a.dataset.price);
      const pb = parseInt(b.dataset.price);
      if (sortVal === 'price-low') return pa - pb;
      if (sortVal === 'price-high') return pb - pa;
      return 0; // popular / newest — keep original order
    });

    cards.forEach(card => productsGrid.appendChild(card));
  });
}

// === ADD TO CART TOAST ===
const toast = document.getElementById('cart-toast');

function showToast() {
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

document.querySelectorAll('.prod-buy').forEach(btn => {
  btn.addEventListener('click', () => {
    showToast();
  });
});

// === SIZE SELECTION ===
document.querySelectorAll('.prod-sizes').forEach(sizeGroup => {
  sizeGroup.querySelectorAll('span:not(.sold-out)').forEach(sizeEl => {
    sizeEl.addEventListener('click', () => {
      sizeGroup.querySelectorAll('span').forEach(s => s.classList.remove('selected'));
      sizeEl.classList.add('selected');
    });
  });
});

// === WISHLIST TOGGLE ===
document.querySelectorAll('.wish-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  });
});

// Initialize count
updateResultCount();