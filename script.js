const app = {
    currentUser: null,
    cart: [],
    orders: [],
    products: [
        {
            id: 1,
            name: "Classic Cotton T-Shirt",
            category: "clothing",
            price: 29.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23e0e7ff' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%234f46e5'%3ET-Shirt%3C/text%3E%3C/svg%3E",
            description: "Comfortable premium cotton t-shirt perfect for everyday wear. Available in multiple colors."
        },
        {
            id: 2,
            name: "Leather Handbag",
            category: "accessories",
            price: 89.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23fef3c7' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%23d97706'%3EHandbag%3C/text%3E%3C/svg%3E",
            description: "Elegant genuine leather handbag with multiple compartments. Perfect for work or casual outings."
        },
        {
            id: 3,
            name: "Ceramic Vase Set",
            category: "home",
            price: 45.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23dbeafe' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%232563eb'%3EVase Set%3C/text%3E%3C/svg%3E",
            description: "Beautiful set of 3 ceramic vases in modern design. Adds elegance to any room."
        },
        {
            id: 4,
            name: "Denim Jacket",
            category: "clothing",
            price: 79.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23e0e7ff' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%234f46e5'%3EJacket%3C/text%3E%3C/svg%3E",
            description: "Classic denim jacket with vintage wash. A timeless piece for any wardrobe."
        },
        {
            id: 5,
            name: "Sunglasses",
            category: "accessories",
            price: 39.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23fef3c7' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='20' text-anchor='middle' dy='.3em' fill='%23d97706'%3ESunglasses%3C/text%3E%3C/svg%3E",
            description: "UV protection sunglasses with polarized lenses. Stylish and protective."
        },
        {
            id: 6,
            name: "Throw Pillow Set",
            category: "home",
            price: 34.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23dbeafe' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%232563eb'%3EPillows%3C/text%3E%3C/svg%3E",
            description: "Set of 4 decorative throw pillows. Soft, comfortable, and stylish."
        },
        {
            id: 7,
            name: "Sneakers",
            category: "clothing",
            price: 69.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23e0e7ff' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%234f46e5'%3ESneakers%3C/text%3E%3C/svg%3E",
            description: "Comfortable athletic sneakers perfect for daily activities and light workouts."
        },
        {
            id: 8,
            name: "Watch",
            category: "accessories",
            price: 129.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23fef3c7' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%23d97706'%3EWatch%3C/text%3E%3C/svg%3E",
            description: "Elegant minimalist watch with leather strap. Water resistant up to 50m."
        },
        {
            id: 9,
            name: "Wall Art Canvas",
            category: "home",
            price: 54.99,
            image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23dbeafe' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%232563eb'%3EWall Art%3C/text%3E%3C/svg%3E",
            description: "Modern abstract canvas art print. Ready to hang, adds character to any space."
        }
    ],

    init() {
        this.loadFromStorage();
        this.renderProducts();
        this.updateCartBadge();
        this.updateAuthButton();
    },

    loadFromStorage() {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const savedUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        
        this.cart = savedCart;
        this.currentUser = savedUser;
        this.orders = savedOrders;
    },

    saveToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        localStorage.setItem('orders', JSON.stringify(this.orders));
    },

    renderProducts(filter = 'all', searchTerm = '') {
        const grid = document.getElementById('productsGrid');
        let filtered = this.products;

        if (filter !== 'all') {
            filtered = filtered.filter(p => p.category === filter);
        }

        if (searchTerm) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        grid.innerHTML = filtered.map(product => `
            <div class="product-card" onclick="app.showProductDetail(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); app.addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },

    searchProducts() {
        const searchTerm = document.getElementById('searchInput').value;
        const category = document.getElementById('categoryFilter').value;
        this.renderProducts(category, searchTerm);
    },

    showProductDetail(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const detail = document.getElementById('productDetail');
        detail.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            <div class="product-detail-info">
                <div class="product-category">${product.category}</div>
                <h2>${product.name}</h2>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <p class="product-description">${product.description}</p>
                <div class="quantity-selector">
                    <label>Quantity:</label>
                    <button class="qty-btn" onclick="app.decreaseQty()">-</button>
                    <input type="number" class="qty-input" id="qtyInput" value="1" min="1">
                    <button class="qty-btn" onclick="app.increaseQty()">+</button>
                </div>
                <button class="btn btn-primary" onclick="app.addToCartWithQty(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        this.openModal('productModal');
    },

    increaseQty() {
        const input = document.getElementById('qtyInput');
        input.value = parseInt(input.value) + 1;
    },

    decreaseQty() {
        const input = document.getElementById('qtyInput');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    },

    addToCart(productId) {
        this.addToCartWithQty(productId, 1);
    },

    addToCartWithQty(productId, qty = null) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const quantity = qty || parseInt(document.getElementById('qtyInput')?.value || 1);
        
        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ ...product, quantity });
        }

        this.saveToStorage();
        this.updateCartBadge();
        this.showToast('Added to cart!');
        this.closeModal('productModal');
    },

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartBadge();
        this.showCart();
    },

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            }
            this.saveToStorage();
            this.updateCartBadge();
            this.showCart();
        }
    },

    showCart() {
        const container = document.getElementById('cartContainer');
        
        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <h2>Your cart is empty</h2>
                    <p>Add some products to get started!</p>
                    <button class="btn btn-primary" onclick="app.closeModal('cartModal')">Continue Shopping</button>
                </div>
            `;
        } else {
            const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.1;
            const total = subtotal + tax;

            container.innerHTML = `
                <h2>Shopping Cart</h2>
                <div class="cart-items">
                    ${this.cart.map(item => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                            <div class="cart-item-info">
                                <div class="cart-item-name">${item.name}</div>
                                <div class="cart-item-price">${item.price.toFixed(2)}</div>
                            </div>
                            <div class="quantity-selector">
                                <button class="qty-btn" onclick="app.updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                                <input type="number" class="qty-input" value="${item.quantity}" 
                                    onchange="app.updateCartQuantity(${item.id}, this.value)" min="1">
                                <button class="qty-btn" onclick="app.updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                            </div>
                            <button class="btn btn-secondary btn-small" onclick="app.removeFromCart(${item.id})">Remove</button>
                        </div>
                    `).join('')}
                </div>
                <div class="cart-summary">
                    <div class="summary-row">
                        <span>Subtotal:</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Tax (10%):</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div class="summary-row summary-total">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="app.showCheckout()">
                        Proceed to Checkout
                    </button>
                </div>
            `;
        }
        
        this.openModal('cartModal');
    },

    showCheckout() {
        if (!this.currentUser) {
            this.closeModal('cartModal');
            this.showToast('Please login to checkout');
            this.showAuth();
            return;
        }

        const container = document.getElementById('cartContainer');
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.1;
        const total = subtotal + tax;

        container.innerHTML = `
            <h2>Checkout</h2>
            <form onsubmit="app.completeOrder(event)">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" class="form-input" value="${this.currentUser.name}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-input" value="${this.currentUser.email}" required>
                </div>
                <div class="form-group">
                    <label>Shipping Address</label>
                    <input type="text" class="form-input" placeholder="Street Address" required>
                </div>
                <div class="form-group">
                    <label>City</label>
                    <input type="text" class="form-input" placeholder="City" required>
                </div>
                <div class="form-group">
                    <label>Postal Code</label>
                    <input type="text" class="form-input" placeholder="Postal Code" required>
                </div>
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" class="form-input" placeholder="1234 5678 9012 3456" required>
                </div>
                <div class="cart-summary">
                    <div class="summary-row summary-total">
                        <span>Total to Pay:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                    Complete Order
                </button>
                <button type="button" class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;" onclick="app.showCart()">
                    Back to Cart
                </button>
            </form>
        `;
    },

    completeOrder(event) {
        event.preventDefault();
        
        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1,
            status: 'processing'
        };

        this.orders.push(order);
        this.cart = [];
        this.saveToStorage();
        this.updateCartBadge();
        
        this.closeModal('cartModal');
        this.showToast('Order placed successfully!');
        
        setTimeout(() => {
            this.showProfile();
        }, 1000);
    },

    showAuth() {
        if (this.currentUser) {
            this.showProfile();
            return;
        }

        const container = document.getElementById('authContainer');
        container.innerHTML = `
            <div class="auth-tabs">
                <button class="auth-tab active" onclick="app.switchAuthTab('login')">Login</button>
                <button class="auth-tab" onclick="app.switchAuthTab('register')">Register</button>
            </div>
            <form id="loginForm" onsubmit="app.login(event)">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-input" id="loginEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" class="form-input" id="loginPassword" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Login</button>
            </form>
            <form id="registerForm" class="hidden" onsubmit="app.register(event)">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" class="form-input" id="registerName" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-input" id="registerEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" class="form-input" id="registerPassword" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Register</button>
            </form>
        `;
        this.openModal('authModal');
    },

    switchAuthTab(tab) {
        const tabs = document.querySelectorAll('.auth-tab');
        tabs.forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');

        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        if (tab === 'login') {
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        } else {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        }
    },

    login(event) {
        event.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // Simple demo login - in real app, would validate against backend
        this.currentUser = {
            name: email.split('@')[0],
            email: email
        };

        this.saveToStorage();
        this.updateAuthButton();
        this.closeModal('authModal');
        this.showToast('Logged in successfully!');
    },

    register(event) {
        event.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;

        this.currentUser = { name, email };
        this.saveToStorage();
        this.updateAuthButton();
        this.closeModal('authModal');
        this.showToast('Account created successfully!');
    },

    logout() {
        this.currentUser = null;
        this.saveToStorage();
        this.updateAuthButton();
        this.closeModal('profileModal');
        this.showToast('Logged out successfully');
    },

    showProfile() {
        if (!this.currentUser) {
            this.showAuth();
            return;
        }

        const container = document.getElementById('profileContainer');
        const userOrders = this.orders.filter(o => true); // In real app, filter by user

        container.innerHTML = `
            <div class="profile-header">
                <div class="profile-avatar">${this.currentUser.name.charAt(0).toUpperCase()}</div>
                <div>
                    <h2>${this.currentUser.name}</h2>
                    <p>${this.currentUser.email}</p>
                </div>
            </div>
            
            <h3 style="margin-bottom: 1rem;">Order History</h3>
            ${userOrders.length === 0 ? `
                <p style="text-align: center; color: var(--text-light); padding: 2rem;">
                    No orders yet. Start shopping!
                </p>
            ` : userOrders.map(order => `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <div style="font-weight: 600;">Order #${order.id}</div>
                            <div style="color: var(--text-light); font-size: 0.9rem;">
                                ${new Date(order.date).toLocaleDateString()}
                            </div>
                        </div>
                        <span class="status-badge status-${order.status}">
                            ${order.status}
                        </span>
                    </div>
                    <div>
                        ${order.items.map(item => `
                            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0;">
                                <span>${item.name} x${item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div style="border-top: 1px solid var(--border); margin-top: 1rem; padding-top: 1rem; font-weight: 600;">
                        Total: ${order.total.toFixed(2)}
                    </div>
                </div>
            `).join('')}
            
            <button class="btn btn-secondary" style="width: 100%; margin-top: 2rem;" onclick="app.logout()">
                Logout
            </button>
        `;
        
        this.openModal('profileModal');
    },

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    },

    updateAuthButton() {
        const btn = document.getElementById('authBtn');
        btn.textContent = this.currentUser ? '👤' : '👤';
        btn.onclick = () => this.currentUser ? this.showProfile() : this.showAuth();
    },

    openModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    },

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    },

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    },

    showPage(page) {
        // Simple page navigation for SPA
        window.scrollTo(0, 0);
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});