/* ── Cart Page JS ──────────────────────────────── */

// Profile image
let ProfileImage = document.getElementById('ProfileImage');
let storedData = JSON.parse(localStorage.getItem('userDetails'));
if (storedData && storedData.imageUrl) {
    ProfileImage.src = storedData.imageUrl;
}

// Load cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update the badge count in nav
function updateCartBadge() {
    let cart = getCart();
    let total = cart.reduce((sum, p) => sum + (p.quantity || 1), 0);
    let badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = total > 0 ? total : '';
}

// Render all cart items
function renderCart() {
    let cart = getCart();
    let container = document.getElementById('cart-items-container');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-icon">🛒</div>
                <h2>Your cart is empty!</h2>
                <p>Looks like you haven't added anything yet.</p>
                <a href="./HomePage.html" class="continue-shopping" style="display:inline-block;margin-top:16px;">Shop Now →</a>
            </div>`;
        updateSummary([]);
        updateCartBadge();
        return;
    }

    container.innerHTML = cart.map((product, index) => `
        <div class="cart-card" id="cart-card-${product.id}">
            <img src="${product.productImage}" alt="${product.category === 'mobile' ? '📱' : product.category === 'laptop' ? '💻' : product.category === 'watch' ? '⌚' : product.category === 'audio' ? '🎧' : product.category === 'camera' ? '📸' : product.category === 'gaming' ? '🎮' : '📦'} ${product.productName}" class="cart-img">
            <div class="cart-details">
                <span class="cart-category">${product.category}</span>
                <h3 class="cart-name">${product.productName}</h3>
                <p class="cart-price">₹ ${Number(product.productPrice).toLocaleString('en-IN')}</p>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
                    <span class="qty-display">${product.quantity || 1}</span>
                    <button class="qty-btn" onclick="changeQty(${product.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-right">
                <p class="cart-line-total">₹ ${(Number(product.productPrice) * (product.quantity || 1)).toLocaleString('en-IN')}</p>
                <button class="remove-btn" onclick="removeItem(${product.id})">🗑 Remove</button>
            </div>
        </div>
    `).join('');

    updateSummary(cart);
    updateCartBadge();
}

// Change quantity
function changeQty(id, delta) {
    let cart = getCart();
    let item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity = (item.quantity || 1) + delta;
    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }
    saveCart(cart);
    renderCart();
}

// Remove item completely
function removeItem(id) {
    let cart = getCart().filter(p => p.id !== id);
    saveCart(cart);
    renderCart();
    showToast('Item removed from cart.');
}

// Update order summary panel
function updateSummary(cart) {
    let count = cart.reduce((sum, p) => sum + (p.quantity || 1), 0);
    let subtotal = cart.reduce((sum, p) => sum + Number(p.productPrice) * (p.quantity || 1), 0);
    let discount = Math.round(subtotal * 0.10);
    let total = subtotal - discount;

    document.getElementById('summary-count').textContent = count;
    document.getElementById('summary-subtotal').textContent = `₹ ${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('summary-discount').textContent = `- ₹ ${discount.toLocaleString('en-IN')}`;
    document.getElementById('summary-total').textContent = `₹ ${total.toLocaleString('en-IN')}`;

    let btn = document.getElementById('checkout-btn');
    if (btn) btn.disabled = cart.length === 0;
}

// Checkout
function checkout() {
    showToast('🎉 Order placed successfully! Thank you for shopping.');
    localStorage.removeItem('cart');
    setTimeout(() => renderCart(), 1000);
}

// Toast notification
function showToast(message) {
    let toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// Init
renderCart();

// Wishlist badge on cart page
function updateWishlistBadge() {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let badge = document.getElementById('wishlist-badge');
    if (badge) badge.textContent = wishlist.length > 0 ? wishlist.length : '';
}
updateWishlistBadge();