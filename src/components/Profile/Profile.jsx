import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import EditProfile from './EditProfile';
import './Profile.css';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const navigate = useNavigate();

  const isOwnProfile = !userId || userId === currentUser?.id;

  const fetchProfile = useCallback(async () => {
    try {
      const id = userId || currentUser?.id;
      const response = await axios.get(`http://localhost:5000/api/users/${id}`);
      setProfile(response.data);
      setIsFollowing(currentUser?.following?.includes(id));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setLoading(false);
    }
  }, [userId, currentUser?.id, currentUser?.following]);

  const fetchUserPosts = useCallback(async () => {
    try {
      const id = userId || currentUser?.id;
      const response = await axios.get(`http://localhost:5000/api/posts/user/${id}`);
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  }, [userId, currentUser?.id]);

  useEffect(() => {
    fetchProfile();
    fetchUserPosts();
  }, [fetchProfile, fetchUserPosts]);

  // Add loading check after hooks
  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="loading">Profile not found</div>;
  }

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await axios.post(`http://localhost:5000/api/users/unfollow/${profile._id}`);
        setIsFollowing(false);
      } else {
        await axios.post(`http://localhost:5000/api/users/follow/${profile._id}`);
        setIsFollowing(true);
      }
    } catch (error) {
      console.error('Error following/unfollowing:', error);
    }
  };

  const handleMessage = () => {
    navigate(`/chat/${profile._id}`);
  };

  const handleProfileUpdate = (updatedUser) => {
    setProfile(updatedUser);
    updateUser(updatedUser);
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-cover">
          <div className="profile-avatar">
            <img src={profile?.profilePhoto} alt={profile?.name} />
          </div>
        </div>
        
        <div className="profile-info">
          <h1>{profile?.name}</h1>
          <p className="username">@{profile?.username}</p>
          {profile?.bio && <p className="bio">{profile.bio}</p>}
          <div className="stats">
            <div className="stat">
              <span className="stat-number">{posts.length}</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat">
              <span className="stat-number">{profile?.followers?.length || 0}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat">
              <span className="stat-number">{profile?.following?.length || 0}</span>
              <span className="stat-label">Following</span>
            </div>
          </div>
          <div className="profile-actions">
            {isOwnProfile ? (
              <button onClick={() => setShowEditProfile(true)} className="edit-profile-btn">
                Edit Profile
              </button>
            ) : (
              <>
                <button onClick={handleFollow} className={`follow-btn ${isFollowing ? 'following' : ''}`}>
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button onClick={handleMessage} className="message-profile-btn">Message</button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="profile-posts">
        <h3>Posts</h3>
        <div className="posts-grid">
          {posts.map(post => (
            <div key={post._id} className="profile-post-card">
              {post.mediaUrl && post.mediaType === 'image' && (
                <img src={post.mediaUrl} alt="Post" />
              )}
              {post.mediaUrl && post.mediaType === 'video' && (
                <video src={post.mediaUrl} />
              )}
              {post.content && <p>{post.content.substring(0, 100)}...</p>}
            </div>
          ))}
          {posts.length === 0 && (
            <div className="no-posts">No posts yet</div>
          )}
        </div>
      </div>

      {showEditProfile && (
        <EditProfile 
          onClose={() => setShowEditProfile(false)} 
          onUpdate={handleProfileUpdate}
        />
      )}
    </div>
  );
};

export default Profile;