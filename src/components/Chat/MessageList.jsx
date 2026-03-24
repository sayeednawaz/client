import React, { useRef, useEffect } from 'react';
import './MessageList.css';

const MessageList = ({ messages, currentUserId, hasMore, loadMore }) => {
  const listRef = useRef();
  const prevScrollHeight = useRef(0);

  useEffect(() => {
    const list = listRef.current;
    if (list && hasMore) {
      const scrollHeight = list.scrollHeight;
      list.scrollTop = scrollHeight - prevScrollHeight.current;
      prevScrollHeight.current = scrollHeight;
    }
  }, [messages, hasMore]);

  const handleScroll = () => {
    const list = listRef.current;
    if (list.scrollTop === 0 && hasMore) {
      prevScrollHeight.current = list.scrollHeight;
      loadMore();
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    const today = new Date();
    const messageDate = new Date(date);
    if (messageDate.toDateString() === today.toDateString()) {
      return 'Today';
    }
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (messageDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return messageDate.toLocaleDateString();
  };

  return (
    <div className="message-list" ref={listRef} onScroll={handleScroll}>
      {hasMore && <div className="loading-more">Loading older messages...</div>}
      
      {messages.map((message, index) => {
        const isOwn = message.senderId?._id === currentUserId;
        const showDate = index === 0 || 
          new Date(message.createdAt).toDateString() !== new Date(messages[index - 1]?.createdAt).toDateString();
        
        return (
          <React.Fragment key={message._id}>
            {showDate && (
              <div className="date-divider">
                <span>{formatDate(message.createdAt)}</span>
              </div>
            )}
            
            <div className={`message-wrapper ${isOwn ? 'own' : 'other'}`}>
              {!isOwn && (
                <img src={message.senderId?.profilePhoto} alt={message.senderId?.name} className="message-avatar" />
              )}
              <div className="message-bubble">
                {!isOwn && <strong>{message.senderId?.name}</strong>}
                {message.text && <p>{message.text}</p>}
                {message.mediaUrl && (
                  <div className="message-media">
                    {message.mediaType === 'image' && <img src={message.mediaUrl} alt="Message" />}
                    {message.mediaType === 'video' && <video src={message.mediaUrl} controls />}
                    {message.mediaType === 'audio' && <audio src={message.mediaUrl} controls />}
                  </div>
                )}
                <span className="message-time">{formatTime(message.createdAt)}</span>
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default MessageList;