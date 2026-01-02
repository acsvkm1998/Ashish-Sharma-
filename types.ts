
export enum Category {
  JOB_WORKS = 'Computer Job Works',
  STATIONERY = 'Stationery',
  BOOKS = 'Books',
  PRINTING = 'Printing',
  WEDDING_CARDS = 'Wedding Cards',
  SPORTS = 'Sports Items',
  KIDS = 'Special Kids Section',
  RELIGIOUS = 'Religious Items',
  FURNITURE = 'Office Furniture'
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  stock: number;
  image?: string;
  createdAt: number;
}

export interface ShopInfo {
  name: string;
  address: string;
  contact: string;
  email: string;
}
