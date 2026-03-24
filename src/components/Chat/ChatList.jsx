import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ChatBox from './ChatBox';
import './ChatList.css';

const ChatList = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { userId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Define all hooks at the top level (before any conditional returns)
  const fetchConversations = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/chat/conversations');
      setConversations(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching conversations:', error);
      setLoading(false);
    }
  }, []);

  const getOrCreateConversation = useCallback(async (otherUserId) => {
    try {
      const response = await axios.post('http://localhost:5000/api/chat/conversation', {
        userId: otherUserId
      });
      setSelectedConversation(response.data);
      const otherUser = response.data.participants.find(p => p._id !== user?.id);
      setSelectedUser(otherUser);
    } catch (error) {
      console.error('Error getting conversation:', error);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  useEffect(() => {
    if (userId) {
      getOrCreateConversation(userId);
    }
  }, [userId, getOrCreateConversation]);

  // Now we can have conditional returns after all hooks are called
  if (!user) {
    return <div className="chat-loading">Please login to view chats</div>;
  }

  if (loading) {
    return <div className="chat-loading">Loading conversations...</div>;
  }

  if (selectedConversation && selectedUser) {
    return (
      <div className="chat-view">
        <button onClick={() => {
          setSelectedConversation(null);
          setSelectedUser(null);
          navigate('/chat');
        }} className="back-btn">← Back</button>
        <ChatBox conversationId={selectedConversation._id} otherUser={selectedUser} />
      </div>
    );
  }

  const selectConversation = (conversation) => {
    setSelectedConversation(conversation);
    const otherUser = conversation.participants.find(p => p._id !== user.id);
    setSelectedUser(otherUser);
    navigate(`/chat/${otherUser._id}`);
  };

  const backToList = () => {
    setSelectedConversation(null);
    setSelectedUser(null);
    navigate('/chat');
  };

  return (
    <div className="chat-list-container">
      <div className="chat-list-header">
        <h2>Messages</h2>
      </div>
      
      <div className="conversations-list">
        {conversations.length === 0 ? (
          <div className="no-conversations">
            <p>No conversations yet</p>
            <p>Start chatting with someone!</p>
          </div>
        ) : (
          conversations.map(conv => {
            const otherUser = conv.participants.find(p => p._id !== user.id);
            const lastMessage = conv.lastMessage;
            
            return (
              <div key={conv._id} className="conversation-item" onClick={() => selectConversation(conv)}>
                <img src={otherUser?.profilePhoto} alt={otherUser?.name} />
                <div className="conversation-info">
                  <h4>{otherUser?.name}</h4>
                  <p className="last-message">
                    {lastMessage?.text || 'No messages yet'}
                  </p>
                </div>
                {lastMessage?.createdAt && (
                  <span className="message-time">
                    {new Date(lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ChatList;