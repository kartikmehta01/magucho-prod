import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Create a custom pin icon
const customIcon = new L.Icon({
  // Use a clean red location pin icon
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/61/61988.png',
  iconSize: [32, 32],  // Adjusted for the new icon
  iconAnchor: [16, 32], // Centered horizontally, bottom aligned
  popupAnchor: [0, -32],
  shadowSize: [0, 0],  // No shadow for this clean icon
  shadowUrl: undefined
});

// Set default icon
if (typeof window !== 'undefined') {
  // This ensures the marker is visible with the custom icon
  L.Marker.prototype.options.icon = customIcon;
}

// Component to handle map clicks
const MapClickHandler = ({ onPositionChange }: { onPositionChange: (position: { lat: number, lng: number }) => void }) => {
  const map = useMapEvents({
    click(e) {
      onPositionChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
};

// Component to update map when position changes
const MapUpdater = ({ position }: { position: { lat: number, lng: number } }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(position, 15);
  }, [map, position]);
  
  return null;
};

// Main Leaflet map component
interface LeafletMapProps {
  position: { lat: number, lng: number };
  onPositionChange: (position: { lat: number, lng: number }) => void;
}

const LeafletMap: React.FC<LeafletMapProps> = ({ position, onPositionChange }) => {
  const [markerPosition, setMarkerPosition] = useState(position);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    setMarkerPosition(position);
  }, [position]);

  const handleMarkerDrag = () => {
    const marker = markerRef.current;
    if (marker) {
      const newPos = marker.getLatLng();
      setMarkerPosition(newPos);
      onPositionChange(newPos);
    }
  };

  const handleMapClick = (result: { lat: number, lng: number }) => {
    setMarkerPosition(result);
    onPositionChange(result);
  };

  return (
    <div>
      <div style={{ height: '400px', width: '100%', marginBottom: '10px' }}>
        <MapContainer
          center={position}
          zoom={15}
          style={{ height: '100%', width: '100%' }}
          attributionControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker
            position={markerPosition}
            draggable={true}
            eventHandlers={{
              dragend: handleMarkerDrag,
            }}
            ref={markerRef}
            icon={customIcon}
          />
          <MapClickHandler onPositionChange={handleMapClick} />
          <MapUpdater position={markerPosition} />
        </MapContainer>
      </div>
      <div className="alert alert-info mt-2 small">
        <strong>Tip:</strong> Click on the map to place the marker or drag the existing marker to adjust position.
      </div>
    </div>
  );
};

export default LeafletMap; 