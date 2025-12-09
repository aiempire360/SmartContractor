// src/types/index.ts
export type UserRole = 'user' | 'mechanic' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: Date;
}

export interface Mechanic extends User {
  skills: string[];
  rating: number;
  jobsCompleted: number;
  isActive: boolean;
}

export type RequestStatus = 'pending' | 'assigned' | 'in-progress' | 'completed';
export type ProblemCategory = 'plumbing' | 'electrical' | 'cleaning' | 'general';

export interface ServiceRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  address: string;
  zipCode: string;
  category: ProblemCategory;
  description: string;
  preferredTimeSlot: Date;
  images: string[];
  status: RequestStatus;
  assignedMechanicId?: string;
  assignedMechanicName?: string;
  assignedAt?: Date;
  completedAt?: Date;
  review?: Review;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  requestId: string;
  rating: number;
  comment: string;
  wouldRecommend: boolean;
  createdAt: Date;
}

export interface DashboardMetrics {
  totalRequestsToday: number;
  pendingRequests: number;
  completedJobs: number;
  totalUsers: number;
  totalMechanics: number;
  averageRating: number;
  revenue?: number;
}