import { FC, useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import LocationMap from '@/components/LocationMap';
import EmergencyAssistance from '@/components/EmergencyAssistance';
import CategoryCard from '@/components/CategoryCard';
import ServiceCard from '@/components/ServiceCard';
import { useLocation } from 'wouter';
import { getCurrentLocation } from '@/lib/geolocation';
import { motion } from 'framer-motion';
import { ServiceCategory, ServiceProvider } from '@shared/schema';

const Home: FC = () => {
  const [, navigate] = useLocation();
  const [chatbotVisible, setChatbotVisible] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  // Get user's current location
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const location = await getCurrentLocation();
        setUserLocation(location);
      } catch (error) {
        console.error('Error getting location:', error);
      }
    };
    
    fetchLocation();
  }, []);

  // Fetch service categories
  const { data: categories, isLoading: categoriesLoading } = useQuery<ServiceCategory[]>({
    queryKey: ['/api/categories']
  });

  // Fetch nearby service providers
  const { data: providers, isLoading: providersLoading } = useQuery<ServiceProvider[]>({
    queryKey: ['/api/providers', selectedCategoryId, userLocation?.latitude, userLocation?.longitude],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (userLocation) {
        params.append('latitude', userLocation.latitude.toString());
        params.append('longitude', userLocation.longitude.toString());
      }
      if (selectedCategoryId) {
        params.append('categoryId', selectedCategoryId.toString());
      }
      
      const response = await fetch(`/api/providers?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch providers');
      return response.json();
    },
    enabled: !!userLocation
  });

  // Get mock recent bookings - in a real app, we would fetch these from the API
  const recentBookings = [
    { 
      id: 1, 
      service: 'Battery Jump Start', 
      date: 'May 12, 2023',
      price: 45.99,
      status: 'Completed',
      icon: 'car-battery',
      iconBg: 'bg-secondary/20',
      iconColor: 'text-secondary' 
    },
    { 
      id: 2, 
      service: 'Flat Tire Repair', 
      date: 'April 29, 2023',
      price: 35.00,
      status: 'Completed',
      icon: 'wrench',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary' 
    }
  ];

  const handleCategoryClick = (id: number) => {
    setSelectedCategoryId(id === selectedCategoryId ? null : id);
  };

  const handleViewAllServices = () => {
    navigate('/search');
  };

  const handleViewHistory = () => {
    navigate('/history');
  };

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-4">
          {/* User Location section with map */}
          <section id="userLocationSection" className="mb-6 animate-fade-in">
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <LocationMap 
                latitude={userLocation?.latitude}
                longitude={userLocation?.longitude}
              />
              <div className="p-4">
                <h2 className="font-sans font-semibold text-lg mb-2">Current Location</h2>
                <div className="flex items-center text-gray-500 mb-3">
                  <i className="fa-solid fa-map-marker-alt text-primary mr-2"></i>
                  <span>{userLocation ? '123 Main Street, San Francisco, CA' : 'Retrieving your location...'}</span>
                </div>
                <div className="flex justify-between">
                  <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium flex items-center">
                    <i className="fa-solid fa-edit mr-1"></i> Edit
                  </button>
                  <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium flex items-center">
                    <i className="fa-solid fa-compass mr-1"></i> Update Location
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Service Categories */}
          <section className="mb-6 animate-slide-up">
            <h2 className="font-sans font-semibold text-lg mb-3">What do you need help with?</h2>
            <div className="grid grid-cols-4 gap-3">
              {categoriesLoading ? (
                Array(4).fill(0).map((_, index) => (
                  <div key={index} className="bg-white rounded-xl p-3 shadow-sm">
                    <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse mx-auto mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse mx-auto w-12"></div>
                  </div>
                ))
              ) : (
                categories?.map((category) => (
                  <CategoryCard 
                    key={category.id}
                    category={category}
                    onClick={handleCategoryClick}
                  />
                ))
              )}
            </div>
          </section>

          {/* Nearby Services */}
          <section className="mb-6 animate-slide-up">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-sans font-semibold text-lg">
                {selectedCategoryId 
                  ? `${categories?.find(c => c.id === selectedCategoryId)?.name} Services`
                  : 'Nearby Services'}
              </h2>
              <a 
                href="#" 
                className="text-primary text-sm font-medium"
                onClick={(e) => { e.preventDefault(); handleViewAllServices(); }}
              >
                View All
              </a>
            </div>
            <div className="space-y-3">
              {providersLoading ? (
                Array(2).fill(0).map((_, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg animate-pulse mr-3"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded animate-pulse w-40 mb-3"></div>
                        <div className="flex justify-between">
                          <div className="h-3 bg-gray-200 rounded animate-pulse w-16"></div>
                          <div className="h-3 bg-gray-200 rounded animate-pulse w-16"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : providers && providers.length > 0 ? (
                providers.map((provider) => (
                  <ServiceCard 
                    key={provider.id}
                    service={provider}
                  />
                ))
              ) : (
                <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                  <i className="fa-solid fa-map-pin text-3xl text-gray-300 mb-2"></i>
                  <p className="text-gray-500">No service providers found in your area.</p>
                </div>
              )}
            </div>
          </section>

          {/* Recent Services */}
          <section className="mb-6 animate-slide-up">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-sans font-semibold text-lg">Recent Services</h2>
              <a 
                href="#" 
                className="text-primary text-sm font-medium"
                onClick={(e) => { e.preventDefault(); handleViewHistory(); }}
              >
                History
              </a>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              {recentBookings.map((booking, index) => (
                <div 
                  key={booking.id} 
                  className={`flex items-center ${index < recentBookings.length - 1 ? 'mb-3' : ''}`}
                >
                  <div className={`w-10 h-10 ${booking.iconBg} rounded-full flex items-center justify-center mr-3`}>
                    <i className={`fa-solid fa-${booking.icon} ${booking.iconColor}`}></i>
                  </div>
                  <div>
                    <h3 className="font-medium">{booking.service}</h3>
                    <p className="text-xs text-gray-500">{booking.date} • ${booking.price.toFixed(2)}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">{booking.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Emergency Assistance */}
          <EmergencyAssistance />
        </div>
      </main>

      <BottomNav onChatbotOpen={() => setChatbotVisible(true)} />
      
      <ChatbotInterface 
        visible={chatbotVisible} 
        onClose={() => setChatbotVisible(false)} 
      />
    </>
  );
};

export default Home;
