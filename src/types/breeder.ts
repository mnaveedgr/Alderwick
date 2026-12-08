export type PageId = 'home' | 'puppies' | 'about' | 'contact';

export type PuppyStatus = 'Available' | 'Reserved' | 'Placed';

export interface Puppy {
  id: string;
  name: string;
  sex: 'Male' | 'Female';
  color: string;
  birthDate: string;
  readyDate: string;
  estimatedAdultWeight: string;
  registration: string;
  sire: string;
  dam: string;
  healthClearances: string;
  temperament: string;
  fee: string;
  status: PuppyStatus;
  imageUrl: string;
}

export interface FutureLitter {
  id: string;
  season: string;
  pairing: string;
  expectedColors: string;
  estimatedWeight: string;
  clearances: string;
  waitlistStatus: 'Waitlist Open' | 'Limited Spots' | 'Reservation List Full';
  notes: string;
}

export interface BreederConfig {
  kennelName: string;
  breederName: string;
  location: string;
  email: string;
  phone: string;
  consultationHours: string;
  googleDocFormUrl: string;
  registrationBody: string;
  kennelRegistryNote: string;
}

export interface Testimonial {
  id: string;
  author: string;
  roleAndCity: string;
  puppyName: string;
  year: string;
  quote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
