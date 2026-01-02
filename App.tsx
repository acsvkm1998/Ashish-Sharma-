
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ProductForm from './components/ProductForm';
import LoginModal from './components/LoginModal';
import { Product, Category } from './types';
import { DEFAULT_PRODUCTS, SHOP_DETAILS, CATEGORIES, LOGO_URL, BANNER_URL } from './constants';

interface User {
  role: 'guest' | 'customer' | 'owner';
  name?: string;
}

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vkm_products');
    return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
  });
  
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('vkm_user');
    return saved ? JSON.parse(saved) : { role: 'guest' };
  });

  const [view, setView] = useState<'home' | 'catalog' | 'admin'>('home');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  useEffect(() => {
    localStorage.setItem('vkm_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('vkm_user', JSON.stringify(user));
  }, [user]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleLogin = (role: 'customer' | 'owner', name: string) => {
    setUser({ role, name });
    setIsLoginOpen(false);
  };

  const handleLogout = () => {
    setUser({ role: 'guest' });
    setView('home');
    setEditingProduct(null);
  };

  const handleAddProduct = (data: Partial<Product>) => {
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...data } as Product : p));
      setEditingProduct(null);
    } else {
      const newProduct: Product = {
        ...data as Product,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: Date.now()
      };
      setProducts(prev => [newProduct, ...prev]);
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to remove this item from inventory?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const renderHome = () => (
    <div className="space-y-16 animate-in fade-in duration-700">
      {/* Dynamic Banner Section */}
      <section className="relative w-full bg-white">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 py-4">
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src={BANNER_URL} 
              className="w-full h-full object-contain md:object-fill bg-[#1f2937]" 
              alt="VKM Associates Official Banner"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200';
              }}
            />
          </div>
        </div>
      </section>

      {/* Call to Action Bar */}
      <section className="bg-blue-600 py-6 text-white shadow-lg -mt-10 relative z-20 max-w-5xl mx-auto rounded-xl flex flex-col md:flex-row items-center justify-around px-8 space-y-4 md:space-y-0">
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold uppercase tracking-wide">Ready to shop?</h3>
          <p className="text-blue-100 text-sm">Quality services for over 15 years.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setView('catalog')}
            className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-50 transition-all hover:scale-105 shadow-md"
          >
            Explore Catalog
          </button>
          <a 
            href={`tel:${SHOP_DETAILS.contact}`}
            className="bg-blue-800 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-900 transition-all hover:scale-105 shadow-md border border-blue-700"
          >
            Call Us
          </a>
        </div>
      </section>

      {/* Expertise Section - Reflecting Banner Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">Our Services</h2>
            <p className="text-gray-500 mt-2">Professionalism & Quality at your doorstep</p>
            <div className="w-20 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { title: 'Computer Job Works', icon: '💻' },
            { title: 'Stationery', icon: '📝' },
            { title: 'Books', icon: '📚' },
            { title: 'Printing & Lamination', icon: '🖨️' },
            { title: 'Wedding Cards', icon: '✉️' },
            { title: 'Sports Items', icon: '⚽' },
            { title: 'Kids Section', icon: '🧸' },
            { title: 'Religious Items', icon: '🪔' },
            { title: 'Office Furniture', icon: '🪑' },
            { title: 'Photo Works', icon: '📸' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-red-300 transition-all hover:-translate-y-1 text-center flex flex-col items-center group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-sm font-bold text-gray-800 leading-tight">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">Best Sellers</h2>
                    <p className="text-gray-500 mt-2">Check out some of our best-selling products.</p>
                </div>
                <button onClick={() => setView('catalog')} className="text-blue-600 font-semibold hover:underline">View All &rarr;</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.slice(0, 3).map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
      </section>

      {/* Slogan Banner */}
      <section className="bg-red-600 py-12 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter animate-pulse">
          YOUR SATISFACTION OUR PRIORITY
        </h2>
      </section>
    </div>
  );

  const renderCatalog = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in slide-in-from-bottom duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Product Catalog</h1>
          <p className="text-gray-500">Discover everything available at VKM Associates</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            placeholder="Search products..."
            className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64 shadow-sm"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          <select 
            className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value as Category | 'All')}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border">
          <div className="text-6xl mb-4 text-gray-300">🔍</div>
          <p className="text-gray-500 text-lg">No products found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              isAdmin={user.role === 'owner'} 
              onEdit={(prod) => {
                setEditingProduct(prod);
                setView('admin');
              }}
              onDelete={handleDeleteProduct}
            />
          ))}
        </div>
      )}
    </div>
  );

  const renderAdmin = () => {
    if (user.role !== 'owner') {
      setView('home');
      return null;
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <ProductForm 
                onSubmit={handleAddProduct} 
                initialData={editingProduct} 
                onCancel={() => setEditingProduct(null)}
              />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center bg-gray-50/50">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Live Inventory</h2>
                  <p className="text-xs text-gray-500 mt-1">Management view for shop owner</p>
                </div>
                <div className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                  {products.length} Items listed
                </div>
              </div>
              <div className="divide-y divide-gray-100 max-h-[700px] overflow-y-auto">
                {products.map(p => (
                  <div key={p.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                    <img src={p.image || `https://picsum.photos/seed/${p.id}/100/100`} className="w-16 h-16 rounded-lg object-cover bg-gray-100" alt={p.name} />
                    <div className="flex-grow">
                      <h4 className="font-semibold text-gray-800">{p.name}</h4>
                      <p className="text-xs text-gray-500">{p.category}</p>
                      <div className="mt-1 flex items-center gap-4">
                        <span className="text-blue-600 font-bold">₹{p.price}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${p.stock < 10 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                          {p.stock} in stock
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button 
                        onClick={() => {
                          setEditingProduct(p);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
                {products.length === 0 && (
                  <div className="p-12 text-center text-gray-400">
                    Inventory is empty. Add your first product to get started.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar 
        user={user} 
        onNavigate={(v) => {
          setView(v);
          setEditingProduct(null);
        }}
        currentView={view}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
      />
      
      <main className="flex-grow">
        {view === 'home' && renderHome()}
        {view === 'catalog' && renderCatalog()}
        {view === 'admin' && renderAdmin()}
      </main>

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin} 
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4">
        <a 
          href={`https://wa.me/${SHOP_DETAILS.contact}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-transform hover:scale-110 flex items-center justify-center group"
          title="WhatsApp Us"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>
      </div>

      <Footer />
    </div>
  );
};

export default App;
