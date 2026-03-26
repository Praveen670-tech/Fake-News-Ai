// Admin page functionality
document.addEventListener('DOMContentLoaded', async () => {
    const user = checkAuthentication();

    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Check if user is admin
    if (!user.roles || !user.roles.some(role => role.name === 'ADMIN')) {
        alert('You do not have permission to access this page');
        window.location.href = 'dashboard.html';
        return;
    }

    await loadUsers();
    await loadStatistics();
});

function checkAuthentication() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
        try {
            return JSON.parse(user);
        } catch (e) {
            authService.logout();
            return null;
        }
    }
    return null;
}

async function loadUsers() {
    const usersTable = document.getElementById('usersTable');
    const errorMessage = document.getElementById('errorMessage');

    try {
        const response = await adminService.getAllUsers();

        if (!response || !response.users || response.users.length === 0) {
            usersTable.innerHTML = '<tr><td colspan="5" style="text-align: center;">No users found</td></tr>';
            return;
        }

        let html = '';
        response.users.forEach(user => {
            const roles = user.roles ? user.roles.map(r => r.name).join(', ') : 'USER';
            html += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.username}</td>
                    <td>${user.email || 'N/A'}</td>
                    <td>${roles}</td>
                    <td>
                        <button class="btn btn-secondary" onclick="deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `;
        });

        usersTable.innerHTML = html;
    } catch (error) {
        console.error('Error loading users:', error);
        usersTable.innerHTML = '<tr><td colspan="5" style="text-align: center;">Error loading users</td></tr>';
        if (errorMessage) {
            errorMessage.textContent = error.message || 'Failed to load users';
            errorMessage.style.display = 'block';
        }
    }
}

async function loadStatistics() {
    try {
        const response = await adminService.getStatistics();

        if (response) {
            const totalUsers = document.getElementById('totalUsers');
            const totalAnalyses = document.getElementById('totalAnalyses');
            const activeSessions = document.getElementById('activeSessions');

            if (totalUsers) totalUsers.textContent = response.totalUsers || 0;
            if (totalAnalyses) totalAnalyses.textContent = response.totalAnalyses || 0;
            if (activeSessions) activeSessions.textContent = response.activeSessions || 0;
        }
    } catch (error) {
        console.error('Error loading statistics:', error);
        // Use default values if statistics fail
        document.getElementById('totalUsers').textContent = '0';
        document.getElementById('totalAnalyses').textContent = '0';
        document.getElementById('activeSessions').textContent = '0';
    }
}

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }

    try {
        await adminService.deleteUser(userId);
        alert('User deleted successfully');
        await loadUsers();
    } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user: ' + error.message);
    }
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        authService.logout();
        window.location.href = 'index.html';
    }
}
