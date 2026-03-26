// Main page utilities
function checkAuthentication() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
        try {
            const userData = JSON.parse(user);
            updateNavbar(userData);
            return userData;
        } catch (e) {
            console.error('Error parsing user data:', e);
            logout();
        }
    }
    return null;
}

function updateNavbar(user) {
    const authNav = document.getElementById('authNav');
    const userNav = document.getElementById('userNav');
    const adminNav = document.getElementById('adminNav');
    const logoutNav = document.getElementById('logoutNav');

    if (authNav) authNav.style.display = 'none';
    if (logoutNav) logoutNav.style.display = 'block';
    if (userNav) userNav.style.display = 'block';

    // Check if user is admin
    if (user && user.roles && user.roles.some(role => role.name === 'ADMIN')) {
        if (adminNav) adminNav.style.display = 'block';
    }
}

function handleLogout() {
    authService.logout();
    window.location.href = 'index.html';
}

function navigateTo(url) {
    if (url === '#') {
        alert('This feature is coming soon!');
        return;
    }
    window.location.href = url;
}

function showError(message, elementId = 'errorMessage') {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
    }
}

function showSuccess(message, elementId = 'successMessage') {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
    }
}

function clearMessages(errorId = 'errorMessage', successId = 'successMessage') {
    const error = document.getElementById(errorId);
    const success = document.getElementById(successId);
    if (error) error.style.display = 'none';
    if (success) success.style.display = 'none';
}

// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();

    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
});
