import api from './api';
import { API_ROUTES } from '../utils/constants';

class PostService {
  // Create a new post
  async createPost(formData) {
    try {
      const response = await api.post(API_ROUTES.POSTS.BASE, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get all posts (feed)
  async getPosts(page = 1, limit = 20) {
    try {
      const response = await api.get(API_ROUTES.POSTS.BASE, {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get single post
  async getPost(postId) {
    try {
      const response = await api.get(`${API_ROUTES.POSTS.BASE}/${postId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get user posts
  async getUserPosts(userId, page = 1, limit = 20) {
    try {
      const response = await api.get(API_ROUTES.POSTS.USER_POSTS.replace(':userId', userId), {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Like/Unlike post
  async toggleLike(postId) {
    try {
      const response = await api.post(API_ROUTES.POSTS.LIKE.replace(':id', postId));
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Add comment to post
  async addComment(postId, text) {
    try {
      const response = await api.post(API_ROUTES.POSTS.COMMENT.replace(':id', postId), { text });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Delete post
  async deletePost(postId) {
    try {
      const response = await api.delete(`${API_ROUTES.POSTS.BASE}/${postId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new PostService();