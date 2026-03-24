import React, { useState, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { FaCamera, FaTimes, FaSave, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendar, FaVenusMars } from 'react-icons/fa';
import './EditProfile.css';

const EditProfile = ({ onClose, onUpdate }) => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    bio: user?.bio || '',
    age: user?.age || '',
    gender: user?.gender || '',
    email: user?.email || '',
    phone: user?.phone || '',
    permanentLocation: user?.permanentLocation || null
  });
  const [profilePhoto, setProfilePhoto] = useState(user?.profilePhoto || null);
  const [newPhotoFile, setNewPhotoFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let photoUrl = profilePhoto;
      
      // Upload new photo if selected
      if (newPhotoFile) {
        const photoFormData = new FormData();
        photoFormData.append('profilePhoto', newPhotoFile);
        const photoResponse = await axios.post('http://localhost:5000/api/users/upload-photo', photoFormData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        photoUrl = photoResponse.data.photoUrl;
      }

      // Update profile
      const updateData = {
        name: formData.name,
        username: formData.username,
        bio: formData.bio,
        age: formData.age,
        gender: formData.gender,
        profilePhoto: photoUrl
      };

      const response = await axios.put('http://localhost:5000/api/users/profile', updateData);
      
      if (response.data.user) {
        updateUser(response.data.user);
        setSuccess('Profile updated successfully!');
        setTimeout(() => {
          if (onUpdate) onUpdate(response.data.user);
          onClose();
        }, 1500);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setError(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const removePhoto = () => {
    setProfilePhoto(null);
    setNewPhotoFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="edit-profile-modal">
      <div className="edit-profile-container">
        <div className="edit-profile-header">
          <h2>Edit Profile</h2>
          <button onClick={onClose} className="close-btn">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="edit-profile-form">
          {/* Profile Photo Section */}
          <div className="photo-section">
            <div className="profile-photo-wrapper">
              {profilePhoto ? (
                <img src={profilePhoto} alt="Profile" className="profile-photo-preview" />
              ) : (
                <div className="profile-photo-placeholder">
                  <FaUser />
                </div>
              )}
              <div className="photo-actions">
                <label className="photo-btn change-photo">
                  <FaCamera />
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoChange}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                  Change
                </label>
                {profilePhoto && profilePhoto !== user?.profilePhoto && (
                  <button type="button" onClick={removePhoto} className="photo-btn remove-photo">
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-group">
              <label>
                <FaUser className="input-icon" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>
                <FaUser className="input-icon" />
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
              />
              <small>Username must be unique and can only contain letters, numbers, and underscores</small>
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows="4"
                maxLength="500"
              />
              <small>{formData.bio.length}/500 characters</small>
            </div>
          </div>

          {/* Personal Details */}
          <div className="form-section">
            <h3>Personal Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FaCalendar className="input-icon" />
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Age"
                  min="13"
                  max="120"
                />
              </div>

              <div className="form-group">
                <label>
                  <FaVenusMars className="input-icon" />
                  Gender
                </label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>
                <FaEnvelope className="input-icon" />
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="disabled-input"
              />
              <small>Email cannot be changed</small>
            </div>

            <div className="form-group">
              <label>
                <FaPhone className="input-icon" />
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                disabled
                className="disabled-input"
              />
              <small>Phone number cannot be changed</small>
            </div>
          </div>

          {/* Location Information */}
          <div className="form-section">
            <h3>Location Information</h3>
            
            <div className="form-group">
              <label>
                <FaMapMarkerAlt className="input-icon" />
                Permanent Location
              </label>
              {formData.permanentLocation ? (
                <div className="location-info">
                  <p>{formData.permanentLocation.address}</p>
                  <p className="location-details">
                    {formData.permanentLocation.district}, {formData.permanentLocation.state}
                  </p>
                  <button 
                    type="button" 
                    className="change-location-btn"
                    onClick={() => {/* Open location picker */}}
                  >
                    Change Location
                  </button>
                </div>
              ) : (
                <button type="button" className="add-location-btn">
                  Add Location
                </button>
              )}
            </div>
          </div>

          {/* Error/Success Messages */}
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="save-btn" disabled={loading}>
              {loading ? <FaSave className="spinning" /> : <FaSave />}
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;