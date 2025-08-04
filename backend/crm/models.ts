export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'new' | 'contacted' | 'converted' | 'lost';
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinedAt: string;
}

export interface Communication {
  id: string;
  customerId: string;
  type: 'email' | 'call' | 'meeting';
  message: string;
  date: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  sentAt: string;
}
