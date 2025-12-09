// src/services/api.ts
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://your-api-url.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const n8nWebhook = {
  submitRequest: (data: FormData) =>
    api.post('/webhook/submit-request', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
  
  acceptJob: (data: { requestId: string; mechanicId: string }) =>
    api.post('/webhook/accept-job', data),
  
  declineJob: (data: { requestId: string; mechanicId: string }) =>
    api.post('/webhook/decline-job', data),
  
  completeJob: (data: any) =>
    api.post('/webhook/complete-job', data),
  
  submitReview: (data: any) =>
    api.post('/webhook/submit-review', data),
};

export const supabaseApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (userData: any) =>
    api.post('/auth/register', userData),
  
  getProfile: () => api.get('/profile'),
  
  updateProfile: (data: any) => api.put('/profile', data),
};

export const serviceApi = {
  getRequests: (params?: any) =>
    api.get('/requests', { params }),
  
  getRequestById: (id: string) =>
    api.get(`/requests/${id}`),
  
  updateRequest: (id: string, data: any) =>
    api.put(`/requests/${id}`, data),
  
  getMechanics: () => api.get('/mechanics'),
  
  getUsers: () => api.get('/users'),
  
  getDashboardMetrics: () => api.get('/dashboard/metrics'),
  
  getRequestStats: () => api.get('/dashboard/requests/stats'),
};

export default api;