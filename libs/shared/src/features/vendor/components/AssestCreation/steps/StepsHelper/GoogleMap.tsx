import React, { useCallback, useState } from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

// Interface for Google Maps component props
interface GoogleMapProps {
  position: { lat: number; lng: number };
  onPositionChange: (position: { lat: number; lng: number }) => void;
  apiKey: string;
}

// Default center for India if no position is provided
const DEFAULT_CENTER = {
  lat: 20.5937,
  lng: 78.9629
};

// Map container style
const mapContainerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '4px',
  border: '1px solid #ddd'
};

// Libraries to load
const libraries: ("places" | "geometry" | "drawing" | "visualization")[] = ["places", "geometry"];

const GoogleMapComponent: React.FC<GoogleMapProps> = ({ position, onPositionChange, apiKey }) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [searchBox, setSearchBox] = useState<google.maps.places.SearchBox | null>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  // Load the Google Maps JavaScript API
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries,
  });

  // Store the current marker position
  const [markerPosition, setMarkerPosition] = useState(position);

  // Initialize map and reference
  const onMapLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
    
    // Initialize SearchBox if the input element exists
    if (searchInputRef.current) {
      const searchBoxInstance = new google.maps.places.SearchBox(searchInputRef.current);
      setSearchBox(searchBoxInstance);
      
      // Bias results toward current map viewport
      map.addListener('bounds_changed', () => {
        if (searchBoxInstance) {
          searchBoxInstance.setBounds(map.getBounds() as google.maps.LatLngBounds);
        }
      });
      
      // Listen for SearchBox events
      searchBoxInstance.addListener('places_changed', () => {
        const places = searchBoxInstance.getPlaces();
        if (!places || places.length === 0) return;
        
        const place = places[0];
        if (!place.geometry || !place.geometry.location) return;
        
        // Get new position
        const newPosition = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng()
        };
        
        // Update map and marker
        map.setCenter(newPosition);
        map.setZoom(17);
        
        // Update state
        setMarkerPosition(newPosition);
        onPositionChange(newPosition);
      });
    }
  }, [onPositionChange]);

  // Handle marker drag end
  const onMarkerDragEnd = useCallback((e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const newPosition = {
        lat: e.latLng.lat(),
        lng: e.latLng.lng()
      };
      setMarkerPosition(newPosition);
      onPositionChange(newPosition);

      // Add reverse geocoding to update address
      if (map) {
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ location: e.latLng }, (results, status) => {
          if (status === 'OK' && results && results.length > 0) {
            const address = results[0].formatted_address;
            if (searchInputRef.current) {
              searchInputRef.current.value = address;
            }
          }
        });
      }
    }
  }, [onPositionChange, map]);

  // Handle map click
  const onMapClick = useCallback((e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const newPosition = {
        lat: e.latLng.lat(),
        lng: e.latLng.lng()
      };
      setMarkerPosition(newPosition);
      onPositionChange(newPosition);

      // Add reverse geocoding to update address
      if (map) {
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ location: e.latLng }, (results, status) => {
          if (status === 'OK' && results && results.length > 0) {
            const address = results[0].formatted_address;
            if (searchInputRef.current) {
              searchInputRef.current.value = address;
            }
          }
        });
      }
    }
  }, [onPositionChange, map]);

  // Render loading state
  if (loadError) {
    return (
      <div className="text-center p-4">
        <p className="mt-2 text-danger">Error loading Google Maps</p>
        <p className="text-muted small">Please check your API key or internet connection</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="text-center p-4">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading map...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-2">
        <input
          ref={searchInputRef}
          type="text" 
          className="form-control"
          placeholder="Search for a location"
          style={{ boxShadow: 'none' }}
          autoComplete="off"
        />
        <div className="mt-1 mb-1 text-muted small">
          <i>Type address or drag the marker to set exact location</i>
        </div>
      </div>
      
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={position}
        zoom={12}
        onClick={onMapClick}
        onLoad={onMapLoad}
        options={{
          mapTypeControl: true,
          streetViewControl: true,
          fullscreenControl: true,
          gestureHandling: 'cooperative',
          mapTypeControlOptions: {
            style: google.maps.MapTypeControlStyle.HORIZONTAL_BAR,
            position: google.maps.ControlPosition.TOP_LEFT,
          },
        }}
      >
        <Marker
          position={markerPosition}
          draggable={true}
          onDragEnd={onMarkerDragEnd}
          animation={google.maps.Animation.DROP}
        />
      </GoogleMap>
    </div>
  );
};

export default GoogleMapComponent; 