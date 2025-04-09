import { FC, useState } from 'react';
import { useLocation } from 'wouter';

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
    <header className="bg-primary text-white shadow-md p-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center" onClick={() => navigate('/')}>
            <i className="fa-solid fa-car-side text-2xl mr-2"></i>
            <h1 className="text-xl font-sans font-bold">RoadMate</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative">
              <i className="fa-solid fa-bell text-lg"></i>
              <span className="absolute -top-1 -right-1 bg-secondary text-primary text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">2</span>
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
