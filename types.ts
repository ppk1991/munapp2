
export type AppView = 'login' | 'binding' | 'dashboard' | 'services' | 'my-cases' | 'payment';

export interface UserProfile {
  name: string;
  id: string;
  hasCard: boolean;
  balance: string;
}

export interface ServiceCase {
  id: string;
  title: string;
  status: 'Approved' | 'Pending Review' | 'Resolved' | 'Completed';
  authority: string;
  date: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}
