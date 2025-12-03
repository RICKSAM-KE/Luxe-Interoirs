const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface RequestOptions extends RequestInit {
    requiresAuth?: boolean;
}

/**
 * Make an authenticated API request
 */
export async function apiRequest(
    endpoint: string,
    options: RequestOptions = {}
) {
    const { requiresAuth = false, ...fetchOptions } = options;

    const headers: Record<string, string> = {
        "Content-Type": "application/json",
    };

    // Merge any additional headers
    if (fetchOptions.headers) {
        const additionalHeaders = fetchOptions.headers as Record<string, string>;
        Object.assign(headers, additionalHeaders);
    }

    // Add auth token if required
    if (requiresAuth) {
        const token = localStorage.getItem("token");
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...fetchOptions,
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || data.message || "Request failed");
    }

    return data;
}

/**
 * Auth API calls
 */
export const authAPI = {
    login: (email: string, password: string) =>
        apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password }),
        }),

    register: (name: string, email: string, password: string) =>
        apiRequest("/auth/register", {
            method: "POST",
            body: JSON.stringify({ name, email, password }),
        }),

    getMe: () =>
        apiRequest("/auth/me", {
            requiresAuth: true,
        }),
};

/**
 * User API calls
 */
export const userAPI = {
    getProfile: () =>
        apiRequest("/users/profile", {
            requiresAuth: true,
        }),

    updateProfile: (data: any) =>
        apiRequest("/users/profile", {
            method: "PUT",
            requiresAuth: true,
            body: JSON.stringify(data),
        }),

    addAddress: (address: any) =>
        apiRequest("/users/addresses", {
            method: "POST",
            requiresAuth: true,
            body: JSON.stringify(address),
        }),

    updateAddress: (addressId: string, address: any) =>
        apiRequest(`/users/addresses/${addressId}`, {
            method: "PUT",
            requiresAuth: true,
            body: JSON.stringify(address),
        }),

    deleteAddress: (addressId: string) =>
        apiRequest(`/users/addresses/${addressId}`, {
            method: "DELETE",
            requiresAuth: true,
        }),
};

/**
 * Order API calls
 */
export const orderAPI = {
    createOrder: (orderData: any) =>
        apiRequest("/orders", {
            method: "POST",
            requiresAuth: true,
            body: JSON.stringify(orderData),
        }),

    getMyOrders: () =>
        apiRequest("/orders/my-orders", {
            requiresAuth: true,
        }),

    getOrderById: (orderId: string) =>
        apiRequest(`/orders/${orderId}`, {
            requiresAuth: true,
        }),

    cancelOrder: (orderId: string) =>
        apiRequest(`/orders/${orderId}/cancel`, {
            method: "PUT",
            requiresAuth: true,
        }),
};

/**
 * Product API calls
 */
export const productAPI = {
    getAllProducts: () => apiRequest("/products"),

    getProductById: (productId: string) => apiRequest(`/products/${productId}`),

    getProductsByCategory: (category: string) =>
        apiRequest(`/products?category=${category}`),

    searchProducts: (query: string) =>
        apiRequest(`/products/search?q=${query}`),
};
