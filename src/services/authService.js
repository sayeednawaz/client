import api, { apiHelper } from './api';
import { API_ENDPOINTS } from './apiConfig';

class AuthService {
  // Login user
  async login(emailOrPhone, password) {
    try {
      const data = await apiHelper.post(API_ENDPOINTS.AUTH.LOGIN, { emailOrPhone, password });
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      return data;
    } catch (error) {
      throw error;
    }
  }

  // Register user
  async register(userData) {
    try {
      const data = await apiHelper.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      if (data.userId) {
        localStorage.setItem('tempUserId', data.userId);
      }
      return data;
    } catch (error) {
      throw error;
    }
  }

  // Verify OTP
  async verifyOTP(userId, otp) {
    try {
      const data = await apiHelper.post(API_ENDPOINTS.AUTH.VERIFY_OTP, { userId, otp });
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.removeItem('tempUserId');
      }
      return data;
    } catch (error) {
      throw error;
    }
  }

  // Resend OTP
  async resendOTP(userId) {
    try {
      return await apiHelper.post(API_ENDPOINTS.AUTH.RESEND_OTP, { userId });
    } catch (error) {
      throw error;
    }
  }

  // Logout user
  async logout() {
    try {
      await apiHelper.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('tempUserId');
    }
  }

  // Forgot password
  async forgotPassword(email) {
    try {
      return await apiHelper.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
    } catch (error) {
      throw error;
    }
  }

  // Reset password
  async resetPassword(token, newPassword) {
    try {
      return await apiHelper.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, newPassword });
    } catch (error) {
      throw error;
    }
  }

  // Get current user from localStorage
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Check if user is logged in
  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  // Update token in headers
  updateToken(token) {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common['Authorization'];
    }
  }
}

export default new AuthService();