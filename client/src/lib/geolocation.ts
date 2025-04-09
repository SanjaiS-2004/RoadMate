export const getCurrentLocation = (): Promise<{ latitude: number; longitude: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        reject(error);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  });
};

export const getAddressFromCoordinates = async (
  latitude: number,
  longitude: number
): Promise<string> => {
  try {
    // In a real app, this would use a geocoding service like Google Maps API
    // For this demo, we'll return a mock address
    return `${Math.floor(Math.random() * 999) + 1} Main Street, San Francisco, CA`;
  } catch (error) {
    console.error('Error getting address:', error);
    return 'Unknown location';
  }
};
