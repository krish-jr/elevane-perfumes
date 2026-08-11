export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  stock: number;
  fragranceFamily: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  sillage: string;
  longevity: string;
  isFeatured: boolean;
  image: string;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
  fragranceFamily: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: string | Date;
}

export interface Address {
  id: string;
  userId: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  size: string;
}

export interface Order {
  id: string;
  userId?: string | null;
  guestEmail?: string | null;
  total: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  shippingAddress: string;
  items: OrderItem[];
  createdAt: string | Date;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  user?: {
    name: string | null;
    email: string;
  };
  rating: number;
  title: string;
  content: string;
  createdAt: string | Date;
}
