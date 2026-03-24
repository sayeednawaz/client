import React, { useState, useRef } from 'react';
import axios from 'axios';
import { FaImage, FaVideo, FaMusic, FaTimes } from 'react-icons/fa';
import './CreatePost.css';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [mediaPreview, setMediaPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef();

  const handleMediaSelect = (type) => {
    setMediaType(type);
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMedia(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !media) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('content', content);
    if (media) {
      formData.append('media', media);
      formData.append('mediaType', mediaType);
    }

    try {
      const response = await axios.post('http://localhost:5000/api/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onPostCreated(response.data.post);
      setContent('');
      setMedia(null);
      setMediaPreview('');
      setMediaType(null);
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeMedia = () => {
    setMedia(null);
    setMediaPreview('');
    setMediaType(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="create-post">
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="3"
        />
        
        {mediaPreview && (
          <div className="media-preview">
            {mediaType === 'image' && <img src={mediaPreview} alt="Preview" />}
            {mediaType === 'video' && <video src={mediaPreview} controls />}
            {mediaType === 'audio' && <audio src={mediaPreview} controls />}
            <button type="button" onClick={removeMedia} className="remove-media">
              <FaTimes />
            </button>
          </div>
        )}
        
        <div className="post-actions-bottom">
          <div className="media-buttons">
            <button type="button" onClick={() => handleMediaSelect('image')} className="media-btn">
              <FaImage /> Photo
            </button>
            <button type="button" onClick={() => handleMediaSelect('video')} className="media-btn">
              <FaVideo /> Video
            </button>
            <button type="button" onClick={() => handleMediaSelect('audio')} className="media-btn">
              <FaMusic /> Audio
            </button>
          </div>
          
          <button type="submit" className="post-btn" disabled={loading}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
        
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          accept={mediaType === 'image' ? 'image/*' : mediaType === 'video' ? 'video/*' : 'audio/*'}
          onChange={handleFileChange}
        />
      </form>
    </div>
  );
};

export default CreatePost;