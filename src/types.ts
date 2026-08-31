export interface Product {
  id: string;
  name: string;
  weight: string;
  weightInGrams: number;
  pricePKR: number;
  originalPricePKR?: number;
  description: string;
  highlights: string[];
  image: string;
  badge?: string;
  inStock: boolean;
  bestFor: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerOrder {
  orderId: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: {
    productId: string;
    productName: string;
    weight: string;
    quantity: number;
    pricePKR: number;
  }[];
  subtotalPKR?: number;
  deliveryChargesPKR?: number;
  totalPricePKR: number;
  deliveryNotes?: string;
  paymentMethod: 'cod' | 'bank_transfer' | 'whatsapp';
  orderDate: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  productVariant?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
