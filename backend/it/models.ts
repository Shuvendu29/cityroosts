export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
}

export interface AccessLog {
  id: string;
  userId: string;
  action: string;
  date: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'resolved' | 'closed';
  reportedAt: string;
  resolvedAt?: string;
}

export interface APIStatus {
  id: string;
  apiName: string;
  status: 'up' | 'down' | 'degraded';
  checkedAt: string;
}
