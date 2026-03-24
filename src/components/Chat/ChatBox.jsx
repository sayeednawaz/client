import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import './ChatBox.css';

const ChatBox = ({ conversationId, otherUser }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const { socket, isUserOnline } = useSocket();

  const fetchMessages = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/chat/messages/${conversationId}?page=${page}&limit=50`);
      if (page === 1) {
        setMessages(response.data.messages);
      } else {
        setMessages(prev => [...response.data.messages, ...prev]);
      }
      setHasMore(response.data.hasMore);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setLoading(false);
    }
  }, [conversationId, page]);

  const handleNewMessage = useCallback((message) => {
    if (message.conversationId === conversationId) {
      setMessages(prev => [...prev, message]);
    }
  }, [conversationId]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  useEffect(() => {
    if (conversationId && socket) {
      socket.emit('join_conversation', conversationId);
      socket.on('new_message', handleNewMessage);
      
      return () => {
        socket.emit('leave_conversation', conversationId);
        socket.off('new_message');
      };
    }
  }, [conversationId, socket, handleNewMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text, media) => {
    try {
      const response = await axios.post('http://localhost:5000/api/chat/messages', {
        conversationId,
        text,
        mediaUrl: media?.url,
        mediaType: media?.type
      });
      setMessages(prev => [...prev, response.data]);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadMore = () => {
    setPage(prev => prev + 1);
  };

  if (loading && page === 1) {
    return <div className="chat-loading">Loading messages...</div>;
  }

  return (
    <div className="chat-box">
      <div className="chat-header">
        <img src={otherUser?.profilePhoto} alt={otherUser?.name} />
        <div className="chat-user-info">
          <h3>{otherUser?.name}</h3>
          <span className={`online-status ${isUserOnline(otherUser?._id) ? 'online' : 'offline'}`}>
            {isUserOnline(otherUser?._id) ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>
      
      <MessageList
        messages={messages}
        currentUserId={user?.id}
        hasMore={hasMore}
        loadMore={loadMore}
      />
      
      <div ref={messagesEndRef} />
      
      <MessageInput onSendMessage={sendMessage} />
    </div>
  );
};

export default ChatBox;