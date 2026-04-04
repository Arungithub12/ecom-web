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

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((sum, p) => sum + (p.quantity || 1), 0);
    let badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = total > 0 ? total : '';
}

function updateWishlistBadge() {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let badge = document.getElementById('wishlist-badge');
    if (badge) badge.textContent = wishlist.length > 0 ? wishlist.length : '';
}

function isInWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    return wishlist.some(p => p.id === id);
}


let allProducts = [
    // --- Mobiles ---
    { id: 1, productName: "iPhone 16 Pro", productPrice: 119900, productImage: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500", category: "mobile" },
    { id: 2, productName: "Samsung Galaxy S24 Ultra", productPrice: 129999, productImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", category: "mobile" },
    { id: 3, productName: "Google Pixel 9 Pro", productPrice: 109999, productImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500", category: "mobile" },
    { id: 4, productName: "OnePlus 12", productPrice: 64999, productImage: "https://images.unsplash.com/photo-1510557880182-3d4d3cba3f9e?w=500", category: "mobile" },
    { id: 5, productName: "Nothing Phone (2a)", productPrice: 23999, productImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500", category: "mobile" },
    { id: 6, productName: "Xiaomi 14 Ultra", productPrice: 99999, productImage: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500", category: "mobile" },
    { id: 7, productName: "Motorola Edge 50 Pro", productPrice: 35999, productImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500", category: "mobile" },
    { id: 8, productName: "Vivo X100 Pro", productPrice: 89999, productImage: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500", category: "mobile" },
    { id: 9, productName: "Realme GT 6", productPrice: 40999, productImage: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500", category: "mobile" },
    { id: 10, productName: "iQOO 12 5G", productPrice: 52999, productImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500", category: "mobile" },

    // --- Laptops ---
    { id: 11, productName: "MacBook Air M3", productPrice: 104900, productImage: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", category: "laptop" },
    { id: 12, productName: "Dell XPS 13", productPrice: 145000, productImage: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500", category: "laptop" },
    { id: 13, productName: "HP Spectre x360", productPrice: 139999, productImage: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?w=500", category: "laptop" },
    { id: 14, productName: "Lenovo Yoga Slim 7i", productPrice: 89990, productImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500", category: "laptop" },
    { id: 15, productName: "ASUS Zenbook S 13 OLED", productPrice: 112990, productImage: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500", category: "laptop" },
    { id: 16, productName: "Acer Swift Go 14", productPrice: 62990, productImage: "https://images.unsplash.com/photo-1516387084557-5334b55bc39e?w=500", category: "laptop" },
    { id: 17, productName: "Samsung Galaxy Book4 Pro", productPrice: 131990, productImage: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500", category: "laptop" },
    { id: 18, productName: "Microsoft Surface Laptop 6", productPrice: 116999, productImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500", category: "laptop" },
    { id: 19, productName: "MSI Prestige 14", productPrice: 79990, productImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500", category: "laptop" },
    { id: 20, productName: "LG Gram 16", productPrice: 109990, productImage: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", category: "laptop" },

    // --- Watches ---
    { id: 21, productName: "Apple Watch Ultra 2", productPrice: 89900, productImage: "https://images.unsplash.com/photo-1544117518-30df57809919?w=500", category: "watch" },
    { id: 22, productName: "Samsung Galaxy Watch6 Classic", productPrice: 36999, productImage: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500", category: "watch" },
    { id: 23, productName: "Garmin Epix Gen 2", productPrice: 94990, productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", category: "watch" },
    { id: 24, productName: "Amazfit GTR 4", productPrice: 16999, productImage: "https://images.unsplash.com/photo-1508685096489-77a5ad2ba67d?w=500", category: "watch" },
    { id: 25, productName: "Fossil Gen 6 Wellness", productPrice: 23995, productImage: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500", category: "watch" },
    { id: 26, productName: "Noise ColorFit Pulse 4", productPrice: 2499, productImage: "https://images.unsplash.com/photo-1508685096489-77a5ad2ba67d?w=500", category: "watch" },
    { id: 27, productName: "Titan Crest", productPrice: 7995, productImage: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500", category: "watch" },
    { id: 28, productName: "Fastrack Limitless FS1", productPrice: 1999, productImage: "https://images.unsplash.com/photo-1508685096489-77a5ad2ba67d?w=500", category: "watch" },
    { id: 29, productName: "Casio G-Shock GA-2100", productPrice: 8995, productImage: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500", category: "watch" },
    { id: 30, productName: "Rolex Submariner (Pre-owned)", productPrice: 850000, productImage: "https://images.unsplash.com/photo-1587836374828-4dbaba94ee0e?w=500", category: "watch" },

    // --- Audio ---
    { id: 31, productName: "Sony WH-1000XM5", productPrice: 29990, productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", category: "audio" },
    { id: 32, productName: "Bose QuietComfort Ultra", productPrice: 35900, productImage: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500", category: "audio" },
    { id: 33, productName: "Apple AirPods Pro (2nd Gen)", productPrice: 24900, productImage: "https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=500", category: "audio" },
    { id: 34, productName: "Sennheiser Momentum 4", productPrice: 32990, productImage: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500", category: "audio" },
    { id: 35, productName: "Marshall Major IV", productPrice: 14999, productImage: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500", category: "audio" },
    { id: 36, productName: "JBL Flip 6", productPrice: 11999, productImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500", category: "audio" },
    { id: 37, productName: "Boat Nirvana 751", productPrice: 4499, productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", category: "audio" },
    { id: 38, productName: "Sony WF-1000XM5 TWS", productPrice: 23990, productImage: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500", category: "audio" },
    { id: 39, productName: "Sonos Era 100", productPrice: 29999, productImage: "https://images.unsplash.com/photo-1545454675-3531bdf9915e?w=500", category: "audio" },
    { id: 40, productName: "Harman Kardon Aura Studio 4", productPrice: 25999, productImage: "https://images.unsplash.com/photo-1545454675-3531bdf9915e?w=500", category: "audio" },

    // --- Camera ---
    { id: 41, productName: "Sony A7 IV Mirrorless", productPrice: 212990, productImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500", category: "camera" },
    { id: 42, productName: "Canon EOS R6 Mark II", productPrice: 229995, productImage: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500", category: "camera" },
    { id: 43, productName: "Fujifilm X-T5", productPrice: 149999, productImage: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=500", category: "camera" },
    { id: 44, productName: "GoPro HERO12 Black", productPrice: 37990, productImage: "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?w=500", category: "camera" },
    { id: 45, productName: "Insta360 X3", productPrice: 40990, productImage: "https://images.unsplash.com/photo-1621003463994-399b1a039755?w=500", category: "camera" },
    { id: 46, productName: "Nikon Z8", productPrice: 343995, productImage: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=500", category: "camera" },
    { id: 47, productName: "DJI Mini 4 Pro", productPrice: 94990, productImage: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500", category: "camera" },
    { id: 48, productName: "Panasonic Lumix S5II", productPrice: 174990, productImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500", category: "camera" },
    { id: 49, productName: "Sony ZV-E10", productPrice: 61490, productImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500", category: "camera" },
    { id: 50, productName: "Canon PowerShot V10", productPrice: 39995, productImage: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500", category: "camera" },

    // --- Gaming ---
    { id: 51, productName: "PlayStation 5 Slim", productPrice: 54990, productImage: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500", category: "gaming" },
    { id: 52, productName: "Xbox Series X", productPrice: 49990, productImage: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500", category: "gaming" },
    { id: 53, productName: "Nintendo Switch OLED", productPrice: 28990, productImage: "https://images.unsplash.com/photo-1578303372704-147a26222274?w=500", category: "gaming" },
    { id: 54, productName: "RTX 4090 GPU", productPrice: 169999, productImage: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500", category: "gaming" },
    { id: 55, productName: "Razer DeathAdder V3 Pro", productPrice: 14999, productImage: "https://images.unsplash.com/photo-1527814050087-37a3d7769dfe?w=500", category: "gaming" },
    { id: 56, productName: "Logitech G Pro X Superlight 2", productPrice: 15999, productImage: "https://images.unsplash.com/photo-1527814050087-37a3d7769dfe?w=500", category: "gaming" },
    { id: 57, productName: "SteelSeries Apex Pro TKL", productPrice: 18999, productImage: "https://images.unsplash.com/photo-1612198013988-931003780365?w=500", category: "gaming" },
    { id: 58, productName: "Asus ROG Ally", productPrice: 69990, productImage: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500", category: "gaming" },
    { id: 59, productName: "Steam Deck OLED", productPrice: 54990, productImage: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500", category: "gaming" },
    { id: 60, productName: "HyperX Cloud III Wireless", productPrice: 11999, productImage: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500", category: "gaming" }
];
console.log(allProducts)


function displayProducts(listOfProducts) {
    let productContainer = document.getElementById('product-container')
    console.log(productContainer)

    if (listOfProducts.length === 0) {
        productContainer.innerHTML = `<h2>No products found</h2>`
    }
    productContainer.innerHTML = listOfProducts.map((prodoct) => `
    <div class="product-card">
            <img src="${prodoct.productImage}" alt="${prodoct.category === 'mobile' ? '📱' : prodoct.category === 'laptop' ? '💻' : prodoct.category === 'watch' ? '⌚' : prodoct.category === 'audio' ? '🎧' : prodoct.category === 'camera' ? '📸' : prodoct.category === 'gaming' ? '🎮' : '📦'} ${prodoct.productName}">
            <span class="product-category">${prodoct.category}</span>
            <h2>${prodoct.productName}</h2>
            <p class="product-price">₹ ${prodoct.productPrice.toLocaleString('en-IN')}</p>
            <div class="card-buttons">
                <button onclick="addToCart(${prodoct.id})">Add to Cart 🛒</button>
                <button id="wish-btn-${prodoct.id}" class="wishlist-toggle-btn ${isInWishlist(prodoct.id) ? 'wishlisted' : ''}" onclick="addToWishlist(${prodoct.id})">${isInWishlist(prodoct.id) ? '❤️ Wishlisted' : '🤍 Wishlist'}</button>
            </div>
        </div>
    `).join('')
}
displayProducts(allProducts)


function searchFilter() {
    let text = document.getElementById('search').value.toLowerCase()
    console.log(text)

    let filterData = allProducts.filter((p) => p.productName.toLowerCase().includes(text))
    displayProducts(filterData)
}

function searchCategory(cat) {
    if (cat === "all") {
        displayProducts(allProducts)
    } else {
        let filterData = allProducts.filter((p) => p.category === cat)
        displayProducts(filterData)
    }
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let product = allProducts.find((p) => p.id === id);
    let existing = cart.find((p) => p.id === id);

    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showToast(`${product.productName} added to cart! 🛒`);
}

function addToWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let product = allProducts.find((p) => p.id === id);
    let exists = wishlist.find(p => p.id === id);

    if (exists) {
        // Remove from wishlist (toggle off)
        wishlist = wishlist.filter(p => p.id !== id);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showToast(`${product.productName} removed from Wishlist 💔`);
    } else {
        // Add to wishlist
        wishlist.push({ ...product });
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showToast(`${product.productName} added to Wishlist! ❤️`);
    }

    // Update the button visually
    let btn = document.getElementById(`wish-btn-${id}`);
    if (btn) {
        if (isInWishlist(id)) {
            btn.classList.add('wishlisted');
            btn.textContent = '❤️ Wishlisted';
        } else {
            btn.classList.remove('wishlisted');
            btn.textContent = '🤍 Wishlist';
        }
    }
    updateWishlistBadge();
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

updateCartBadge();
updateWishlistBadge();
