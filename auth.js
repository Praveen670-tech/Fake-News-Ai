// Auth page functionality
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleLogin();
        });
    }

    // Check if already logged in
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'dashboard.html';
    }
});

async function handleLogin() {
    clearMessages('errorMessage', 'successMessage');

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.getElementById('loginBtn');

    if (!username || !password) {
        showError('Please fill in all fields', 'errorMessage');
        return;
    }

    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';

    try {
        const response = await authService.login(username, password);

        apiClient.setToken(response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
    } catch (error) {
        console.error('Login error:', error);
        showError(
            error.message || 'Login failed. Please check your credentials.',
            'errorMessage'
        );
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Login';
    }
}
