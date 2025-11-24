export interface Doctor {
  name: string;
  specialty: string;
  image: string;
}

export interface Appointment {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string; // e.g., "Zoom" or Address
  doctor: Doctor;
  type: 'offline' | 'online';
}

export interface HealthMetric {
  label: string;
  value: string | number;
  unit: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface HistoryItem {
  id: string;
  title: string;
  doctor: Doctor;
  imageUrl?: string;
  medication?: {
    name: string;
    dosage: string;
    count: number;
  };
  type: 'radiograph' | 'medication' | 'scan' | 'lab';
}
