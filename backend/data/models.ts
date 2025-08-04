export interface Report {
  id: string;
  title: string;
  createdBy: string;
  createdAt: string;
  metrics: Metric[];
}

export interface Metric {
  id: string;
  name: string;
  value: number;
  date: string;
}

export interface Visualization {
  id: string;
  reportId: string;
  type: 'bar' | 'line' | 'pie';
  data: any;
}
