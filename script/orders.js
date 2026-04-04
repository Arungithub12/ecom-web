/* ── Orders Page JS ──────────────────────────────── */

// Profile image
let ProfileImage = document.getElementById('ProfileImage');
let storedData = JSON.parse(localStorage.getItem('userDetails'));
if (storedData && storedData.imageUrl) {
    ProfileImage.src = storedData.imageUrl;
} else {
    ProfileImage.src = "./Arun.jpg";
}
ProfileImage.onerror = function() {
    this.src = "./Arun.jpg";
};

// Badges
function updateBadges() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    let cartBadge = document.getElementById('cart-badge');
    let wishlistBadge = document.getElementById('wishlist-badge');
    
    if (cartBadge) cartBadge.textContent = cart.length > 0 ? cart.length : '';
    if (wishlistBadge) wishlistBadge.textContent = wishlist.length > 0 ? wishlist.length : '';
}

function renderOrders() {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    let container = document.getElementById('orders-container');
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-orders">
                <div class="empty-icon">📦</div>
                <h2>No orders found!</h2>
                <p>Looks like you haven't placed any orders yet.</p>
                <a href="./home.html" class="continue-shopping" style="display:inline-block;margin-top:16px;">Shop Now →</a>
            </div>`;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-info">
                    <span class="order-date">Placed on: ${order.date}</span>
                    <span class="order-id">ID: #${order.id.toString().slice(-6)}</span>
                </div>
                <div class="order-total">Total: ₹ ${order.total.toLocaleString('en-IN')}</div>
            </div>
            
            <div class="order-address">
                <strong>Delivery Address:</strong>
                <p>${order.address.street}, ${order.address.city} - ${order.pincode || order.address.pincode}</p>
            </div>

            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <img src="${item.productImage}" alt="${item.productName}" class="order-item-img">
                        <div class="order-item-details">
                            <span class="order-item-name">${item.productName}</span>
                            <span class="order-item-qty">Qty: ${item.quantity || 1}</span>
                            <span class="order-item-price">₹ ${Number(item.productPrice).toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <button class="remove-order-btn" onclick="removeOrder(${order.id})">Remove from History</button>
        </div>
    `).join('');
}

function removeOrder(id) {
    if (confirm('Are you sure you want to remove this order from your history?')) {
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders = orders.filter(o => o.id !== id);
        localStorage.setItem('orders', JSON.stringify(orders));
        renderOrders();
        showToast('Order removed from history.');
    }
}

// Toast notification
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// Init
updateBadges();
renderOrders();
