export type Role = "USER" | "PROVIDER" | "ADMIN";

export type ProviderType =
  | "DOCTOR"
  | "HOSPITAL"
  | "LAB"
  | "PHARMACY"
  | "OPTICAL"
  | "IMAGING";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  governorate?: string;
  createdAt: string;
}

export interface Provider {
  id: string;
  type: ProviderType;
  name: string;
  nameAr?: string;
  description?: string;
  phone: string;
  phone2?: string;
  address: string;
  city: string;
  district?: string;
  governorate: string;
  country: string;
  lat?: number;
  lng?: number;
  images: string[];
  isVerified: boolean;
  verifiedAt?: string;
  createdAt: string;

  // Doctor specific
  specialty?: string;
  subSpecialty?: string;
  consultFee?: number;
  waitTimeMin?: number;
  experience?: number;
  gender?: "male" | "female";

  // Hospital specific
  beds?: number;
  specialties?: string[];

  reviews?: Review[];
  offers?: Offer[];
  rating?: number;
  reviewCount?: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string; // Flattened for easier display
  providerId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Offer {
  id: string;
  providerId: string;
  title: string;
  description: string;
  discount: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface Governorate {
  name: string;
  nameAr: string;
  providerCount: number;
}
