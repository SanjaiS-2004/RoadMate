import { FC, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Booking, ServiceProvider, ServiceCategory } from '@shared/schema';

const ServiceHistory: FC = () => {
  const [chatbotVisible, setChatbotVisible] = useState(false);

  // Fetch bookings - user ID 1 for demo
  const { data: bookings, isLoading } = useQuery<(Booking & {
    provider?: ServiceProvider;
    category?: ServiceCategory;
  })[]>({
    queryKey: ['/api/bookings?userId=1']
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'active':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'fa-check-circle';
      case 'cancelled':
        return 'fa-times-circle';
      case 'active':
        return 'fa-spinner fa-spin';
      default:
        return 'fa-clock';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold mb-4">Service History</h1>
          
          <Tabs defaultValue="all" className="mb-6">
            <TabsList className="grid grid-cols-3 mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              {renderBookingsList(bookings, isLoading, getStatusBadgeClass, getStatusIcon, formatDate)}
            </TabsContent>
            
            <TabsContent value="completed">
              {renderBookingsList(
                bookings?.filter(b => b.status === 'completed'), 
                isLoading, 
                getStatusBadgeClass, 
                getStatusIcon, 
                formatDate
              )}
            </TabsContent>
            
            <TabsContent value="pending">
              {renderBookingsList(
                bookings?.filter(b => b.status === 'pending'), 
                isLoading, 
                getStatusBadgeClass, 
                getStatusIcon, 
                formatDate
              )}
            </TabsContent>
          </Tabs>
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

// Helper function to render bookings list
const renderBookingsList = (
  bookings: any[] | undefined, 
  isLoading: boolean,
  getStatusBadgeClass: (status: string) => string,
  getStatusIcon: (status: string) => string,
  formatDate: (date: Date) => string
) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-xl p-4 shadow-sm animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm text-center">
        <i className="fa-solid fa-clipboard-list text-4xl text-gray-300 mb-3"></i>
        <p className="text-gray-500">No service history found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map(booking => (
        <div key={booking.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-medium">{booking.category?.name || 'Roadside Service'}</h3>
            <span className={`text-xs px-2 py-1 rounded-full flex items-center ${getStatusBadgeClass(booking.status)}`}>
              <i className={`fa-solid ${getStatusIcon(booking.status)} mr-1`}></i>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </span>
          </div>
          
          <p className="text-sm text-gray-500 mb-3">
            Provider: {booking.provider?.name || 'Unknown Provider'}
          </p>
          
          <div className="border-t pt-2 flex justify-between text-xs text-gray-500">
            <span>Date: {formatDate(booking.createdAt)}</span>
            <span>{booking.price ? `$${booking.price.toFixed(2)}` : 'Price not available'}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceHistory;
