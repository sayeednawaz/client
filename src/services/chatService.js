import api from './api';
import { API_ROUTES } from '../utils/constants';

class ChatService {
  // Get or create conversation
  async getOrCreateConversation(userId) {
    try {
      const response = await api.post(API_ROUTES.CHAT.CONVERSATION, { userId });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get user conversations
  async getConversations() {
    try {
      const response = await api.get(API_ROUTES.CHAT.CONVERSATIONS);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get messages for conversation
  async getMessages(conversationId, page = 1, limit = 50) {
    try {
      const response = await api.get(`${API_ROUTES.CHAT.MESSAGES}/${conversationId}`, {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Send message
  async sendMessage(conversationId, text, media = null) {
    try {
      const response = await api.post(API_ROUTES.CHAT.MESSAGES, {
        conversationId,
        text,
        mediaUrl: media?.url,
        mediaType: media?.type,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Delete message
  async deleteMessage(messageId) {
    try {
      const response = await api.delete(`${API_ROUTES.CHAT.MESSAGES}/${messageId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new ChatService();