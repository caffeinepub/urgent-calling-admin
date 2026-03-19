import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Service {
    id: Id;
    name: string;
    description: string;
    isActive: boolean;
    durationMinutes: bigint;
    category: Category;
    basePrice: number;
}
export interface Booking {
    id: Id;
    status: Variant_Cancelled_InProgress_Assigned_Completed_Pending;
    workerId?: Id;
    commission: number;
    totalAmount: number;
    address: string;
    notes: string;
    customerId: Id;
    serviceId: Id;
    scheduledAt: bigint;
}
export interface Worker {
    id: Id;
    status: Variant_Available_Busy_Offline;
    name: string;
    joinedAt: bigint;
    specialty: string;
    totalJobsDone: bigint;
    phone: string;
}
export interface Customer {
    id: Id;
    name: string;
    createdAt: bigint;
    email: string;
    address: string;
    phone: string;
}
export type Id = bigint;
export enum Category {
    Cleaning = "Cleaning",
    Chimney = "Chimney",
    Sofa = "Sofa"
}
export enum Variant_Available_Busy_Offline {
    Available = "Available",
    Busy = "Busy",
    Offline = "Offline"
}
export enum Variant_Cancelled_InProgress_Assigned_Completed_Pending {
    Cancelled = "Cancelled",
    InProgress = "InProgress",
    Assigned = "Assigned",
    Completed = "Completed",
    Pending = "Pending"
}
export interface backendInterface {
    createBooking(customerId: Id, serviceId: Id, scheduledAt: bigint, address: string, totalAmount: number, notes: string): Promise<Id>;
    createCustomer(name: string, phone: string, email: string, address: string): Promise<Id>;
    createService(name: string, description: string, category: Category, basePrice: number, durationMinutes: bigint): Promise<Id>;
    createWorker(name: string, phone: string, specialty: string): Promise<Id>;
    getBooking(id: Id): Promise<Booking>;
    getBookingsByStatus(status: Variant_Cancelled_InProgress_Assigned_Completed_Pending): Promise<Array<Booking>>;
    getCustomer(id: Id): Promise<Customer>;
    getService(id: Id): Promise<Service>;
    getWorker(id: Id): Promise<Worker>;
    getWorkersByStatus(status: Variant_Available_Busy_Offline): Promise<Array<Worker>>;
}
