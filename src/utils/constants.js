// API Endpoints
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// API Routes
export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VERIFY_OTP: '/auth/verify-otp',
    RESEND_OTP: '/auth/resend-otp',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    PROFILE: '/users/profile',
    SEARCH: '/users/search',
    MAP_LOCATIONS: '/users/map-locations',
    FOLLOW: '/users/follow',
    UNFOLLOW: '/users/unfollow',
  },
  POSTS: {
    BASE: '/posts',
    LIKE: '/posts/:id/like',
    COMMENT: '/posts/:id/comments',
    USER_POSTS: '/posts/user/:userId',
  },
  CHAT: {
    CONVERSATIONS: '/chat/conversations',
    MESSAGES: '/chat/messages',
    CONVERSATION: '/chat/conversation',
  },
  LOCATION: {
    UPDATE: '/location/update',
    NEARBY: '/location/nearby',
    SUGGEST: '/location/suggest',
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  TEMP_USER_ID: 'tempUserId',
  THEME: 'theme',
  NOTIFICATIONS: 'notifications',
};

// Media Types
export const MEDIA_TYPES = {
  IMAGE: 'image',
  VIDEO: 'video',
  AUDIO: 'audio',
  TEXT: 'text',
  DOCUMENT: 'document',
};

// Post Visibility
export const POST_VISIBILITY = {
  PUBLIC: 'public',
  FRIENDS: 'friends',
  PRIVATE: 'private',
};

// Gender Options
export const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
];

// Notification Types
export const NOTIFICATION_TYPES = {
  LIKE: 'like',
  COMMENT: 'comment',
  FOLLOW: 'follow',
  MESSAGE: 'message',
  MENTION: 'mention',
  SHARE: 'share',
};

// Socket Events
export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  USER_ONLINE: 'user_online',
  USER_STATUS_CHANGE: 'user_status_change',
  NEW_MESSAGE: 'new_message',
  TYPING_START: 'typing_start',
  TYPING_STOP: 'typing_stop',
  MESSAGE_READ: 'message_read',
  JOIN_CONVERSATION: 'join_conversation',
  LEAVE_CONVERSATION: 'leave_conversation',
};

// Date Formats
export const DATE_FORMATS = {
  FULL: 'MMMM Do YYYY, h:mm:ss a',
  SHORT: 'MMM Do YY',
  TIME: 'h:mm a',
  DATE_ONLY: 'MMMM Do YYYY',
  RELATIVE: 'relative',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

// File Upload Limits
export const FILE_LIMITS = {
  MAX_SIZE_IMAGE: 5 * 1024 * 1024, // 5MB
  MAX_SIZE_VIDEO: 50 * 1024 * 1024, // 50MB
  MAX_SIZE_AUDIO: 20 * 1024 * 1024, // 20MB
  ACCEPTED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
  ACCEPTED_VIDEO_TYPES: ['video/mp4', 'video/mov', 'video/avi'],
  ACCEPTED_AUDIO_TYPES: ['audio/mpeg', 'audio/mp3', 'audio/wav'],
};

// Toast Messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_FAILED: 'Login failed. Please try again.',
  REGISTER_SUCCESS: 'Registration successful! Please verify OTP.',
  REGISTER_FAILED: 'Registration failed. Please try again.',
  OTP_VERIFIED: 'Email verified successfully!',
  OTP_FAILED: 'Invalid OTP. Please try again.',
  POST_CREATED: 'Post created successfully!',
  POST_DELETED: 'Post deleted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  MESSAGE_SENT: 'Message sent!',
  FOLLOW_SUCCESS: 'User followed!',
  UNFOLLOW_SUCCESS: 'User unfollowed!',
  ERROR: 'Something went wrong. Please try again.',
};

// Map Configuration
export const MAP_CONFIG = {
  DEFAULT_CENTER: [20.5937, 78.9629],
  DEFAULT_ZOOM: 5,
  TILE_LAYER: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  MAX_ZOOM: 18,
  MIN_ZOOM: 3,
};