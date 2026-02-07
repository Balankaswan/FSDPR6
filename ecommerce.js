// ===== Product Data =====
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 79.99,
        originalPrice: 129.99,
        description: "Premium noise-cancelling wireless headphones with 20-hour battery life",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 248
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 199.99,
        originalPrice: 299.99,
        description: "Fitness tracking, heart rate monitor, and water resistant smart watch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        rating: 4.8,
        reviews: 512
    },
    {
        id: 3,
        name: "Casual T-Shirt",
        category: "fashion",
        price: 24.99,
        originalPrice: 39.99,
        description: "Comfortable cotton t-shirt perfect for everyday wear",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        rating: 4.2,
        reviews: 156
    },
    {
        id: 4,
        name: "Designer Jeans",
        category: "fashion",
        price: 59.99,
        originalPrice: 99.99,
        description: "Premium denim with perfect fit and durability",
        image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
        rating: 4.6,
        reviews: 389
    },
    {
        id: 5,
        name: "Modern Desk Lamp",
        category: "home",
        price: 44.99,
        originalPrice: 69.99,
        description: "LED desk lamp with adjustable brightness and USB charging",
        image: "https://images.unsplash.com/photo-1565636192335-14c2b8ba2b13?w=500&h=500&fit=crop",
        rating: 4.7,
        reviews: 203
    },
    {
        id: 6,
        name: "Plant Pot Set",
        category: "home",
        price: 34.99,
        originalPrice: 54.99,
        description: "Set of 3 ceramic plant pots with drainage holes",
        image: "https://images.unsplash.com/photo-1578207135367-3f572b5e8457?w=500&h=500&fit=crop",
        rating: 4.4,
        reviews: 178
    },
    {
        id: 7,
        name: "Portable Speaker",
        category: "electronics",
        price: 89.99,
        originalPrice: 149.99,
        description: "Waterproof Bluetooth speaker with 20-hour battery life",
        image: "https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 421
    },
    {
        id: 8,
        name: "Winter Jacket",
        category: "fashion",
        price: 89.99,
        originalPrice: 149.99,
        description: "Warm and stylish winter jacket with water-resistant material",
        image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
        rating: 4.7,
        reviews: 334
    },
    {
        id: 9,
        name: "Bed Sheet Set",
        category: "home",
        price: 49.99,
        originalPrice: 79.99,
        description: "Premium cotton bed sheet set, soft and durable",
        image: "https://images.unsplash.com/photo-1540932239986-310128078ceb?w=500&h=500&fit=crop",
        rating: 4.3,
        reviews: 267
    },
    {
        id: 10,
        name: "USB-C Hub",
        category: "electronics",
        price: 34.99,
        originalPrice: 59.99,
        description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
        rating: 4.6,
        reviews: 291
    },
    {
        id: 11,
        name: "Running Shoes",
        category: "fashion",
        price: 119.99,
        originalPrice: 179.99,
        description: "High-performance running shoes with advanced cushioning",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        rating: 4.8,
        reviews: 578
    },
    {
        id: 12,
        name: "Coffee Maker",
        category: "home",
        price: 69.99,
        originalPrice: 119.99,
        description: "Programmable coffee maker with thermal carafe",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 312
    }
];

// ===== Cart Management =====
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
}

function updateCartItemQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartCount();
        }
    }
}

function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty');
        return;
    }
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartCount();
        showNotification('Cart cleared');
    }
}

// ===== Notification System =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Product Grid Rendering =====
function renderProducts(productsToDisplay = products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        const isInCart = cart.some(item => item.id === product.id);

        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/250?text=${encodeURIComponent(product.name)}'">
            <div class="product-content">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price-section">
                    <span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <span class="discount-badge">-${discount}%</span>
                </div>
                <div class="product-actions">
                    <button class="view-btn" data-product-id="${product.id}">View Details</button>
                    <button class="add-btn ${isInCart ? 'added' : ''}" data-product-id="${product.id}">
                        ${isInCart ? '✓ In Cart' : 'Add Cart'}
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(productCard);
    });

    attachProductCardListeners();
}

function attachProductCardListeners() {
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            openProductModal(productId);
        });
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            addToCart(productId);
            e.target.classList.add('added');
            e.target.textContent = '✓ In Cart';
            setTimeout(() => {
                if (!cart.find(item => item.id === productId)) {
                    e.target.classList.remove('added');
                    e.target.textContent = 'Add Cart';
                }
            }, 2000);
        });
    });
}

// ===== Filtering =====
function filterProducts(category) {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filtered);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        filterProducts(e.target.dataset.filter);
    });
});

// ===== Modal Management =====
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductDesc').textContent = product.description;
    document.getElementById('modalProductRating').innerHTML = `${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} (${product.reviews} reviews)`;
    document.getElementById('modalProductOriginal').textContent = `$${product.originalPrice.toFixed(2)}`;
    document.getElementById('modalProductPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('qtyInput').value = 1;

    const modal = document.getElementById('productModal');
    modal.classList.add('show');

    document.getElementById('addToCartBtn').onclick = function() {
        const quantity = parseInt(document.getElementById('qtyInput').value);
        addToCart(productId, quantity);
        modal.classList.remove('show');
    };
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// ===== Modal Close Listeners =====
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', (e) => {
        e.target.closest('.modal').classList.remove('show');
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// ===== Quantity Controls in Modal =====
document.getElementById('increaseQty').addEventListener('click', () => {
    const input = document.getElementById('qtyInput');
    input.value = Math.min(parseInt(input.value) + 1, 10);
});

document.getElementById('decreaseQty').addEventListener('click', () => {
    const input = document.getElementById('qtyInput');
    input.value = Math.max(parseInt(input.value) - 1, 1);
});

document.getElementById('qtyInput').addEventListener('change', (e) => {
    let value = parseInt(e.target.value);
    if (isNaN(value) || value < 1) value = 1;
    if (value > 10) value = 10;
    e.target.value = value;
});

// ===== Login Modal =====
document.getElementById('loginBtn').addEventListener('click', () => {
    document.getElementById('loginModal').classList.add('show');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple validation
    if (email && password) {
        localStorage.setItem('userEmail', email);
        closeModal('loginModal');
        document.getElementById('loginBtn').textContent = '👤 ' + email.split('@')[0];
        showNotification('Successfully logged in!');
        document.getElementById('loginForm').reset();
    }
});

// ===== Clear Cart Button =====
document.getElementById('clearCartBtn').addEventListener('click', clearCart);

// ===== Navigation Links =====
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== Cart Icon Click =====
document.querySelector('.cart-icon-wrapper').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products!');
        return;
    }
    alert(`You have ${cart.reduce((sum, item) => sum + item.quantity, 0)} items in your cart.\nTotal: $${(cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 1.1).toFixed(2)}`);
});

// ===== Initialize Page =====
function initializePage() {
    renderProducts();
    updateCartCount();

    // Check if user is logged in
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        document.getElementById('loginBtn').textContent = '👤 ' + userEmail.split('@')[0];
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}

// ===== Add animation to styles dynamically =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
