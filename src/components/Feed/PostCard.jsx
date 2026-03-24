import React, { useState } from 'react';
import { FaHeart, FaComment, FaShare, FaTrash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import ReactPlayer from 'react-player';
import './PostCard.css';

const PostCard = ({ post, onLike, onComment, onDelete }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showFullContent, setShowFullContent] = useState(false);

  const isLiked = post.likes?.some(like => like._id === user?.id);
  const isOwner = post.userId?._id === user?.id;

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment(post._id, commentText);
      setCommentText('');
    }
  };

  const formatDate = (date) => {
    const now = new Date();
    const postDate = new Date(date);
    const diff = now - postDate;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return postDate.toLocaleDateString();
  };

  const truncateContent = (content, maxLength = 200) => {
    if (!content) return '';
    if (content.length <= maxLength) return content;
    return showFullContent ? content : content.substring(0, maxLength) + '...';
  };

  return (
    <div className="post-card fade-in">
      <div className="post-header">
        <img src={post.userId?.profilePhoto} alt={post.userId?.name} className="post-avatar" />
        <div className="post-info">
          <h4>{post.userId?.name}</h4>
          <p className="post-time">{formatDate(post.createdAt)}</p>
        </div>
        {isOwner && (
          <button onClick={() => onDelete(post._id)} className="delete-btn">
            <FaTrash />
          </button>
        )}
      </div>

      {post.content && (
        <div className="post-content">
          <p>
            {truncateContent(post.content)}
            {post.content.length > 200 && (
              <button onClick={() => setShowFullContent(!showFullContent)} className="read-more">
                {showFullContent ? ' Show less' : ' Read more'}
              </button>
            )}
          </p>
        </div>
      )}

      {post.mediaUrl && (
        <div className="post-media">
          {post.mediaType === 'image' && (
            <img src={post.mediaUrl} alt="Post content" />
          )}
          {post.mediaType === 'video' && (
            <ReactPlayer url={post.mediaUrl} controls width="100%" height="auto" />
          )}
          {post.mediaType === 'audio' && (
            <audio controls src={post.mediaUrl} style={{ width: '100%' }} />
          )}
        </div>
      )}

      <div className="post-stats">
        <span>{post.likes?.length || 0} likes</span>
        <span>{post.comments?.length || 0} comments</span>
      </div>

      <div className="post-actions">
        <button onClick={() => onLike(post._id)} className={`action-btn ${isLiked ? 'liked' : ''}`}>
          <FaHeart /> Like
        </button>
        <button onClick={() => setShowComments(!showComments)} className="action-btn">
          <FaComment /> Comment
        </button>
        <button className="action-btn">
          <FaShare /> Share
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit">Post</button>
          </form>
          
          <div className="comments-list">
            {post.comments?.map(comment => (
              <div key={comment._id} className="comment">
                <img src={comment.userId?.profilePhoto} alt={comment.userId?.name} />
                <div className="comment-content">
                  <strong>{comment.userId?.name}</strong>
                  <p>{comment.text}</p>
                  <small>{formatDate(comment.createdAt)}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;