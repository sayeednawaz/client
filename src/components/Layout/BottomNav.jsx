import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaComments, FaMapMarkerAlt, FaSearch, FaPlus } from 'react-icons/fa';
import './BottomNav.css';

const BottomNav = ({ setShowCreatePost }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: FaHome, label: 'Feed', path: '/feed' },
    { icon: FaComments, label: 'Chat', path: '/chat' },
    { icon: FaPlus, label: 'Post', path: null, isSpecial: true },
    { icon: FaMapMarkerAlt, label: 'Map', path: '/map' },
    { icon: FaSearch, label: 'Search', path: '/search' }
  ];

  const handleNavigation = (item) => {
    if (item.isSpecial) {
      setShowCreatePost(true);
    } else {
      navigate(item.path);
    }
  };

  return (
    <nav className="bottom-nav">
      {navItems.map((item, index) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <button
            key={index}
            className={`nav-item ${isActive ? 'active' : ''} ${item.isSpecial ? 'special' : ''}`}
            onClick={() => handleNavigation(item)}
          >
            <Icon className="nav-icon" />
            <span className="nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;