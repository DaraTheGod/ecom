document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    showOrderDetail();
});

function showOrderDetail() {
    if (!app.currentUser) {
        app.showToast('Please login to view order details');
        window.location.href = 'auth.html';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const orderId = parseInt(urlParams.get('id'));
    const order = app.orders.find(o => o.id === orderId);

    const container = document.getElementById('orderContainer');
    if (!order) {
        container.innerHTML = '<p>Order not found.</p>';
        return;
    }

    container.innerHTML = `
        <h2>Order #${order.id}</h2>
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
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div style="border-top: 1px solid var(--border); margin-top: 1rem; padding-top: 1rem; font-weight: 600;">
                Total: $${order.total.toFixed(2)}
            </div>
            <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="window.location.href='profile.html'">
                Back to Profile
            </button>
        </div>
    `;
}