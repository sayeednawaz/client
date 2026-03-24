import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import './UserMap.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createUserIcon = (photoUrl, isOnline) => {
  return L.divIcon({
    html: `
      <div class="user-marker">
        <img src="${photoUrl}" alt="user" class="user-marker-img" />
        <div class="online-status ${isOnline ? 'online' : 'offline'}"></div>
      </div>
    `,
    className: 'custom-div-icon',
    iconSize: [40, 40],
    popupAnchor: [0, -20]
  });
};

const UserMap = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users/map-locations');
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  const handleMessage = (userId, e) => {
    e.stopPropagation();
    navigate(`/chat/${userId}`);
  };

  if (loading) {
    return <div className="loading">Loading map...</div>;
  }

  return (
    <div className="user-map-container">
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        
        {users.map(user => (
          user.permanentLocation && (
            <Marker
              key={user._id}
              position={[user.permanentLocation.lat, user.permanentLocation.lng]}
              icon={createUserIcon(user.profilePhoto, user.isOnline)}
              eventHandlers={{
                click: () => setSelectedUser(user)
              }}
            >
              <Popup>
                <div className="map-popup">
                  <img src={user.profilePhoto} alt={user.name} className="popup-img" />
                  <h4>{user.name}</h4>
                  <p>📍 {user.permanentLocation.district}, {user.permanentLocation.state}</p>
                  <p>Age: {user.age}</p>
                  <button 
                    onClick={(e) => handleMessage(user._id, e)}
                    className="popup-message-btn"
                  >
                    💬 Message
                  </button>
                </div>
              </Popup>
            </Marker>
          )
        ))}
      </MapContainer>
      
      {selectedUser && (
        <div className="user-profile-sidebar">
          <button onClick={() => setSelectedUser(null)} className="close-sidebar">×</button>
          <img src={selectedUser.profilePhoto} alt={selectedUser.name} />
          <h3>{selectedUser.name}</h3>
          <p>@{selectedUser.username}</p>
          <p>📍 {selectedUser.permanentLocation.address}</p>
          <p>Age: {selectedUser.age} | Gender: {selectedUser.gender}</p>
          <button onClick={() => navigate(`/chat/${selectedUser._id}`)} className="message-btn">
            💬 Send Message
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMap;