import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import BottomNav from '../components/Layout/BottomNav';
import Feed from '../components/Feed/Feed';
import ChatList from '../components/Chat/ChatList';
import UserMap from '../components/Map/UserMap';
import SearchUsers from '../components/Search/SearchUsers';
import CreatePost from '../components/Feed/CreatePost';
import Profile from '../components/Profile/Profile';
import './Home.css';

const Home = () => {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="home-container">
      <div className="content-area">
        <Routes>
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/chat" element={<ChatList />} />
          <Route path="/chat/:userId" element={<ChatList />} />
          <Route path="/map" element={<UserMap />} />
          <Route path="/search" element={<SearchUsers />} />
          <Route path="/profile/:userId?" element={<Profile />} />
        </Routes>
      </div>
      
      <BottomNav setShowCreatePost={setShowCreatePost} />
      
      {showCreatePost && (
        <div className="modal-overlay" onClick={() => setShowCreatePost(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCreatePost(false)}>×</button>
            <CreatePost onPostCreated={() => setShowCreatePost(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;