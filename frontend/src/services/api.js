import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000';

const api = axios.create({
    baseURL: API_URL
});

export const authService = {
    login: async (username, password) => {
        const response = await api.post('/auth/Login', { username, password });
        return response.data;
    },
};

export const userService = {
    list: async () => {
        const response = await api.get('/auth/users');
        return response.data;
    },
    add: async (userData) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },
    remove: async (username) => {
        const response = await api.delete(`/auth/users/${username}`);
        return response.data;
    }
};

export const permitService = {
    viewAll: async (username, role, department) => {
        const response = await api.get('/permits/view', {
            params: { username, role, department },
        });
        return response.data;
    },
    remove: async (permitId) => {
        const response = await api.delete(`/permits/${permitId}`);
        return response.data;
    },
    approve: async (payload) => {
        const response = await api.post('/permits/approve', payload);
        return response.data;
    },
    create: async (payload) => {
        const response = await api.post('/permits/create', payload);
        return response.data;
    },
};

export default api;
