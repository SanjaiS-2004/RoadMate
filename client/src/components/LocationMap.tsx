import { FC, useEffect, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { useQuery } from '@tanstack/react-query';
import 'leaflet/dist/leaflet.css'; //This line is not used in the edited code but is present in the original code


interface LocationMapProps {
  height?: string;
  latitude?: number;
  longitude?: number;
  zoom?: number;
  markers?: Array<{
    lat: number;
    lng: number;
    title: string;
  }>;
}

const LocationMap: FC<LocationMapProps> = ({ 
  height = 'h-40', 
  latitude, 
  longitude, 
  zoom = 13,
  markers = []
}) => {
  // Get current location
  const { data: locationData, isLoading } = useQuery({
    queryKey: ['/api/location'],
    enabled: !latitude || !longitude
  });

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const center = {
    lat: latitude || (locationData ? locationData.latitude : 37.7749),
    lng: longitude || (locationData ? locationData.longitude : -122.4194)
  };

  const onLoad = useCallback((map: google.maps.Map) => {
    const bounds = new window.google.maps.LatLngBounds(center);
    markers.forEach(marker => bounds.extend({ lat: marker.lat, lng: marker.lng }));
    map.fitBounds(bounds);
  }, [markers]);

  if (!isLoaded) return <div>Loading maps...</div>;

  return (
    <div className="relative overflow-hidden rounded-xl shadow-inner">
      <div className={`${height} w-full relative z-0`}>
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          options={{
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false
          }}
        >
          {/* Current location marker */}
          <Marker
            position={center}
            title="Your location"
          />

          {/* Service provider markers */}
          {markers.map((marker, index) => (
            <Marker
              key={index}
              position={{ lat: marker.lat, lng: marker.lng }}
              title={marker.title}
            />
          ))}
        </GoogleMap>
      </div>

      {isLoading && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <div className="bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-primary flex items-center">
            <i className="fa-solid fa-location-arrow mr-1"></i>
            <span>Tracking your location...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationMap;