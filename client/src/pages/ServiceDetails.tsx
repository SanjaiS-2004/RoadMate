import { FC, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, useParams } from 'wouter';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import LocationMap from '@/components/LocationMap';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ServiceCategory, ServiceProvider } from '@shared/schema';

type ServiceDetailsParams = {
  id: string;
};

const ServiceDetails: FC = () => {
  const { id } = useParams<ServiceDetailsParams>();
  const [, navigate] = useLocation();
  const [chatbotVisible, setChatbotVisible] = useState(false);

  // Fetch service provider details
  const { data: providerData, isLoading } = useQuery<ServiceProvider & { categories: ServiceCategory[] }>({
    queryKey: [`/api/providers/${id}`]
  });

  const handleBookNow = () => {
    navigate(`/book/${id}`);
  };

  const handleCallProvider = () => {
    // In a real app, this would initiate a phone call
    window.alert(`Calling ${providerData?.name} at ${providerData?.phoneNumber}`);
  };

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="max-w-lg mx-auto px-4 py-4">
            <div className="animate-pulse space-y-4">
              <div className="h-40 bg-gray-200 rounded-xl"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-24 bg-gray-200 rounded-xl"></div>
              <div className="h-24 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </main>
        <BottomNav onChatbotOpen={() => setChatbotVisible(true)} />
      </>
    );
  }

  if (!providerData) {
    return (
      <>
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="max-w-lg mx-auto px-4 py-4 text-center">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <i className="fa-solid fa-triangle-exclamation text-4xl text-accent mb-3"></i>
              <h2 className="text-xl font-semibold mb-2">Service Not Found</h2>
              <p className="text-gray-500 mb-4">The service provider you're looking for doesn't exist or may have been removed.</p>
              <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
                Back to Home
              </Button>
            </div>
          </div>
        </main>
        <BottomNav onChatbotOpen={() => setChatbotVisible(true)} />
      </>
    );
  }

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-4">
          {/* Provider Image and Map */}
          <section className="mb-6">
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <div className="h-40 relative">
                {providerData.imageUrl ? (
                  <img 
                    src={providerData.imageUrl} 
                    alt={providerData.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                    <i className="fa-solid fa-car-side text-primary text-4xl"></i>
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-white px-2 py-1 rounded-lg shadow-md text-sm flex items-center">
                  <i className="fa-solid fa-star text-secondary mr-1"></i>
                  <span>{providerData.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Provider Details */}
          <motion.section 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h1 className="text-xl font-semibold mb-1">{providerData.name}</h1>
              
              <div className="flex items-center text-gray-500 mb-3">
                <i className="fa-solid fa-map-marker-alt text-primary mr-2"></i>
                <span>{providerData.address || 'Address not available'}</span>
              </div>
              
              <div className="mb-3">
                <h3 className="text-sm font-medium mb-2">Services Offered:</h3>
                <div className="flex flex-wrap gap-2">
                  {providerData.categories?.map(category => (
                    <span 
                      key={category.id}
                      className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full"
                    >
                      {category.name}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center text-sm mb-4">
                <div className="flex items-center">
                  <i className="fa-solid fa-route text-gray-400 mr-1"></i>
                  <span>{providerData.distance.toFixed(1)} miles away</span>
                </div>
                <div className="flex items-center">
                  <i className="fa-solid fa-clock text-gray-400 mr-1"></i>
                  <span>ETA: {providerData.eta} mins</span>
                </div>
              </div>
              
              <div className="flex justify-between gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 flex items-center justify-center"
                  onClick={handleCallProvider}
                >
                  <i className="fa-solid fa-phone mr-2"></i> Call
                </Button>
                <Button 
                  className="flex-1 bg-primary hover:bg-primary/90 flex items-center justify-center"
                  onClick={handleBookNow}
                >
                  <i className="fa-solid fa-calendar-check mr-2"></i> Book Now
                </Button>
              </div>
            </div>
          </motion.section>

          {/* Location Map */}
          <motion.section 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h2 className="font-sans font-semibold text-lg mb-3">Provider Location</h2>
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <LocationMap 
                height="h-60"
                latitude={providerData.latitude}
                longitude={providerData.longitude}
                markers={[{
                  lat: providerData.latitude,
                  lng: providerData.longitude,
                  title: providerData.name
                }]}
              />
            </div>
          </motion.section>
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

export default ServiceDetails;
