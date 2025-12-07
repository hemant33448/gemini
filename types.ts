export interface Accommodation {
  name: string;
  link: string;
  img: string;
}

export interface Place {
  name: string;
  link: string;
}

export interface Stop {
  id: string;
  title: string;
  date: string; // Added date field
  type: 'departure' | 'transit' | 'stay' | 'return';
  desc: string;
  icon: string;
  search_url?: string;
  accommodations?: Accommodation[];
  places_to_visit?: Place[];
}

export interface TripData {
  stops: Stop[];
}