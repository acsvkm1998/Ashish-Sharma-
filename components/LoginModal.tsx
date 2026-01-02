
import React, { useState } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (role: 'customer' | 'owner', name: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [tab, setTab] = useState<'customer' | 'owner'>('customer');
  const [ownerId, setOwnerId] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleOwnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (ownerId === 'MVKM' && ownerPassword === 'VKM@2009') {
      onLogin('owner', 'Admin');
      onClose();
      setError('');
    } else {
      setError('Invalid Owner ID or Password');
    }
  };

  const handleCustomerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim()) {
      onLogin('customer', customerName);
      onClose();
      setError('');
    } else {
      setError('Please enter your name');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex border-b">
          <button 
            onClick={() => { setTab('customer'); setError(''); }}
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider ${tab === 'customer' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Customer
          </button>
          <button 
            onClick={() => { setTab('owner'); setError(''); }}
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider ${tab === 'owner' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Owner
          </button>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {tab === 'customer' ? 'Welcome Back!' : 'Management Portal'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {tab === 'customer' ? 'Enter your name to start shopping' : 'Sign in to manage your inventory'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg text-center font-medium">
              {error}
            </div>
          )}

          {tab === 'customer' ? (
            <form onSubmit={handleCustomerLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  autoFocus
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="e.g. Rahul Kumar"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all transform active:scale-[0.98]">
                Start Browsing
              </button>
            </form>
          ) : (
            <form onSubmit={handleOwnerLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Owner ID</label>
                <input 
                  type="text" 
                  autoFocus
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Enter Owner ID"
                  value={ownerId}
                  onChange={(e) => setOwnerId(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input 
                  type="password" 
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="••••••••"
                  value={ownerPassword}
                  onChange={(e) => setOwnerPassword(e.target.value)}
                />
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all transform active:scale-[0.98]">
                Admin Login
              </button>
            </form>
          )}

          <button 
            onClick={onClose}
            className="w-full mt-4 py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
