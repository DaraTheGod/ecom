document.addEventListener('DOMContentLoaded', () => {
    app.loadFromStorage();
    app.updateCartBadge();
    app.updateAuthButton();
    showAuth();
});

function showAuth() {
    if (app.currentUser) {
        window.location.href = 'profile.html';
        return;
    }

    const container = document.getElementById('authContainer');
    container.innerHTML = `
        <div class="auth-tabs">
            <button class="auth-tab active" onclick="switchAuthTab('login')">Login</button>
            <button class="auth-tab" onclick="switchAuthTab('register')">Register</button>
        </div>
        <form id="loginForm" onsubmit="login(event)">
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
        <form id="registerForm" class="hidden" onsubmit="register(event)">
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
}

function switchAuthTab(tab) {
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
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    app.currentUser = {
        name: email.split('@')[0],
        email: email
    };

    app.saveToStorage();
    app.updateAuthButton();
    app.showToast('Logged in successfully!');
    window.location.href = 'profile.html';
}

function register(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;

    app.currentUser = { name, email };
    app.saveToStorage();
    app.updateAuthButton();
    app.showToast('Account created successfully!');
    window.location.href = 'profile.html';
}