import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LocationPicker.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LocationMarker = ({ setLocation, setAddress }) => {
  const [position, setPosition] = useState(null);
  
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setLocation(e.latlng);
      // Reverse geocoding
      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.latlng.lat}&lon=${e.latlng.lng}`)
        .then(res => res.json())
        .then(data => {
          const locationData = {
            full: data.display_name,
            district: data.address?.suburb || data.address?.city_district || data.address?.town || data.address?.village || 'Unknown',
            state: data.address?.state || data.address?.region || 'Unknown',
            country: data.address?.country || 'India',
            pincode: data.address?.postcode || ''
          };
          setAddress(locationData);
        })
        .catch(err => console.error('Reverse geocoding error:', err));
    },
  });

  return position === null ? null : <Marker position={position} />;
};

const LocationPicker = ({ onSelectLocation }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [address, setAddress] = useState(null);

  const handleConfirm = () => {
    if (selectedLocation && address) {
      onSelectLocation({
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
        address: address.full,
        district: address.district,
        state: address.state,
        country: address.country,
        pincode: address.pincode
      });
    }
  };

  return (
    <div className="location-picker">
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        style={{ height: '400px', width: '100%', borderRadius: '10px' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <LocationMarker setLocation={setSelectedLocation} setAddress={setAddress} />
      </MapContainer>
      
      {address && (
        <div className="location-details">
          <h4>Selected Location:</h4>
          <p><strong>📍 {address.district}, {address.state}</strong></p>
          <p>{address.full}</p>
          <button onClick={handleConfirm} className="btn">
            Confirm Location
          </button>
        </div>
      )}
    </div>
  );
};

export default LocationPicker;