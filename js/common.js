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
            image: "/assests/images/1.jpg",
            description: "Comfortable premium cotton t-shirt perfect for everyday wear. Available in multiple colors."
        },
        {
            id: 2,
            name: "Leather Handbag",
            category: "accessories",
            price: 89.99,
            image: "/assests/images/2.jpg",
            description: "Elegant genuine leather handbag with multiple compartments. Perfect for work or casual outings."
        },
        {
            id: 3,
            name: "Ceramic Vase Set",
            category: "home",
            price: 45.99,
            image: "/assests/images/3.jpg",
            description: "Beautiful set of 3 ceramic vases in modern design. Adds elegance to any room."
        },
        {
            id: 4,
            name: "Denim Jacket",
            category: "clothing",
            price: 79.99,
            image: "/assests/images/4.jpg",
            description: "Classic denim jacket with vintage wash. A timeless piece for any wardrobe."
        },
        // {
        //     id: 5,
        //     name: "Sunglasses",
        //     category: "accessories",
        //     price: 39.99,
        //     image: "assets/images/sunglasses.jpg",
        //     description: "UV protection sunglasses with polarized lenses. Stylish and protective."
        // },
        // {
        //     id: 6,
        //     name: "Throw Pillow Set",
        //     category: "home",
        //     price: 34.99,
        //     image: "assets/images/pillows.jpg",
        //     description: "Set of 4 decorative throw pillows. Soft, comfortable, and stylish."
        // },
        // {
        //     id: 7,
        //     name: "Sneakers",
        //     category: "clothing",
        //     price: 69.99,
        //     image: "assets/images/sneakers.jpg",
        //     description: "Comfortable athletic sneakers perfect for daily activities and light workouts."
        // },
        // {
        //     id: 8,
        //     name: "Watch",
        //     category: "accessories",
        //     price: 129.99,
        //     image: "assets/images/watch.jpg",
        //     description: "Elegant minimalist watch with leather strap. Water resistant up to 50m."
        // },
        // {
        //     id: 9,
        //     name: "Wall Art Canvas",
        //     category: "home",
        //     price: 54.99,
        //     image: "assets/images/wallart.jpg",
        //     description: "Modern abstract canvas art print. Ready to hang, adds character to any space."
        // }
    ],

    loadFromStorage() {
        this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
        this.currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        this.orders = JSON.parse(localStorage.getItem('orders') || '[]');
    },

    saveToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        localStorage.setItem('orders', JSON.stringify(this.orders));
    },

    addToCart(productId, quantity = 1) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ ...product, quantity });
        }
        this.saveToStorage();
        this.showToast('Added to cart!');
    },

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveToStorage();
    },

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            }
            this.saveToStorage();
        }
    },

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    },

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;
        }
    },

    updateAuthButton() {
        const btn = document.getElementById('authBtn');
        if (btn) {
            btn.textContent = this.currentUser ? '👤' : '👤';
            btn.onclick = () => window.location.href = this.currentUser ? 'profile.html' : 'auth.html';
        }
    }
};