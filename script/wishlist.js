/* ── Wishlist Page JS ──────────────────────────── */

// Profile image
let ProfileImage = document.getElementById('ProfileImage');
let storedData = JSON.parse(localStorage.getItem('userDetails'));
if (storedData && storedData.imageUrl) {
    ProfileImage.src = storedData.imageUrl;
} else {
    // Default fallback if no user is logged in
    ProfileImage.src = "./Arun.jpg";
}

// Ensure the image exists (fallback if the saved URL is broken)
ProfileImage.onerror = function() {
    this.src = "./Arun.jpg";
};

// Load wishlist from localStorage
function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Update badge counts in nav
function updateWishlistBadge() {
    let wishlist = getWishlist();
    let badge = document.getElementById('wishlist-badge');
    if (badge) badge.textContent = wishlist.length > 0 ? wishlist.length : '';
}

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((sum, p) => sum + (p.quantity || 1), 0);
    let badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = total > 0 ? total : '';
}

// Render all wishlist items
function renderWishlist() {
    let wishlist = getWishlist();
    let container = document.getElementById('wishlist-items-container');

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-wishlist">
                <div class="empty-icon">❤️</div>
                <h2>Your wishlist is empty!</h2>
                <p>Save items you love to revisit them later.</p>
                <a href="./home.html" class="continue-shopping" style="display:inline-block;margin-top:16px;">Browse Products →</a>
            </div>`;
        updateWishlistBadge();
        updateCartBadge();
        return;
    }

    container.innerHTML = wishlist.map((product) => `
        <div class="wishlist-card" id="wishlist-card-${product.id}">
            <img src="${product.productImage}" alt="${product.category === 'mobile' ? '📱' : product.category === 'laptop' ? '💻' : product.category === 'watch' ? '⌚' : product.category === 'audio' ? '🎧' : product.category === 'camera' ? '📸' : product.category === 'gaming' ? '🎮' : '📦'} ${product.productName}" class="wishlist-img">
            <div class="wishlist-details">
                <span class="wishlist-category">${product.category}</span>
                <h3 class="wishlist-name">${product.productName}</h3>
                <p class="wishlist-price">₹ ${Number(product.productPrice).toLocaleString('en-IN')}</p>
            </div>
            <div class="wishlist-actions">
                <button class="move-to-cart-btn" onclick="moveToCart(${product.id})">Add to Cart 🛒</button>
                <button class="remove-wishlist-btn" onclick="removeFromWishlist(${product.id})">Remove ✕</button>
            </div>
        </div>
    `).join('');

    updateWishlistBadge();
    updateCartBadge();
}

// Move item from wishlist to cart
function moveToCart(id) {
    let wishlist = getWishlist();
    let product = wishlist.find(p => p.id === id);
    if (!product) return;

    // Add to cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let existing = cart.find(p => p.id === id);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));

    // Remove from wishlist
    wishlist = wishlist.filter(p => p.id !== id);
    saveWishlist(wishlist);

    renderWishlist();
    showToast(`${product.productName} moved to cart! 🛒`);
}

// Remove from wishlist
function removeFromWishlist(id) {
    let wishlist = getWishlist();
    let product = wishlist.find(p => p.id === id);
    wishlist = wishlist.filter(p => p.id !== id);
    saveWishlist(wishlist);
    renderWishlist();
    showToast(`${product ? product.productName : 'Item'} removed from wishlist.`);
}

// Toast notification
function showToast(message) {
    let toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// Init
renderWishlist();
