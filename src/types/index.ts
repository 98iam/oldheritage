export interface Video {
  id: string;
  title: string;
  videoId: string;
  description: string;
  duration?: string;
  monumentId?: string;
}

export interface Monument {
  id: string;
  title: string;
  location: string;
  country: string;
  category: 'Stepwell' | 'Mosque' | 'Temple' | 'Monument' | 'Tomb';
  description: string;
  image: string;
  builtDate: string;
  architecturalStyle: string;
  commissionedBy: string;
  unescoStatus: boolean;
  history: string;
  quote?: {
    text: string;
    author: string;
  };
  video?: Video;
  nearbyMonuments?: NearbyMonument[];
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface NearbyMonument {
  id: string;
  title: string;
  distance: string;
  image: string;
}

export type CategoryFilter = 'All' | 'Stepwells' | 'Mosques' | 'Temples' | 'Ancient Gates';
