import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://portfolio-server-6k30.onrender.com/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default api;

// API endpoints
export const projectsAPI = {
    getAll: (config = {}) => api.get('/projects', config),
    getById: (id, config = {}) => api.get(`/projects/${id}`, config),
    create: (data, config = {}) => api.post('/projects', data, config),
};

export const educationAPI = {
    getAll: (config = {}) => api.get('/education', config),
};

export const contentAPI = {
    getAll: (config = {}) => api.get('/content', config),
};

export const contactAPI = {
    submit: (data, config = {}) => api.post('/contact', data, config),
    getAll: (config = {}) => api.get('/contact', config),
};
