// Mock data for the UI template

export interface MockBarber {
  id: string;
  salon_name: string;
  address: string;
  rating: number;
  profile_image: string | null;
  latitude: number;
  longitude: number;
  user: {
    name: string;
  };
}

export interface MockAppointment {
  id: string;
  start_time: string;
  status: 'requested' | 'confirmed' | 'completed' | 'cancelled';
  services: string;
  notes?: string;
  barber?: {
    salon_name: string;
  };
  customer?: {
    name: string;
  };
}

export interface MockService {
  id: string;
  name: string;
  description: string;
  price_type: 'fixed' | 'range' | 'starting_from';
  price_min: number;
  price_max?: number;
  duration: number;
  category_id: string;
  service_categories: {
    id: string;
    name: string;
  };
}

export const mockBarbers: MockBarber[] = [
  {
    id: '1',
    salon_name: 'Elite Cuts',
    address: '123 Main St, Downtown',
    rating: 4.8,
    profile_image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg',
    latitude: 40.7128,
    longitude: -74.0060,
    user: { name: 'John Smith' }
  },
  {
    id: '2',
    salon_name: 'Modern Styles',
    address: '456 Oak Ave, Midtown',
    rating: 4.6,
    profile_image: 'https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg',
    latitude: 40.7589,
    longitude: -73.9851,
    user: { name: 'Maria Garcia' }
  },
  {
    id: '3',
    salon_name: 'Classic Barbers',
    address: '789 Pine St, Uptown',
    rating: 4.9,
    profile_image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    latitude: 40.7505,
    longitude: -73.9934,
    user: { name: 'David Johnson' }
  },
  {
    id: '4',
    salon_name: 'Trendy Cuts',
    address: '321 Elm St, East Side',
    rating: 4.4,
    profile_image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
    latitude: 40.7282,
    longitude: -73.7949,
    user: { name: 'Sarah Wilson' }
  }
];

export const mockAppointments: MockAppointment[] = [
  {
    id: '1',
    start_time: '2024-01-15T10:00:00Z',
    status: 'requested',
    services: 'Haircut & Styling',
    notes: 'Please make it shorter on the sides',
    customer: { name: 'Alex Thompson' }
  },
  {
    id: '2',
    start_time: '2024-01-15T14:30:00Z',
    status: 'confirmed',
    services: 'Beard Trim',
    barber: { salon_name: 'Elite Cuts' }
  },
  {
    id: '3',
    start_time: '2024-01-16T09:00:00Z',
    status: 'confirmed',
    services: 'Full Service',
    notes: 'First time customer',
    customer: { name: 'Emma Davis' }
  }
];

export const mockServices: MockService[] = [
  {
    id: '1',
    name: 'Classic Haircut',
    description: 'Traditional men\'s haircut with styling',
    price_type: 'fixed',
    price_min: 25,
    duration: 30,
    category_id: '1',
    service_categories: { id: '1', name: 'Haircuts' }
  },
  {
    id: '2',
    name: 'Beard Trim',
    description: 'Professional beard trimming and shaping',
    price_type: 'fixed',
    price_min: 15,
    duration: 20,
    category_id: '2',
    service_categories: { id: '2', name: 'Beard Services' }
  },
  {
    id: '3',
    name: 'Hair Coloring',
    description: 'Professional hair coloring service',
    price_type: 'range',
    price_min: 60,
    price_max: 120,
    duration: 90,
    category_id: '3',
    service_categories: { id: '3', name: 'Coloring' }
  },
  {
    id: '4',
    name: 'Premium Styling',
    description: 'High-end styling with premium products',
    price_type: 'starting_from',
    price_min: 45,
    duration: 45,
    category_id: '1',
    service_categories: { id: '1', name: 'Haircuts' }
  }
];

export const mockCategories = [
  { id: '1', name: 'Haircuts' },
  { id: '2', name: 'Beard Services' },
  { id: '3', name: 'Coloring' },
  { id: '4', name: 'Styling' }
];

export const mockUserProfile = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'customer' as 'customer' | 'barber'
};

export const mockBarberProfile = {
  id: 'barber-1',
  user_id: 'user-1',
  salon_name: 'Elite Cuts',
  phone: '+1 (555) 123-4567',
  address: '123 Main St, Downtown',
  latitude: 40.7128,
  longitude: -74.0060,
  bio: 'Professional barber with 10+ years of experience specializing in modern cuts and classic styles.',
  profile_image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg',
  rating: 4.8
};
