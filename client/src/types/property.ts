export interface PropertySpecs {
  bedrooms: number;
  bathrooms: number;
  surface_area: number;
  building_area: number;
  floors: number;
}

export interface PropertyLocation {
  address: string;
  city: string;
  state: string;
  coordinates: number[];
}

export interface PropertyMedia {
  url: string;
  image_id: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  property_type: string;
  listing_type: string;
  status: string;
  price: number;
  amenities: string[];

  specs: PropertySpecs;
  location: PropertyLocation;
  media: PropertyMedia[];

  agent_id: string;
  agent?: Agent;

  createdAt: string;
  updatedAt: string;
}

export interface PropertyResponse {
  status: boolean;
  message: string;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  data: Property[];
}

export interface DetailPropertyResponse {
  status: boolean;
  message: string;
  data: Property;
}
