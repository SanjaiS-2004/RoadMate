import { FC } from 'react';
import { useLocation } from 'wouter';

interface BottomNavProps {
  onChatbotOpen: () => void;
}

const BottomNav: FC<BottomNavProps> = ({ onChatbotOpen }) => {
  const [location, navigate] = useLocation();

  return (
    <nav className="bg-white border-t border-gray-200 py-2 shadow-lg">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex justify-around">
          <button 
            className={`flex flex-col items-center ${location === '/' ? 'text-primary' : 'text-lighttext'}`}
            onClick={() => navigate('/')}
          >
            <i className="fa-solid fa-home text-xl"></i>
            <span className={`text-xs mt-1 ${location === '/' ? 'font-medium' : ''}`}>Home</span>
          </button>
          <button 
            className={`flex flex-col items-center ${location === '/search' ? 'text-primary' : 'text-lighttext'}`}
            onClick={() => navigate('/search')}
          >
            <i className="fa-solid fa-search text-xl"></i>
            <span className={`text-xs mt-1 ${location === '/search' ? 'font-medium' : ''}`}>Search</span>
          </button>
          <button 
            className={`flex flex-col items-center ${location === '/chat' ? 'text-primary' : 'text-lighttext'}`}
            onClick={onChatbotOpen}
          >
            <i className="fa-solid fa-robot text-xl"></i>
            <span className={`text-xs mt-1 ${location === '/chat' ? 'font-medium' : ''}`}>Assistant</span>
          </button>
          <button 
            className={`flex flex-col items-center ${location === '/profile' ? 'text-primary' : 'text-lighttext'}`}
            onClick={() => navigate('/profile')}
          >
            <i className="fa-solid fa-user text-xl"></i>
            <span className={`text-xs mt-1 ${location === '/profile' ? 'font-medium' : ''}`}>Profile</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
