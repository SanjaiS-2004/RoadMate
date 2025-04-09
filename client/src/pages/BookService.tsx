import { FC, useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import LocationMap from '@/components/LocationMap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

type BookServiceParams = {
  id: string;
};

const BookService: FC = () => {
  const { id } = useParams<BookServiceParams>();
  const [, navigate] = useLocation();
  const [chatbotVisible, setChatbotVisible] = useState(false);
  const { toast } = useToast();

  // Fetch service provider details
  const { data: provider, isLoading: providerLoading } = useQuery({
    queryKey: [`/api/providers/${id}`]
  });

  // Get location
  const { data: location } = useQuery({
    queryKey: ['/api/location']
  });

  // Form schema
  const formSchema = z.object({
    description: z.string().min(10, { message: "Please describe your issue in more detail" }),
    address: z.string().min(5, { message: "Please provide your address" }),
  });

  // Form setup
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      address: location?.address || "",
    },
  });

  // Book service mutation
  const bookMutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      return await apiRequest('POST', '/api/bookings', {
        userId: 1, // In a real app, this would be the authenticated user's ID
        providerId: parseInt(id),
        categoryId: 1, // This would be selected from provider's categories
        status: 'pending',
        description: values.description,
        latitude: location?.latitude || 0,
        longitude: location?.longitude || 0,
        address: values.address,
      });
    },
    onSuccess: () => {
      toast({
        title: "Booking Successful",
        description: "Your service has been booked successfully",
      });
      navigate('/');
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Failed to book service. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    bookMutation.mutate(values);
  };

  // Update form default values when location data arrives
  useState(() => {
    if (location?.address) {
      form.setValue('address', location.address);
    }
  });

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold mb-4">Book Service</h1>
          
          {providerLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-40 bg-gray-200 rounded-xl"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-4 shadow-md mb-6">
              <h2 className="font-medium text-lg">{provider?.name}</h2>
              <div className="flex justify-between text-sm text-gray-500 mt-1 mb-4">
                <span className="flex items-center">
                  <i className="fa-solid fa-location-dot mr-1"></i> {provider?.distance.toFixed(1)} miles
                </span>
                <span className="flex items-center">
                  <i className="fa-solid fa-clock mr-1"></i> ETA: {provider?.eta} min
                </span>
              </div>
            </div>
          )}
          
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Your Location</h2>
            <LocationMap height="h-48" />
          </div>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Address</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your current address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe Your Issue</FormLabel>
                    <FormControl>
                      <Textarea 
                        {...field} 
                        placeholder="Please describe the issue you're experiencing in detail..."
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-primary hover:bg-primary/90"
                  disabled={bookMutation.isPending}
                >
                  {bookMutation.isPending ? (
                    <span className="flex items-center">
                      <span className="animate-spin h-4 w-4 mr-2 border-2 border-b-transparent rounded-full"></span>
                      Booking...
                    </span>
                  ) : 'Book Now'}
                </Button>
              </div>
            </form>
          </Form>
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

export default BookService;
