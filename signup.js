// Signup page functionality
document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');

    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleSignup();
        });
    }

    // Check if already logged in
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'dashboard.html';
    }
});

async function handleSignup() {
    clearMessages('errorMessage', 'successMessage');

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const signupBtn = document.getElementById('signupBtn');

    // Validation
    if (!username || !email || !password || !confirmPassword) {
        showError('Please fill in all fields', 'errorMessage');
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match', 'errorMessage');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters long', 'errorMessage');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Please enter a valid email address', 'errorMessage');
        return;
    }

    signupBtn.disabled = true;
    signupBtn.textContent = 'Creating Account...';

    try {
        const response = await authService.signup(username, email, password);

        showSuccess('Account created successfully! Redirecting to login...', 'successMessage');

        // Redirect to login
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    } catch (error) {
        console.error('Signup error:', error);
        showError(
            error.message || 'Signup failed. Please try again.',
            'errorMessage'
        );
    } finally {
        signupBtn.disabled = false;
        signupBtn.textContent = 'Create Account';
    }
}
