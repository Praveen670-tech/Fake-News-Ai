// API Configuration
const API_BASE_URL = 'http://localhost:8080/api';

class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
        this.token = localStorage.getItem('token');
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    getToken() {
        return this.token;
    }

    clearToken() {
        this.token = null;
        localStorage.removeItem('token');
    }

    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
        };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    async request(endpoint, method = 'GET', data = null) {
        const url = `${this.baseURL}${endpoint}`;
        const isFormData = data instanceof FormData;

        const options = {
            method,
            headers: this.getHeaders(),
        };

        if (isFormData) {
            // Let the browser set the content-type with boundary for FormData
            delete options.headers['Content-Type'];
            options.body = data;
        } else if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);

            if (response.status === 401) {
                // Unauthorized - clear token and redirect to login
                this.clearToken();
                localStorage.removeItem('user');
                // If we're already on the login page, don't redirect again (prevents flicker/loop)
                try {
                    const path = window.location.pathname || '';
                    if (!path.endsWith('login.html') && !path.endsWith('/login')) {
                        window.location.href = 'login.html';
                    }
                } catch (e) {
                    // if window is not available for some reason, fall back to redirect
                    window.location.href = 'login.html';
                }
                return null;
            }

            const text = await response.text();
            const result = text ? JSON.parse(text) : {};

            if (!response.ok) {
                throw new Error(result.message || `HTTP error! status: ${response.status}`);
            }

            // Extract data from ApiResponse wrapper
            if (result.success === false) {
                throw new Error(result.message || 'Request failed');
            }

            return result.data || result;
        } catch (error) {
            throw error;
        }
    }

    async get(endpoint) {
        return this.request(endpoint, 'GET');
    }

    async post(endpoint, data) {
        return this.request(endpoint, 'POST', data);
    }

    async put(endpoint, data) {
        return this.request(endpoint, 'PUT', data);
    }

    async delete(endpoint) {
        return this.request(endpoint, 'DELETE');
    }
}

// Initialize global API client
const apiClient = new APIClient(API_BASE_URL);

// Auth Service
const authService = {
    login: async (identifier, password) => {
        const payload = identifier.includes('@')
            ? { email: identifier, password }
            : { username: identifier, password };

        const response = await apiClient.post('/auth/login', payload);
        if (response.token) {
            apiClient.setToken(response.token);
        }
        return response;
    },

    signup: async (username, email, password) => {
        return apiClient.post('/auth/signup', { username, email, password });
    },

    logout: async () => {
        try {
            await apiClient.post('/auth/logout', {});
        } catch (e) {
            console.error('Logout error:', e);
        }
        apiClient.clearToken();
        localStorage.removeItem('user');
    }
};

// User Service
const userService = {
    getProfile: async () => {
        return apiClient.get('/user/profile');
    },

    updateProfile: async (userData) => {
        return apiClient.put('/user/profile', userData);
    },

    getAllUsers: async () => {
        return apiClient.get('/user/all');
    }
};

// Admin Service
const adminService = {
    getAllUsers: async () => {
        return apiClient.get('/admin/users');
    },

    getAllSessions: async () => {
        return apiClient.get('/admin/sessions');
    },

    deleteUser: async (userId) => {
        return apiClient.delete(`/admin/users/${userId}`);
    },

    getStatistics: async () => {
        return apiClient.get('/admin/statistics');
    }
};
