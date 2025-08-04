export interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
}

export interface AuditLog {
  id: string;
  action: string;
  userId: string;
  date: string;
  details?: string;
}
