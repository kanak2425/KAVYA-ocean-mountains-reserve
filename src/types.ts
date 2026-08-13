export interface ResortScene {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  atmosphere: string;
  cameraPerspective: string;
  imageUrl: string;
  imageAlt: string;
  details: {
    label: string;
    value: string;
  }[];
  hotspots?: {
    id: string;
    title: string;
    description: string;
    x: number; // percentage
    y: number; // percentage
  }[];
}

export interface Villa {
  id: string;
  name: string;
  subtitle: string;
  category: 'Ocean' | 'Garden' | 'Overwater' | 'Estate';
  startingRate: number;
  sqm: number;
  sqft: number;
  bedrooms: number;
  maxGuests: number;
  poolLength: string;
  view: string;
  tagline: string;
  heroImage: string;
  gallery: string[];
  features: string[];
  architecturalHighlights: string[];
  floorplanNote: string;
  description: string;
}

export interface Experience {
  id: string;
  title: string;
  category: 'Spa & Wellness' | 'Culinary' | 'Adventure' | 'Sanctuary' | 'Ocean' | 'Bespoke';
  timeSlot: string;
  duration: string;
  tagline: string;
  description: string;
  imageUrl: string;
  location: string;
  quote?: {
    text: string;
    source: string;
  };
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  title: string;
  location: string;
  stayDate: string;
  villaStayed: string;
  rating: number;
  featuredPublication?: string;
  backgroundImage: string;
}

export interface EstatePoint {
  id: string;
  name: string;
  type: 'villa' | 'dining' | 'wellness' | 'arrival' | 'nature' | 'pool';
  coordinates: { x: number; y: number }; // Percentage on map
  description: string;
  image: string;
  elevation: string;
}

export interface DayNightPhase {
  id: string;
  time: string;
  label: string;
  sunPosition: string;
  skyGradient: string;
  lightingDescription: string;
  resortImage: string;
  poolGlow: number; // 0 to 1
  windowGlow: number; // 0 to 1
  vibe: string;
}

export interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
  selectedVillaId: string;
  specialRequests: string;
  bespokeAdditions: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  status: 'idle' | 'submitted' | 'confirmed';
}
