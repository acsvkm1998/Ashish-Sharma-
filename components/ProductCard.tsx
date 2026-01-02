
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isAdmin?: boolean;
  onEdit?: (p: Product) => void;
  onDelete?: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isAdmin, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="relative h-48 bg-gray-200">
        <img 
          src={product.image || `https://picsum.photos/seed/${product.id}/400/300`} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
          {product.category}
        </span>
      </div>
      <div className="p-4 flex-grow">
        <h3 className="font-semibold text-lg text-gray-800 line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2 min-h-[40px]">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
          <span className={`text-xs ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
          </span>
        </div>
      </div>
      {isAdmin && (
        <div className="p-4 bg-gray-50 border-t flex space-x-2">
          <button 
            onClick={() => onEdit?.(product)}
            className="flex-1 bg-white border border-gray-200 py-2 rounded-lg text-sm font-medium hover:bg-gray-100"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete?.(product.id)}
            className="flex-1 bg-red-50 border border-red-100 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-100"
          >
            Delete
          </button>
        </div>
      )}
      {!isAdmin && (
        <div className="p-4">
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
            Inquire Price
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
