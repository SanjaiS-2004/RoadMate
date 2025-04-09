import { FC, useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import ServiceCard from '@/components/ServiceCard';
import CategoryCard from '@/components/CategoryCard';
import LocationMap from '@/components/LocationMap';
import { ServiceCategory, ServiceProvider } from '@shared/schema';
import { getCurrentLocation } from '@/lib/geolocation';
import { createMarkersFromProviders } from '@/lib/mapHelper';

const SearchPage: FC = () => {
  const [chatbotVisible, setChatbotVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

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
  const { data: categories } = useQuery<ServiceCategory[]>({
    queryKey: ['/api/categories']
  });

  // Fetch service providers
  const { data: providers, isLoading: providersLoading } = useQuery<ServiceProvider[]>({
    queryKey: ['/api/providers', selectedCategoryId, searchQuery, userLocation?.latitude, userLocation?.longitude],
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

  // Filter providers based on search query
  const filteredProviders = providers?.filter(provider => 
    !searchQuery || provider.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryClick = (id: number) => {
    setSelectedCategoryId(id === selectedCategoryId ? null : id);
  };

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'list' ? 'map' : 'list');
  };

  return (
    <>
      <Header onSearch={handleSearch} />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-4">
          {/* View Toggle */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-semibold">
              {searchQuery ? `Results for "${searchQuery}"` : 'All Services'}
            </h1>
            <button 
              className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-sm flex items-center"
              onClick={toggleViewMode}
            >
              <i className={`fa-solid fa-${viewMode === 'list' ? 'map' : 'list'} mr-1`}></i>
              {viewMode === 'list' ? 'Map View' : 'List View'}
            </button>
          </div>
          
          {/* Categories */}
          <div className="mb-4 overflow-x-auto hide-scrollbar">
            <div className="flex space-x-3 py-2">
              {categories?.map(category => (
                <div 
                  key={category.id} 
                  className={`flex-shrink-0 ${selectedCategoryId === category.id ? 'bg-primary text-white' : 'bg-white text-gray-800'} px-3 py-2 rounded-lg shadow-sm cursor-pointer`}
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <div className="flex items-center">
                    <i className={`fa-solid fa-${category.icon} mr-2`}></i>
                    <span>{category.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {viewMode === 'map' ? (
            <div className="mb-6">
              <LocationMap 
                height="h-[400px]"
                latitude={userLocation?.latitude}
                longitude={userLocation?.longitude}
                markers={filteredProviders ? createMarkersFromProviders(filteredProviders) : []}
              />
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              {providersLoading ? (
                Array(3).fill(0).map((_, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-sm animate-pulse">
                    <div className="flex">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg mr-3"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                        <div className="flex justify-between">
                          <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : filteredProviders && filteredProviders.length > 0 ? (
                filteredProviders.map(provider => (
                  <ServiceCard 
                    key={provider.id} 
                    service={provider} 
                  />
                ))
              ) : (
                <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                  <i className="fa-solid fa-search text-4xl text-gray-300 mb-3"></i>
                  <p className="text-gray-500">No service providers found. Try adjusting your search criteria.</p>
                </div>
              )}
            </div>
          )}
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

export default SearchPage;
