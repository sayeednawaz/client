import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchUsers.css';

const UserCard = ({ user }) => {
  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate(`/profile/${user._id}`);
  };

  const handleMessage = (e) => {
    e.stopPropagation();
    navigate(`/chat/${user._id}`);
  };

  return (
    <div className="user-card" onClick={handleViewProfile}>
      <img src={user.profilePhoto} alt={user.name} className="user-card-img" />
      <div className="user-card-info">
        <h3>{user.name}</h3>
        <p>@{user.username}</p>
        <p>📍 {user.permanentLocation?.district}, {user.permanentLocation?.state}</p>
        <p>Age: {user.age} | Gender: {user.gender}</p>
        <div className="user-card-actions">
          <button className="view-profile-btn" onClick={handleViewProfile}>
            View Profile
          </button>
          <button className="message-btn" onClick={handleMessage}>
            💬 Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;