
import React from 'react';
import { SHOP_DETAILS, LOGO_URL } from '../constants';

interface User {
  role: 'guest' | 'customer' | 'owner';
  name?: string;
}

interface NavbarProps {
  user: User;
  onNavigate: (view: 'home' | 'catalog' | 'admin') => void;
  currentView: string;
  onLoginClick: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onNavigate, currentView, onLoginClick, onLogout }) => {
  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 rounded-full border-2 border-blue-100 overflow-hidden bg-white shadow-sm group-hover:shadow-md transition-all mr-3 flex items-center justify-center">
              <img 
                src={LOGO_URL} 
                alt="Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40?text=VKM';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight leading-none text-blue-900">VKM</span>
              <span className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase leading-none mt-1">ASSOCIATES</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button 
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'home' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate('catalog')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'catalog' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Catalog
            </button>
            {user.role === 'owner' && (
              <button 
                onClick={() => onNavigate('admin')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'admin' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                Inventory
              </button>
            )}
            
            <div className="h-6 w-[1px] bg-gray-200 mx-2 hidden md:block"></div>

            {user.role === 'guest' ? (
              <button 
                onClick={onLoginClick}
                className="px-5 py-2 rounded-full text-sm font-bold bg-blue-600 text-white shadow-md hover:bg-blue-700 transition-all active:scale-95"
              >
                Login
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-[10px] uppercase font-bold text-gray-400 leading-none">{user.role}</span>
                  <span className="text-sm font-semibold text-gray-700">{user.name}</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-2 rounded-full text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all group"
                  title="Logout"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
