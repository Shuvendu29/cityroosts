// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'tenant' | 'owner' | 'admin';
  profile: UserProfile;
  createdAt: Date;
  updatedAt?: Date;
}

export interface UserProfile {
  name: string;
  phone?: string;
  avatar?: string;
  verified: boolean;
  address?: Address;
}

// Property types
export interface Property {
  id: string;
  title: string;
  description: string;
  rent: number;
  deposit: number;
  location: Address;
  ownerId: string;
  images: string[];
  amenities: string[];
  type: 'apartment' | 'house' | 'studio' | 'room';
  status: 'available' | 'rented' | 'pending_review' | 'maintenance';
  specifications: PropertySpecs;
  createdAt: Date;
  updatedAt?: Date;
}

export interface PropertySpecs {
  bedrooms: number;
  bathrooms: number;
  area: number; // in sq ft
  furnished: boolean;
  parking: boolean;
  petAllowed: boolean;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  pincode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Payment types
export interface Payment {
  id: string;
  amount: number;
  tenantId: string;
  ownerId: string;
  propertyId: string;
  description: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  paymentIntentId?: string;
  createdAt: Date;
  completedAt?: Date;
}

// Service types
export interface Service {
  id: string;
  name: string;
  description: string;
  category: 'maintenance' | 'cleaning' | 'renovation' | 'pest_control' | 'other';
  price: number;
  duration: string; // e.g., "2 hours", "1 day"
  available: boolean;
}

export interface ServiceBooking {
  id: string;
  serviceId: string;
  userId: string;
  propertyId: string;
  scheduledDate: Date;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  notes?: string;
  cost: number;
  createdAt: Date;
}

// Notification types
export interface Notification {
  id: string;
  type: 'NEW_PROPERTY' | 'PAYMENT_RECEIVED' | 'PAYMENT_DUE' | 'SERVICE_COMPLETED' | 'GENERAL';
  userId?: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  data?: Record<string, any>;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'tenant' | 'owner';
}

export interface PropertyForm {
  title: string;
  description: string;
  rent: number;
  deposit: number;
  location: Address;
  type: Property['type'];
  specifications: PropertySpecs;
  amenities: string[];
}
