
import React from 'react';
import { 
  Bus, 
  GraduationCap, 
  HeartHandshake, 
  CreditCard, 
  Home, 
  Stethoscope,
  Activity,
  Briefcase,
  FileText,
  Vote
} from 'lucide-react';
import { ServiceCategory, ServiceCase } from './types';

export const CATEGORIES: ServiceCategory[] = [
  { id: 'mobility', name: 'Mobility', icon: 'Bus', description: 'Public transport, parking, and related services.' },
  { id: 'family', name: 'Family & Education', icon: 'GraduationCap', description: 'Kindergarten/school registration, family support.' },
  { id: 'health', name: 'Health', icon: 'Stethoscope', description: 'Appointments to family doctors.' },
  { id: 'social', name: 'Social & Pension', icon: 'HeartHandshake', description: 'Pensioner identification, social benefits.' },
  { id: 'taxes', name: 'Taxes', icon: 'Activity', description: 'Local tax payments and information.' },
  { id: 'bills', name: 'Bills & Utilities', icon: 'FileText', description: 'Utility payments (Electricity, Gas, Water, Heat) and management.' },
  { id: 'residence', name: 'Residence', icon: 'Home', description: 'Residence creation, updates, and related services.' },
  { id: 'civic', name: 'Civic Rights', icon: 'Vote', description: 'Local elections and e-voting.' },
];

export const CASES: ServiceCase[] = [
  { id: '1', title: 'Application for Child Enrollment', status: 'Approved', authority: 'DGETS', date: '2024-03-15' },
  { id: '2', title: 'Parking Fine Appeal', status: 'Pending Review', authority: 'CMF', date: '2024-03-12' },
  { id: '3', title: 'Utilities Payment Inquiry', status: 'Resolved', authority: 'Municipal Enterprises', date: '2024-03-10' },
  { id: '4', title: 'Voter Registration Update', status: 'Approved', authority: 'Electoral Authorities', date: '2024-03-05' },
  { id: '5', title: 'Social Benefit Application', status: 'Completed', authority: 'DGETS', date: '2024-03-01' },
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Bus: <Bus className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
  Home: <Home className="w-6 h-6" />,
  Stethoscope: <Stethoscope className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Vote: <Vote className="w-6 h-6" />,
};
