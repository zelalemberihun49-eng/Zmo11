export interface Product {
  id: string;
  name: string;
  amharicName?: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'women' | 'men' | 'kids' | 'wedding' | 'accessories';
  subCategory?: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  discountPercentage?: number;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewCount: number;
  fabric: string;
  embroideryType: string;
  itemCode?: string;
  vendorId?: string;
  vendorStoreName?: string;
}

export interface Vendor {
  id: string;
  storeName: string;
  ownerName: string;
  phone: string;
  location: string;
  isVerified: boolean;
  rating: number;
  logoUrl?: string;
  totalSales: number;
}

export interface SellerProductSubmission {
  id: string;
  title: string;
  amharicTitle: string;
  category: 'women' | 'men' | 'kids' | 'wedding' | 'accessories';
  price: number;
  description: string;
  sizes: string[];
  colors: string[];
  stockQuantity: number;
  images: string[];
  vendorId: string;
  vendorStoreName: string;
  vendorPhone: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export type PaymentMethod = 'telebirr' | 'cbe' | 'abyssinia' | 'dashen' | 'awash' | 'amole' | 'credit_card';

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  deliveryNotes?: string;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  paymentScreenshot?: File | null;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    deliveryNotes?: string;
  };
  paymentMethod: PaymentMethod;
  transactionId?: string;
}

export interface VendorPayout {
  id: string;
  vendorName: string;
  amount: number;
  commissionDeducted: number;
  bankAccount: string;
  status: 'Pending' | 'Completed';
  date: string;
}
