import { FC, useState } from 'react';
import { useLocation } from 'wouter';
import roadMateLogo from '../assets/road_mate_logo.png';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

const Header: FC<HeaderProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [, navigate] = useLocation();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <header className="bg-white text-primary shadow-md py-2">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
            <img src={roadMateLogo} alt="RoadMate Logo" className="h-8 w-auto" />
            <span className="font-semibold text-lg">RoadMate</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative">
              <i className="fa-solid fa-bell text-lg"></i>
            </button>
            <button 
              className="w-8 h-8 bg-white text-primary rounded-full flex items-center justify-center"
              onClick={handleProfileClick}
            >
              <i className="fa-solid fa-user"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
