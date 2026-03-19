export type WorkerStatus = "Available" | "Busy" | "Offline";
export type BookingStatus =
  | "Pending"
  | "Assigned"
  | "InProgress"
  | "Completed"
  | "Cancelled";
export type ServiceCategory = "Cleaning" | "Chimney" | "Sofa";

export interface Service {
  id: number;
  name: string;
  description: string;
  category: ServiceCategory;
  basePrice: number;
  durationMinutes: number;
  isActive: boolean;
}

export interface Worker {
  id: number;
  name: string;
  phone: string;
  specialty: string;
  status: WorkerStatus;
  totalJobsDone: number;
  joinedAt: string;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
}

export interface Booking {
  id: number;
  customerId: number;
  serviceId: number;
  workerId?: number;
  status: BookingStatus;
  scheduledAt: string;
  address: string;
  totalAmount: number;
  commission: number;
  notes: string;
}
