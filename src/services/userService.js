import api from './api';
import { API_ROUTES } from '../utils/constants';

class UserService {
  // Get user profile
  async getUserProfile(userId) {
    try {
      const response = await api.get(`${API_ROUTES.USERS.PROFILE}/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Update user profile
  async updateProfile(userData) {
    try {
      const response = await api.put(API_ROUTES.USERS.PROFILE, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Upload profile photo
  async uploadProfilePhoto(file) {
    const formData = new FormData();
    formData.append('profilePhoto', file);
    try {
      const response = await api.post('/users/upload-photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Search users
  async searchUsers(query, district, page = 1, limit = 20) {
    try {
      const response = await api.get(API_ROUTES.USERS.SEARCH, {
        params: { query, district, page, limit },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get users for map
  async getMapLocations() {
    try {
      const response = await api.get(API_ROUTES.USERS.MAP_LOCATIONS);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Follow user
  async followUser(userId) {
    try {
      const response = await api.post(`${API_ROUTES.USERS.FOLLOW}/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Unfollow user
  async unfollowUser(userId) {
    try {
      const response = await api.post(`${API_ROUTES.USERS.UNFOLLOW}/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new UserService();