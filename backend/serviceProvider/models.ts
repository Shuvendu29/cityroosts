export interface ServiceJob {
  id: string;
  serviceRequestId: string;
  providerId: string;
  status: 'assigned' | 'in-progress' | 'completed';
  assignedAt: string;
  completedAt?: string;
}

export interface Provider {
  id: string;
  name: string;
  serviceType: string;
  contact: string;
}
