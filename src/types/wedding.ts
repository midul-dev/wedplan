export const SERVICE_CATEGORIES = [
  "Photography & Videography",
  "Wedding Venues",
  "Decoration & Florist",
  "Catering Services",
  "Makeup & Styling",
  "Wedding Fashion",
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export type UserRole = "customer" | "vendor" | "admin";
export type VendorTier = "free" | "premium";
export type ServiceStatus = "approved" | "pending" | "rejected";
export type BookingStatus = "pending" | "accepted" | "rejected" | "paid" | "completed" | "cancelled";
export type TransactionStatus = "paid" | "pending" | "failed";
export type SubscriptionPlan = "free" | "premium_monthly" | "premium_annual";

export interface IUser {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: UserRole | string;
  image?: string | null;
  avatar?: string;
  avatarUrl?: string | null;
  logo?: string | null;
  vendorTier?: VendorTier | string;
  phone?: string;
  location?: string;
  bio?: string;
  businessName?: string | null;
  createdAt?: string | Date;
}

export interface UserProfile extends IUser {
  role: UserRole;
  phone?: string;
  location?: string;
  bio?: string;
  businessName?: string | null;
  isVerified?: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
}

export interface WeddingService {
  id?: string;
  _id?: string;
  slug?: string;
  title: string;
  category: ServiceCategory;
  vendorId: string;
  vendorName: string;
  vendorEmail?: string;
  vendorImage?: string;
  vendorAvatar?: string;
  vendorTier?: VendorTier | string;
  price: number;
  priceUnit: string;
  location: string;
  image?: string;
  featuredImage?: string;
  images: string | string[];
  description: string;
  shortDescription?: string;
  amenities?: string[];
  rating?: number;
  reviewCount?: number;
  status: ServiceStatus;
  capacity?: string;
  packages?: ServicePackage[];
  createdAt: string;
  updatedAt: string;
}

export interface IWeddingService {
  _id: string;
  title: string;
  category: ServiceCategory;
  vendorId: string;
  vendorName: string;
  vendorEmail?: string;
  vendorImage?: string;
  price: number;
  priceUnit: string;
  location: string;
  image?: string;
  featuredImage?: string;
  images?: string | string[];
  description: string;
  status?: ServiceStatus;
  capacity?: string;
  packages?: ServicePackage[];
  createdAt: string;
  updatedAt?: string;
  isActive: boolean;
}

export interface BookingRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  serviceCategory: ServiceCategory;
  serviceImage: string;
  vendorId: string;
  vendorName: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  eventDate: string;
  guestCount?: number;
  totalAmount: number;
  status: BookingStatus;
  specialNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionTransaction {
  id: string;
  vendorId: string;
  vendorName: string;
  plan: SubscriptionPlan;
  amount: number;
  currency: string;
  status: TransactionStatus;
  stripePaymentIntentId?: string;
  stripeInvoiceId?: string;
  billingInterval: "monthly" | "annual";
  createdAt: string;
  nextBillingDate?: string;
}
