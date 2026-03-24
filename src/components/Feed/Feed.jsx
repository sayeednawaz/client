import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import PostCard from './PostCard';
import CreatePost from './CreatePost';
import './Feed.css';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchPosts = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/posts?page=${page}&limit=10`);
      if (page === 1) {
        setPosts(response.data.posts);
      } else {
        setPosts(prev => [...prev, ...response.data.posts]);
      }
      setHasMore(response.data.posts.length === 10);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleLike = async (postId) => {
    try {
      const response = await axios.post(`http://localhost:5000/api/posts/${postId}/like`);
      setPosts(posts.map(post => 
        post._id === postId ? response.data.post : post
      ));
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (postId, comment) => {
    try {
      const response = await axios.post(`http://localhost:5000/api/posts/${postId}/comments`, {
        text: comment
      });
      setPosts(posts.map(post => 
        post._id === postId ? response.data.post : post
      ));
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleDelete = async (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${postId}`);
        setPosts(posts.filter(post => post._id !== postId));
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  if (loading && page === 1) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <div className="feed-container">
      <CreatePost onPostCreated={handlePostCreated} />
      
      <div className="posts-list">
        {posts.map(post => (
          <PostCard
            key={post._id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onDelete={handleDelete}
          />
        ))}
        
        {hasMore && !loading && (
          <button onClick={() => setPage(p => p + 1)} className="load-more-btn">
            Load More
          </button>
        )}
        
        {loading && page > 1 && (
          <div className="loading">Loading more posts...</div>
        )}
        
        {posts.length === 0 && !loading && (
          <div className="no-posts">
            <p>No posts yet. Create your first post!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;