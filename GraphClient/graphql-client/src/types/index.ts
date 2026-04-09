export interface Address {
  street: string;
  city: string;
  country: string;
  zipCode: string;
}

export interface SellerPreview {
  id: string;
  storeName: string;
  rating: number;
}

export interface SellerFull extends SellerPreview {
  email: string;
  phone: string;
  address: Address;
  createdAt: string;
}

export interface Category {
  name: string;
}

export interface ProductPreview {
  id: string;
  name: string;
  price: number;
  thumbnail: string;
  category: string;
}

export interface ProductFull extends ProductPreview {
  description: string;
  currency: string;
  stock: number;
  images: string[];
  createdAt: string;
  seller: SellerPreview;
}

export interface Order {
  id: string;
  customerName: string;
  products: ProductPreview[];
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered';
  createdAt: string;
}

export type Section = 'products' | 'sellers' | 'orders' | 'categories';