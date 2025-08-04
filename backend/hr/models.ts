export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  joinedAt: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  status: 'present' | 'absent' | 'leave';
}

export interface Leave {
  id: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'approved' | 'pending' | 'rejected';
}

export interface Payroll {
  id: string;
  employeeId: string;
  amount: number;
  paid: boolean;
  paidAt?: string;
}
