import apiClient from './apiClient';

export const authService = {
  register: (name, email, username, password) =>
    apiClient.post('/auth/register', { name, email, username, password }),

  login: (identifier, password) =>
    apiClient.post('/auth/login', { identifier, password }),

  refreshToken: (refreshToken) =>
    apiClient.post('/auth/refresh', { refreshToken }),

  me: () => apiClient.get('/auth/me'),
};

export const userService = {
  list: (page = 1, limit = 10, search = '', role = '', status = '') =>
    apiClient.get('/users', { params: { page, limit, search, role, status } }),

  get: (id) => apiClient.get(`/users/${id}`),

  create: (userData) => apiClient.post('/users', userData),

  update: (id, userData) => apiClient.patch(`/users/${id}`, userData),

  delete: (id) => apiClient.delete(`/users/${id}`),

  getProfile: () => apiClient.get('/users/me'),

  updateProfile: (userData) => apiClient.patch('/users/me', userData),
};
