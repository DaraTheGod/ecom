document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    showCart();
});

function showCart() {
    const container = document.getElementById('cartContainer');
    
    if (app.cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <h2>Your cart is empty</h2>
                <p>Add some products to get started!</p>
                <button class="btn btn-primary" onclick="window.location.href='home.html'">Continue Shopping</button>
            </div>
        `;
    } else {
        const subtotal = app.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.1;
        const total = subtotal + tax;

        container.innerHTML = `
            <h2>Shopping Cart</h2>
            <div class="cart-items">
                ${app.cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <div class="quantity-selector">
                            <button class="qty-btn" onclick="app.updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <input type="number" class="qty-input" value="${item.quantity}" 
                                onchange="app.updateCartQuantity(${item.id}, this.value)" min="1">
                            <button class="qty-btn" onclick="app.updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn btn-secondary btn-small" onclick="app.removeFromCart(${item.id}); showCart()">Remove</button>
                    </div>
                `).join('')}
            </div>
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal:</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (10%):</span>
                    <span>$${tax.toFixed(2)}</span>
                </div>
                <div class="summary-row summary-total">
                    <span>Total:</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
                <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="window.location.href='checkout.html'">
                    Proceed to Checkout
                </button>
            </div>
        `;
    }
}