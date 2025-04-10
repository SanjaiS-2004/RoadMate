import { FC, useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from '@/hooks/use-toast';

const Profile: FC = () => {
  const [, navigate] = useLocation();
  const [chatbotVisible, setChatbotVisible] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark');
  };

  // In a real app, this would fetch the user's data from the API
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    avatar: null,
    insurance: {
      provider: "SafeRoad Insurance",
      policyNumber: "SR-45678-B",
      expiryDate: "2025-12-31",
      coverageType: "Premium",
      lastMaintenance: "2023-11-15"
    },
    vehicle: {
      make: "Toyota",
      model: "Camry",
      year: 2020,
      license: "ABC-1234",
      vin: "1HGCM82633A123456",
      maintenance: [
        { type: "Engine Oil Change", date: "2023-10-12" },
        { type: "Tire Rotation", date: "2023-11-05" },
        { type: "Brake Inspection", date: "2023-11-15" }
      ],
      nextMaintenance: "2024-05-15"
    }
  };

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-auto">
        <div className="w-full max-w-lg mx-auto px-4 py-4 sm:px-6">
          <h1 className="text-2xl font-semibold mb-4">Your Profile</h1>
          
          {/* User Profile Card */}
          <Card className="mb-6 w-full">
            <CardHeader className="pb-2">
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user.avatar || ''} alt={user.name} />
                  <AvatarFallback className="bg-primary text-white text-xl">{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="font-semibold text-lg">{user.name}</h2>
                  <p className="text-sm text-gray-500">{user.email}</p>
                  <p className="text-sm text-gray-500">{user.phone}</p>
                </div>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    Edit Profile
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Edit Profile</AlertDialogTitle>
                    <AlertDialogDescription>
                      <div className="space-y-4 mt-4">
                        <div>
                          <Input 
                            placeholder="Name" 
                            defaultValue={user.name}
                            className="mb-2"
                          />
                          <Input 
                            placeholder="Email" 
                            defaultValue={user.email}
                            type="email"
                            className="mb-2"
                          />
                          <Input 
                            placeholder="Phone" 
                            defaultValue={user.phone}
                            type="tel"
                          />
                        </div>
                      </div>
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => {
                      toast({
                        title: "Profile Updated",
                        description: "Your profile has been updated successfully."
                      });
                    }}>
                      Save Changes
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
          
          {/* Insurance & Maintenance Tabs */}
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <CardTitle>Insurance & Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="insurance" className="w-full">
                <TabsList className="grid grid-cols-2 mb-4">
                  <TabsTrigger value="insurance">Insurance</TabsTrigger>
                  <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
                </TabsList>
                
                <TabsContent value="insurance" className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Insurance Provider</span>
                    <span className="text-sm font-medium">{user.insurance.provider}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Policy Number</span>
                    <span className="text-sm font-medium">{user.insurance.policyNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Coverage Type</span>
                    <span className="text-sm font-medium">{user.insurance.coverageType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Expiry Date</span>
                    <span className="text-sm font-medium">{new Date(user.insurance.expiryDate).toLocaleDateString()}</span>
                  </div>
                  <Button variant="outline" className="w-full mt-2">Update Insurance Info</Button>
                </TabsContent>
                
                <TabsContent value="maintenance" className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Vehicle</span>
                    <span className="text-sm font-medium">{user.vehicle.make} {user.vehicle.model} ({user.vehicle.year})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">License Plate</span>
                    <span className="text-sm font-medium">{user.vehicle.license}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">VIN</span>
                    <span className="text-sm font-medium">{user.vehicle.vin}</span>
                  </div>
                  
                  <div className="pt-2 border-t">
                    <div className="text-sm font-medium pb-2">Maintenance History</div>
                    {user.vehicle.maintenance.map((item, index) => (
                      <div key={index} className="flex justify-between mb-2">
                        <span className="text-sm text-gray-500">{item.type}</span>
                        <span className="text-sm font-medium">{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm text-gray-500">Next Scheduled</span>
                    <span className="text-sm font-medium">{new Date(user.vehicle.nextMaintenance).toLocaleDateString()}</span>
                  </div>
                  <Button variant="outline" className="w-full mt-2">Schedule Maintenance</Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          
          {/* Navigation Options */}
          <div className="space-y-3 w-full">
            <button 
              className="w-full bg-white rounded-xl p-3 sm:p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
              onClick={() => navigate('/history')}
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-history text-primary"></i>
                </div>
                <span>Service History</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
            
            <Button 
              variant="ghost"
              className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
              onClick={() => {
                toast({
                  title: "Payment Methods",
                  description: "Opening payment settings..."
                });
                // Here you would navigate to payment settings
                // navigate('/payments');
              }}
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-credit-card text-primary"></i>
                </div>
                <span>Payment Methods</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </Button>
            
            <Button 
              variant="ghost"
              className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
              onClick={() => {
                toast({
                  title: "Notifications",
                  description: "Opening notification settings..."
                });
                // Here you would navigate to notifications
                // navigate('/notifications');
              }}
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-bell text-primary"></i>
                </div>
                <span>Notifications</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </Button>
            
            <Button 
              variant="ghost"
              className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
              onClick={() => {
                toast({
                  title: "Privacy & Security",
                  description: "Opening privacy settings..."
                });
                // Here you would navigate to privacy settings
                // navigate('/privacy');
              }}
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-shield-alt text-primary"></i>
                </div>
                <span>Privacy & Security</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </Button>
            
            <div className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-moon text-primary"></i>
                </div>
                <span>Dark Mode</span>
              </div>
              <Switch
                checked={isDarkMode}
                onCheckedChange={toggleTheme}
                aria-label="Toggle dark mode"
              />
            </div>

            <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-cog text-primary"></i>
                </div>
                <span>Settings</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="ghost"
                  className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow text-red-500"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                      <i className="fa-solid fa-sign-out-alt text-red-500"></i>
                    </div>
                    <span>Logout</span>
                  </div>
                  <i className="fa-solid fa-chevron-right text-gray-400"></i>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
                  <AlertDialogDescription>
                    You will need to sign in again to access your account.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-red-500 hover:bg-red-600"
                    onClick={() => {
                      toast({
                        title: "Logged Out",
                        description: "You have been successfully logged out."
                      });
                      navigate('/');
                    }}
                  >
                    Logout
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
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

export default Profile;
