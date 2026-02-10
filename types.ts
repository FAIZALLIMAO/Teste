
export interface ServiceCardProps {
  title: string;
  description: string[];
  icon: React.ReactNode;
}

export interface QuoteFormData {
  companyName: string;
  contact: string;
  serviceType: string;
  loadDetails: string;
}

export interface TrackingInfo {
  status: 'In Transit' | 'Delivered' | 'Processing' | 'Not Found';
  location: string;
  eta: string;
  history: { date: string; event: string }[];
}
