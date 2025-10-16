document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    showProfile();
});

function showProfile() {
    if (!app.currentUser) {
        app.showToast('Please login to view profile');
        window.location.href = 'auth.html';
        return;
    }

    const container = document.getElementById('profileContainer');
    const userOrders = app.orders;

    container.innerHTML = `
        <div class="profile-header">
            <div class="profile-avatar">${app.currentUser.name.charAt(0).toUpperCase()}</div>
            <div>
                <h2>${app.currentUser.name}</h2>
                <p>${app.currentUser.email}</p>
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
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div style="border-top: 1px solid var(--border); margin-top: 1rem; padding-top: 1rem; font-weight: 600;">
                    Total: $${order.total.toFixed(2)}
                </div>
                <button class="btn btn-primary btn-small" style="margin-top: 1rem;" onclick="window.location.href='order_detail.html?id=${order.id}'">
                    View Details
                </button>
            </div>
        `).join('')}
        
        <button class="btn btn-secondary" style="width: 100%; margin-top: 2rem;" onclick="logout()">
            Logout
        </button>
    `;
}

function logout() {
    app.currentUser = null;
    app.saveToStorage();
    app.updateAuthButton();
    app.showToast('Logged out successfully');
    window.location.href = 'auth.html';
}