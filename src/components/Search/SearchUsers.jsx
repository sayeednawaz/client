import React, { useState } from 'react';
import axios from 'axios';
import UserCard from './UserCard';
import './SearchUsers.css';

const SearchUsers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [districtQuery, setDistrictQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const handleSearch = async (newPage = 1) => {
    if (!searchQuery && !districtQuery) return;
    
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.query = searchQuery;
      if (districtQuery) params.district = districtQuery;
      params.page = newPage;
      params.limit = 20;
      
      const response = await axios.get('http://localhost:5000/api/users/search', { params });
      
      if (newPage === 1) {
        setUsers(response.data.users);
      } else {
        setUsers(prev => [...prev, ...response.data.users]);
      }
      setHasMore(response.data.users.length === 20);
      setPage(newPage);
    } catch (error) {
      console.error('Error searching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch(1);
    }
  };

  const loadMore = () => {
    handleSearch(page + 1);
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <h2>Search Users</h2>
      </div>
      
      <div className="search-filters">
        <input
          type="text"
          placeholder="Search by name or username..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <input
          type="text"
          placeholder="Search by district..."
          value={districtQuery}
          onChange={(e) => setDistrictQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <button onClick={() => handleSearch(1)} className="search-btn">
          🔍 Search
        </button>
      </div>

      {loading && page === 1 && <div className="loading">Searching...</div>}

      <div className="users-grid">
        {users.map(user => (
          <UserCard key={user._id} user={user} />
        ))}
      </div>

      {hasMore && users.length > 0 && !loading && (
        <button onClick={loadMore} className="load-more-btn">
          Load More
        </button>
      )}

      {loading && page > 1 && <div className="loading">Loading more...</div>}

      {users.length === 0 && !loading && (
        <div className="no-results">
          <p>No users found</p>
        </div>
      )}
    </div>
  );
};

export default SearchUsers;