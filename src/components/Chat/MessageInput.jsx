import React, { useState, useRef } from 'react';
import { FaImage, FaVideo, FaMusic, FaSmile, FaPaperPlane } from 'react-icons/fa';
import EmojiPicker from 'emoji-picker-react';
import './MessageInput.css';

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [media, setMedia] = useState(null);
  const fileInputRef = useRef();

  const handleSend = () => {
    if (message.trim() || media) {
      onSendMessage(message, media);
      setMessage('');
      setMedia(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiClick = (emojiData) => {
    setMessage(prev => prev + (emojiData.emoji || emojiData));
    setShowEmojiPicker(false);
  };

  const handleMediaSelect = (type) => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedia({
          url: reader.result,
          type: file.type.split('/')[0],
          file: file
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeMedia = () => {
    setMedia(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="message-input-container">
      {media && (
        <div className="media-preview-small">
          {media.type === 'image' && <img src={media.url} alt="Preview" />}
          {media.type === 'video' && <video src={media.url} controls />}
          {media.type === 'audio' && <audio src={media.url} controls />}
          <button onClick={removeMedia} className="remove-media">×</button>
        </div>
      )}
      
      <div className="message-input-wrapper">
        <button className="emoji-btn" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
          <FaSmile />
        </button>
        
        <div className="media-buttons">
          <button onClick={() => handleMediaSelect('image')}><FaImage /></button>
          <button onClick={() => handleMediaSelect('video')}><FaVideo /></button>
          <button onClick={() => handleMediaSelect('audio')}><FaMusic /></button>
        </div>
        
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          rows="1"
        />
        
        <button onClick={handleSend} className="send-btn">
          <FaPaperPlane />
        </button>
      </div>
      
      {showEmojiPicker && (
        <div className="emoji-picker">
          <EmojiPicker 
            onEmojiClick={handleEmojiClick}
            searchDisabled={false}
            width="100%"
            height="400px"
          />
        </div>
      )}
      
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept="image/*,video/*,audio/*"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default MessageInput;