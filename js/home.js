document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    renderProducts();
});

function renderProducts(filter = 'all', searchTerm = '') {
    const grid = document.getElementById('productsGrid');
    let filtered = app.products;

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
        <div class="product-card" onclick="window.location.href='product_detail.html?id=${product.id}'">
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
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value;
    const category = document.getElementById('categoryFilter').value;
    renderProducts(category, searchTerm);
}