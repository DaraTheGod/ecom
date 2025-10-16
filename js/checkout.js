document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    showCheckout();
});

function showCheckout() {
    if (!app.currentUser) {
        app.showToast('Please login to checkout');
        window.location.href = 'auth.html';
        return;
    }

    const container = document.getElementById('cartContainer');
    const subtotal = app.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    container.innerHTML = `
        <h2>Checkout</h2>
        <form onsubmit="completeOrder(event)">
            <div class="form-group">
                <label>Full Name</label>
                <input type="text" class="form-input" value="${app.currentUser.name}" required>
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" class="form-input" value="${app.currentUser.email}" required>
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
                    <span>$${total.toFixed(2)}</span>
                </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                Complete Order
            </button>
            <button type="button" class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;" onclick="window.location.href='cart.html'">
                Back to Cart
            </button>
        </form>
    `;
}

function completeOrder(event) {
    event.preventDefault();
    
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...app.cart],
        total: app.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1,
        status: 'processing'
    };

    app.orders.push(order);
    app.cart = [];
    app.saveToStorage();
    app.updateCartBadge();
    app.showToast('Order placed successfully!');
    window.location.href = 'profile.html';
}