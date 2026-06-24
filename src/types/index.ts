export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
  category: 'Running' | 'Basketball' | 'Lifestyle' | 'Training';
  color: string[];
  sizes: number[];
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  featured: boolean;
  stock: number;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatar: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
