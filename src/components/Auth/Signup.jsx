import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LocationPicker from '../Map/LocationPicker';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    age: '',
    gender: '',
    dob: '',
    username: ''
  });
  const [permanentLocation, setPermanentLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLocationSelect = (location) => {
    // Ensure all required fields are present
    const completeLocation = {
      lat: location.lat || 28.6139,
      lng: location.lng || 77.2090,
      address: location.address || 'New Delhi, India',
      district: location.district || 'New Delhi',
      state: location.state || 'Delhi',
      country: location.country || 'India',
      pincode: location.pincode || ''
    };
    setPermanentLocation(completeLocation);
    setStep(4);
  };

  const handleAutoLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          
          // Extract location details with fallbacks
          const locationData = {
            lat: latitude,
            lng: longitude,
            address: data.display_name || `${latitude}, ${longitude}`,
            district: data.address?.suburb || data.address?.city_district || data.address?.town || data.address?.village || 'New Delhi',
            state: data.address?.state || data.address?.region || 'Delhi',
            country: data.address?.country || 'India',
            pincode: data.address?.postcode || ''
          };
          
          setPermanentLocation(locationData);
          setStep(4);
        } catch (error) {
          console.error('Error getting address:', error);
          // Set default location with required fields
          setPermanentLocation({
            lat: latitude,
            lng: longitude,
            address: `${latitude}, ${longitude}`,
            district: 'New Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: ''
          });
          setStep(4);
        } finally {
          setLoading(false);
        }
      }, (error) => {
        console.error('Geolocation error:', error);
        setError('Please enable location access or select location manually');
        setLoading(false);
      });
    } else {
      setError('Geolocation is not supported by your browser');
    }
  };

  const setDefaultLocation = () => {
    const defaultLocation = {
      lat: 28.6139,
      lng: 77.2090,
      address: 'New Delhi, India',
      district: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001'
    };
    setPermanentLocation(defaultLocation);
    setStep(4);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.password || 
        !formData.age || !formData.gender || !formData.dob) {
      setError('Please fill all required fields');
      setLoading(false);
      return;
    }

    // Validate age
    const ageNum = parseInt(formData.age);
    if (ageNum < 13 || ageNum > 120) {
      setError('Age must be between 13 and 120');
      setLoading(false);
      return;
    }

    // Ensure location has all required fields
    if (!permanentLocation) {
      setError('Please select your location');
      setLoading(false);
      return;
    }

    // Ensure location has district
    if (!permanentLocation.district || permanentLocation.district === 'Unknown') {
      permanentLocation.district = 'New Delhi';
      permanentLocation.state = 'Delhi';
    }

    const requestData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      age: ageNum,
      gender: formData.gender,
      dob: formData.dob,
      username: formData.username || formData.name.toLowerCase().replace(/\s/g, '') + Math.floor(Math.random() * 1000),
      permanentLocation: {
        lat: permanentLocation.lat,
        lng: permanentLocation.lng,
        address: permanentLocation.address,
        district: permanentLocation.district,
        state: permanentLocation.state,
        country: permanentLocation.country,
        pincode: permanentLocation.pincode || ''
      }
    };

    console.log('📤 Sending registration data:', JSON.stringify(requestData, null, 2));

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', requestData);

      console.log('📥 Registration response:', response.data);

      if (response.data && response.data.token) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Set axios default header
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        
        alert('Registration successful!');
        // Force redirect to home
        window.location.href = '/';
      } else {
        setError(response.data?.message || 'Registration failed');
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      console.error('Error details:', error.response?.data);
      setError(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in">
        <h2>Create Account</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        {step === 1 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password * (min 6 characters)"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
              />
            </div>
            <button type="submit" className="btn">Next →</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
            <div className="input-group">
              <input
                type="number"
                name="age"
                placeholder="Age * (13-120)"
                value={formData.age}
                onChange={handleChange}
                required
                min="13"
                max="120"
              />
            </div>
            <div className="input-group">
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender *</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="input-group">
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="text"
                name="username"
                placeholder="Username (optional)"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="btn">Next →</button>
          </form>
        )}

        {step === 3 && (
          <div className="location-selection">
            <h3>Select Your Permanent Location</h3>
            <p>This will be shown on the map</p>
            <div className="location-buttons">
              <button onClick={handleAutoLocation} className="btn" disabled={loading}>
                {loading ? 'Getting location...' : '📍 Use My Current Location'}
              </button>
              <button onClick={() => setStep(4)} className="btn btn-outline">
                🌍 Select on Map
              </button>
            </div>
            <button 
              onClick={setDefaultLocation} 
              className="btn-secondary"
              style={{ marginTop: '10px', width: '100%' }}
            >
              Use Default Location (New Delhi)
            </button>
          </div>
        )}

        {step === 4 && (
          <div>
            <LocationPicker onSelectLocation={handleLocationSelect} />
            {permanentLocation && (
              <div className="selected-location">
                <p>✓ Location selected:</p>
                <p><strong>📍 {permanentLocation.district}, {permanentLocation.state}</strong></p>
                <p className="location-address">{permanentLocation.address}</p>
                <button onClick={handleSubmit} className="btn" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;