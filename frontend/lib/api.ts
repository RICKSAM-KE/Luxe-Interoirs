const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token (client-side only)
const getToken = (): string | null => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('token');
    }
    return null;
};

// Helper function to build query string
const buildQueryString = (params?: Record<string, any>): string => {
    if (!params) return '';
    const queryString = new URLSearchParams(params).toString();
    return queryString ? `?${queryString}` : '';
};

// Generic fetch wrapper
async function apiFetch<T = any>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getToken();

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });

        // Handle 401 Unauthorized
        if (response.status === 401 && typeof window !== 'undefined') {
            localStorage.removeItem('token');
            window.location.href = '/login';
            throw new Error('Unauthorized');
        }

        // Parse response
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || 'API request failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Products API
export const productsAPI = {
    getAll: (params?: any) =>
        apiFetch(`/products${buildQueryString(params)}`),

    getById: (id: string) =>
        apiFetch(`/products/${id}`),

    create: (data: any) =>
        apiFetch('/products', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    update: (id: string, data: any) =>
        apiFetch(`/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    delete: (id: string) =>
        apiFetch(`/products/${id}`, {
            method: 'DELETE',
        }),
};

// Orders API
export const ordersAPI = {
    getAll: (params?: any) =>
        apiFetch(`/orders${buildQueryString(params)}`),

    getById: (id: string) =>
        apiFetch(`/orders/${id}`),

    create: (data: any) =>
        apiFetch('/orders', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    updateStatus: (id: string, data: any) =>
        apiFetch(`/orders/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    updateTracking: (id: string, data: any) =>
        apiFetch(`/orders/${id}/tracking`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
};

// Users API
export const usersAPI = {
    getAll: () =>
        apiFetch('/users'),

    getById: (id: string) =>
        apiFetch(`/users/${id}`),

    updateProfile: (data: any) =>
        apiFetch('/users/profile', {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    addToWishlist: (productId: string) =>
        apiFetch(`/users/wishlist/${productId}`, {
            method: 'POST',
        }),

    removeFromWishlist: (productId: string) =>
        apiFetch(`/users/wishlist/${productId}`, {
            method: 'DELETE',
        }),
};

// Auth API
export const authAPI = {
    register: (data: any) =>
        apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    login: (data: any) =>
        apiFetch('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    getMe: () =>
        apiFetch('/auth/me'),
};

// Analytics API
export const analyticsAPI = {
    getDashboard: (params?: any) =>
        apiFetch(`/analytics/dashboard${buildQueryString(params)}`),

    getSales: (params?: any) =>
        apiFetch(`/analytics/sales${buildQueryString(params)}`),
};

// Export a default object with all APIs
export default {
    products: productsAPI,
    orders: ordersAPI,
    users: usersAPI,
    auth: authAPI,
    analytics: analyticsAPI,
};
