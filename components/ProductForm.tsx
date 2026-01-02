
import React, { useState, useEffect, useRef } from 'react';
import { Product, Category } from '../types';
import { CATEGORIES } from '../constants';
import { generateProductDescription } from '../services/geminiService';

interface ProductFormProps {
  onSubmit: (product: Partial<Product>) => void;
  initialData?: Product | null;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: Category.STATIONERY,
    price: 0,
    description: '',
    stock: 0,
    image: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        category: Category.STATIONERY,
        price: 0,
        description: '',
        stock: 0,
        image: '',
      });
    }
  }, [initialData]);

  const handleAiDescription = async () => {
    if (!formData.name) {
      alert("Please enter a product name first");
      return;
    }
    setIsGenerating(true);
    const desc = await generateProductDescription(formData.name, formData.category || Category.STATIONERY);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-xl font-bold mb-6">{initialData ? 'Update Product' : 'Add New Product'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Image Upload Section */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Product Photo</label>
          <div 
            onClick={triggerFileInput}
            className="group relative w-full h-40 border-2 border-dashed border-gray-200 rounded-xl overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all"
          >
            {formData.image ? (
              <>
                <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="text-white text-xs font-bold bg-blue-600 px-3 py-1 rounded-full">Change Photo</span>
                </div>
              </>
            ) : (
              <div className="text-center p-4">
                <div className="text-3xl mb-1 text-gray-300">📷</div>
                <p className="text-xs text-gray-400 font-medium">Click to upload or take photo</p>
                <p className="text-[10px] text-gray-300 mt-1">Supports PNG, JPG</p>
              </div>
            )}
          </div>
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
          <input 
            type="text" 
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            placeholder="e.g., Parker Ballpoint Pen"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value as Category})}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
            <input 
              type="number" 
              required
              min="0"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.price}
              onChange={e => setFormData({...formData, price: Number(e.target.value)})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex justify-between">
            Description
            <button 
              type="button"
              onClick={handleAiDescription}
              disabled={isGenerating}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
            >
              {isGenerating ? 'AI Thinking...' : '✨ Generate with AI'}
            </button>
          </label>
          <textarea 
            rows={3}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            placeholder="Describe the product features..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock Level</label>
          <input 
            type="number" 
            required
            min="0"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.stock}
            onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
          />
        </div>

        <div className="flex space-x-3 pt-4">
          <button 
            type="button" 
            onClick={onCancel}
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            {initialData ? 'Save Changes' : 'Add to Inventory'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
