import { FC, useState } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import ChatbotInterface from '@/components/ChatbotInterface';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Profile: FC = () => {
  const [, navigate] = useLocation();
  const [chatbotVisible, setChatbotVisible] = useState(false);

  // In a real app, this would fetch the user's data from the API
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    avatar: null
  };

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold mb-4">Your Profile</h1>
          
          {/* User Profile Card */}
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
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
              <Button variant="outline" className="w-full">Edit Profile</Button>
            </CardContent>
          </Card>
          
          {/* Navigation Options */}
          <div className="space-y-3">
            <button 
              className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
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
            
            <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-credit-card text-primary"></i>
                </div>
                <span>Payment Methods</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
            
            <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-bell text-primary"></i>
                </div>
                <span>Notifications</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
            
            <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-shield-alt text-primary"></i>
                </div>
                <span>Privacy & Security</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
            
            <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-cog text-primary"></i>
                </div>
                <span>Settings</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
            
            <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow text-red-500">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fa-solid fa-sign-out-alt text-red-500"></i>
                </div>
                <span>Logout</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400"></i>
            </button>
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
