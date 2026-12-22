export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  tours_count?: number;
}

export interface Destination {
  id: number;
  name: string;
  slug: string;
  country: string;
  description?: string;
  featured_image?: string;
  featured_image_url?: string;
  tours_count?: number;
  tours?: Tour[];
}

export interface Tour {
  id: number;
  title: string;
  slug: string;
  short_description?: string;
  description?: string;
  price: number | string;
  formatted_price?: string;
  duration_days: number;
  duration_nights?: number;
  duration_text?: string;
  featured_image?: string;
  featured_image_url?: string;
  is_featured: boolean;
  is_bestseller?: boolean;
  is_new?: boolean;
  reviews_avg_rating?: number | string;
  reviews_count?: number;
  rating?: number | string;
  number_of_reviews?: number;
  category?: Category;
  destination?: Destination;
  itinerary?: any[];
  inclusions?: string[];
  exclusions?: string[];
  highlights?: string[];
  accommodation_type?: string;
  difficulty_level?: string;
  group_size_max?: number;
}

export interface Review {
  id: number;
  reviewer_name: string;
  reviewer_country?: string;
  rating: number;
  comment: string;
  created_at: string;
  tour?: {
    id: number;
    title: string;
    slug: string;
  };
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  category?: string;
}
