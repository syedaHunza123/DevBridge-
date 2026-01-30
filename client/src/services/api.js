import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add interceptor for auth token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    getProfile: () => api.get('/auth/profile'),
};

export const apiMarketplaceService = {
    getAllApis: () => api.get('/apis'),
    getApiDetails: (id) => api.get(`/apis/${id}`),
    publishApi: (apiData) => api.post('/apis', apiData),
    reviewApi: (id, reviewData) => api.post(`/apis/${id}/reviews`, reviewData),
};

export const collaborationService = {
    getPosts: () => api.get('/collaborations'),
    createPost: (postData) => api.post('/collaborations', postData),
    apply: (id, applicationData) => api.post(`/collaborations/${id}/apply`, applicationData),
};

export default api;
