export interface Owner {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface PropertyPerformance {
  id: string;
  propertyId: string;
  views: number;
  bookings: number;
  revenue: number;
  period: string;
}
