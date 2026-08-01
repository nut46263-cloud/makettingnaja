export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  category: string;
  image: string;
  images: string[];
  description: string;
  location: string;
  isFlashSale?: boolean;
  flashSaleStock?: number;
  flashSaleSold?: number;
  freeShipping?: boolean;
  tags?: string[];
  specs?: { label: string; value: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface User {
  fullName: string;
  email: string;
  phone: string;
  avatar?: string;
  coins: number;
  addresses: string[];
}

export interface Voucher {
  code: string;
  title: string;
  description: string;
  discountType: 'fixed' | 'percent' | 'shipping';
  discountValue: number;
  minSpend: number;
  expiryDate: string;
  collected?: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  shippingFee: number;
  discountAmount: number;
  finalAmount: number;
  status: 'pending' | 'shipping' | 'delivered' | 'completed';
  paymentMethod: string;
  shippingAddress: string;
  trackingNumber: string;
}

export interface RegisterFormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface RegisterFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: string;
}

export interface RegisterFormTouched {
  fullName?: boolean;
  email?: boolean;
  phone?: boolean;
  password?: boolean;
  confirmPassword?: boolean;
  acceptTerms?: boolean;
}
