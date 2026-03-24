import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OTPScreen.css';

const OTPScreen = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(300);
  const navigate = useNavigate();
  const userId = localStorage.getItem('tempUserId');

  useEffect(() => {
    if (!userId) {
      navigate('/login');
    }
  }, [userId, navigate]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/verify-otp', {
        userId,
        otp
      });

      console.log('OTP verification response:', response.data);

      if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.removeItem('tempUserId');
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        alert('Email verified successfully!');
        navigate('/');
      } else {
        setError(response.data?.message || 'Invalid OTP');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      setError(error.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/resend-otp', { userId });
      if (response.data.success) {
        setTimeLeft(300);
        alert('New OTP sent successfully!');
      }
    } catch (error) {
      console.error('Resend error:', error);
      alert('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-card fade-in">
        <h2>Verify Your Account</h2>
        <p>Please enter the 6-digit OTP sent to your email and phone</p>
        <p className="note">(For testing, you can use any 6-digit number like 123456)</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength="6"
              required
              className="otp-input"
            />
          </div>
          
          <div className="timer">
            Time remaining: {formatTime(timeLeft)}
          </div>
          
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
        
        <div className="resend">
          {timeLeft === 0 && (
            <button onClick={handleResend} className="btn-outline" disabled={loading}>
              Resend OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OTPScreen;