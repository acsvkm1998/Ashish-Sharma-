
import React from 'react';
import { SHOP_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">{SHOP_DETAILS.name}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your one-stop destination for quality stationery, educational books, 
            premium office furniture, and professional printing services.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Contact</h4>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li>📞 {SHOP_DETAILS.contact}</li>
            <li>📧 {SHOP_DETAILS.email}</li>
            <li>📍 {SHOP_DETAILS.address}</li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Location</h4>
          <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
             <span className="text-xs text-gray-500 text-center px-4">Mirzapur (231302) U.P.</span>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} {SHOP_DETAILS.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
