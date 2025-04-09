import { ServiceProvider } from '@shared/schema';

// Haversine formula to calculate distance between two points on Earth
export const calculateDistance = (
  lat1: number, 
  lon1: number, 
  lat2: number, 
  lon2: number
): number => {
  const R = 3958.8; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Sort service providers by distance from current location
export const sortProvidersByDistance = (
  providers: ServiceProvider[],
  currentLat: number,
  currentLng: number
): ServiceProvider[] => {
  return [...providers].sort((a, b) => {
    const distA = calculateDistance(currentLat, currentLng, a.latitude, a.longitude);
    const distB = calculateDistance(currentLat, currentLng, b.latitude, b.longitude);
    return distA - distB;
  });
};

// Estimate time of arrival based on distance and average speed (30mph)
export const estimateETA = (distanceInMiles: number): number => {
  const averageSpeedMph = 30; // Average speed in miles per hour
  return Math.ceil(distanceInMiles / averageSpeedMph * 60); // Return minutes
};

// Create map markers from service providers
export const createMarkersFromProviders = (
  providers: ServiceProvider[]
): Array<{lat: number, lng: number, title: string}> => {
  return providers.map(provider => ({
    lat: provider.latitude,
    lng: provider.longitude,
    title: provider.name
  }));
};
