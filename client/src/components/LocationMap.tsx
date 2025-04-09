import { FC, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useQuery } from '@tanstack/react-query';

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
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  // Get current location
  const { data: locationData, isLoading } = useQuery({
    queryKey: ['/api/location'],
    enabled: !latitude || !longitude
  });

  useEffect(() => {
    // Only initialize the map once and when container is ready
    if (!mapContainerRef.current || mapRef.current) return;

    // Check if we have coordinates either from props or API
    const lat = latitude || (locationData ? locationData.latitude : 37.7749);
    const lng = longitude || (locationData ? locationData.longitude : -122.4194);

    // Create map
    const map = L.map(mapContainerRef.current).setView([lat, lng], zoom);
    
    // Add tile layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add current location marker
    const currentLocationIcon = L.divIcon({
      html: `<div class="w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-white shadow-md">
               <div class="w-2 h-2 bg-white rounded-full"></div>
             </div>`,
      className: 'custom-div-icon',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    L.marker([lat, lng], { icon: currentLocationIcon }).addTo(map)
      .bindPopup('Your current location')
      .openPopup();
    
    // Add other markers if provided
    markers.forEach(marker => {
      const serviceIcon = L.divIcon({
        html: `<div class="w-8 h-8 bg-white rounded-full flex items-center justify-center border-2 border-primary shadow-md">
                 <i class="fa-solid fa-car-side text-primary text-xs"></i>
               </div>`,
        className: 'custom-div-icon',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      L.marker([marker.lat, marker.lng], { icon: serviceIcon }).addTo(map)
        .bindPopup(marker.title);
    });

    // Save map instance to ref
    mapRef.current = map;

    // Cleanup on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [latitude, longitude, zoom, markers, locationData]);

  return (
    <div className="relative overflow-hidden rounded-xl shadow-inner">
      <div ref={mapContainerRef} className={`${height} w-full relative z-0`}></div>
      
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
