export interface ServiceRequest {
  id: string;
  propertyId: string;
  type: string;
  description: string;
  status: 'open' | 'in-progress' | 'closed';
  requestedAt: string;
  completedAt?: string;
}

export interface Vendor {
  id: string;
  name: string;
  serviceType: string;
  contact: string;
}

export interface Schedule {
  id: string;
  serviceRequestId: string;
  vendorId: string;
  scheduledAt: string;
}

export interface OperationLog {
  id: string;
  action: string;
  userId: string;
  date: string;
  details?: string;
}
