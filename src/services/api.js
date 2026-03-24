import axios from 'axios';
import { toast } from 'react-toastify';

// API Configuration
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // For cookies if needed
});

// Request interceptor - Add token to every request
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // For multipart/form-data requests
    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
    }
    
    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`📤 ${config.method.toUpperCase()} ${config.url}`, config.data);
    }
    
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle responses and errors
api.interceptors.response.use(
  (response) => {
    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`📥 ${response.config.method.toUpperCase()} ${response.config.url}`, response.data);
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Handle network errors
    if (!error.response) {
      toast.error('Network error. Please check your internet connection.');
      console.error('Network Error:', error);
      return Promise.reject(error);
    }
    
    // Handle specific status codes
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        // Bad Request
        if (data.message) {
          toast.error(data.message);
        }
        break;
        
      case 401:
        // Unauthorized - Token expired or invalid
        if (!originalRequest._retry) {
          originalRequest._retry = true;
          
          // Clear local storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('tempUserId');
          
          // Redirect to login
          if (window.location.pathname !== '/login' && 
              window.location.pathname !== '/signup' && 
              window.location.pathname !== '/verify-otp') {
            toast.session('Session expired. Please login again.');
            window.location.href = '/login';
          }
        }
        break;
        
      case 403:
        // Forbidden
        toast.error(data.message || 'You do not have permission to perform this action.');
        break;
        
      case 404:
        // Not Found
        toast.error(data.message || 'Resource not found.');
        break;
        
      case 409:
        // Conflict
        toast.error(data.message || 'Conflict with existing data.');
        break;
        
      case 422:
        // Validation Error
        if (data.errors && Array.isArray(data.errors)) {
          data.errors.forEach(err => {
            toast.error(err.msg || err.message);
          });
        } else if (data.message) {
          toast.error(data.message);
        }
        break;
        
      case 429:
        // Too Many Requests
        toast.error('Too many requests. Please try again later.');
        break;
        
      case 500:
        // Internal Server Error
        toast.error('Server error. Please try again later.');
        console.error('Server Error:', data);
        break;
        
      case 503:
        // Service Unavailable
        toast.error('Service unavailable. Please try again later.');
        break;
        
      default:
        // Other errors
        toast.error(data.message || 'An unexpected error occurred.');
        break;
    }
    
    return Promise.reject(error);
  }
);

// Helper methods for common operations
const apiHelper = {
  // GET request
  get: async (url, params = {}) => {
    try {
      const response = await api.get(url, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // POST request
  post: async (url, data = {}) => {
    try {
      const response = await api.post(url, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // PUT request
  put: async (url, data = {}) => {
    try {
      const response = await api.put(url, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // PATCH request
  patch: async (url, data = {}) => {
    try {
      const response = await api.patch(url, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // DELETE request
  delete: async (url) => {
    try {
      const response = await api.delete(url);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Upload file
  upload: async (url, file, fieldName = 'file') => {
    try {
      const formData = new FormData();
      formData.append(fieldName, file);
      
      const response = await api.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload Progress: ${percentCompleted}%`);
        },
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Upload multiple files
  uploadMultiple: async (url, files, fieldName = 'files') => {
    try {
      const formData = new FormData();
      files.forEach((file, index) => {
        formData.append(`${fieldName}[${index}]`, file);
      });
      
      const response = await api.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload Progress: ${percentCompleted}%`);
        },
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Download file
  download: async (url, filename) => {
    try {
      const response = await api.get(url, {
        responseType: 'blob',
      });
      
      // Create blob link to download
      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
      
      return true;
    } catch (error) {
      throw error;
    }
  },
  
  // Cancel request
  cancelRequest: (cancelTokenSource) => {
    if (cancelTokenSource) {
      cancelTokenSource.cancel('Request cancelled by user');
    }
  },
  
  // Create cancel token
  createCancelToken: () => {
    return axios.CancelToken.source();
  },
};

// Export both the api instance and helper methods
export { api, apiHelper };
export default api;