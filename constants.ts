
import { ShopInfo, Category } from './types';

export const SHOP_DETAILS: ShopInfo = {
  name: 'VKM ASSOCIATES',
  address: 'VKM SADAN, SHIVALA ADALHAT MIRZAPUR (231302) U.P.',
  contact: '8005009662',
  email: 'vkmassociates@gmail.com'
};

export const LOGO_URL = './logo.png';
export const BANNER_URL = './banner.png';

export const CATEGORIES = Object.values(Category);

export const DEFAULT_PRODUCTS: any[] = [
  {
    id: '1',
    name: 'Executive Office Chair',
    category: Category.FURNITURE,
    price: 4500,
    description: 'Ergonomic high-back mesh chair with lumbar support.',
    stock: 5,
    image: 'https://images.unsplash.com/photo-1505797149-43b007662976?auto=format&fit=crop&q=80&w=400',
    createdAt: Date.now()
  },
  {
    id: '2',
    name: 'A4 Copier Paper (500 Sheets)',
    category: Category.STATIONERY,
    price: 350,
    description: 'High-quality 75GSM white paper for printing and copying.',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&q=80&w=400',
    createdAt: Date.now()
  },
  {
    id: '3',
    name: 'Physics Textbook - Class XII',
    category: Category.BOOKS,
    price: 550,
    description: 'NCERT based physics textbook for higher secondary students.',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
    createdAt: Date.now()
  }
];
