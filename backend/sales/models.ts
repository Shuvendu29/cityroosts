export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  ownerId: string;
  available: boolean;
}

export interface Booking {
  id: string;
  propertyId: string;
  customerId: string;
  startDate: string;
  endDate: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface SalesRecord {
  id: string;
  bookingId: string;
  salesPersonId: string;
  amount: number;
  date: string;
}

export interface Commission {
  id: string;
  salesPersonId: string;
  amount: number;
  paid: boolean;
  paidAt?: string;
}
