import api from './api';
import { API_ROUTES } from '../utils/constants';

class LocationService {
  // Update current location
  async updateCurrentLocation(lat, lng) {
    try {
      const response = await api.post(API_ROUTES.LOCATION.UPDATE, { lat, lng });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get nearby users
  async getNearbyUsers(lat, lng, radius = 10) {
    try {
      const response = await api.get(API_ROUTES.LOCATION.NEARBY, {
        params: { lat, lng, radius },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Get location suggestions
  async getLocationSuggestions(query) {
    try {
      const response = await api.get(API_ROUTES.LOCATION.SUGGEST, {
        params: { query },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Reverse geocoding
  async reverseGeocode(lat, lng) {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await response.json();
      return {
        address: data.display_name,
        district: data.address?.suburb || data.address?.city_district || '',
        state: data.address?.state || '',
        country: data.address?.country || '',
      };
    } catch (error) {
      throw error;
    }
  }

  // Get current position
  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'));
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        }
      );
    });
  }
}

export default new LocationService();