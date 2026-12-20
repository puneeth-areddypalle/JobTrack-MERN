import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

export const getApplications = (params = {}) => api.get('/applications', { params });
export const createApplication = (payload) => api.post('/applications', payload);
export const updateApplication = (id, payload) => api.put(`/applications/${id}`, payload);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);

export function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
}
