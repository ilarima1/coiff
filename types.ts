
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string; // lucide icon name
  duration: string;
}

export interface BookingState {
  serviceId: string | null;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface Review {
  id: string | number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}