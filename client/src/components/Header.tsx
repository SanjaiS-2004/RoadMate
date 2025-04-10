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
    <header className="bg-secondary text-white shadow-md p-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center" onClick={() => navigate('/')}>
            <img src={roadMateLogo} alt="RoadMate Logo" className="h-12 w-auto" />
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
        {/* Search Bar */}
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search for services..." 
            className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-secondary"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => navigate('/search')}
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <i className="fa-solid fa-search text-white/70"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
