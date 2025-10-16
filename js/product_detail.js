document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    showProductDetail();
});

function showProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = app.products.find(p => p.id === productId);
    if (!product) {
        document.getElementById('productDetail').innerHTML = '<p>Product not found.</p>';
        return;
    }

    document.getElementById('productDetail').innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        <div class="product-detail-info">
            <div class="product-category">${product.category}</div>
            <h2>${product.name}</h2>
            <div class="product-detail-price">$${product.price.toFixed(2)}</div>
            <p class="product-description">${product.description}</p>
            <div class="quantity-selector">
                <label>Quantity:</label>
                <button class="qty-btn" onclick="decreaseQty()">-</button>
                <input type="number" class="qty-input" id="qtyInput" value="1" min="1">
                <button class="qty-btn" onclick="increaseQty()">+</button>
            </div>
            <button class="btn btn-primary" onclick="addToCartWithQty(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
}

function increaseQty() {
    const input = document.getElementById('qtyInput');
    input.value = parseInt(input.value) + 1;
}

function decreaseQty() {
    const input = document.getElementById('qtyInput');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCartWithQty(productId) {
    const quantity = parseInt(document.getElementById('qtyInput').value);
    app.addToCart(productId, quantity);
    window.location.href = 'cart.html';
}