export type RoomType =
  | "Living & Dining"
  | "Modular Kitchen"
  | "Bedroom"
  | "Balcony"
  | "Commercial"
  | "Full Home";

export type ImageType = "3d_design" | "completed_work";

export type EnquiryStatus = "new" | "contacted" | "closed";

export interface ProjectImage {
  id: string;
  project_id: string;
  storage_path: string;
  alt_text: string;
  image_type: ImageType;
  sort_order: number;
  width?: number;
  height?: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  room_type: RoomType;
  location_area: string;
  scope: string;
  materials: string[];
  timeline: string;
  summary: string;
  featured: boolean;
  published: boolean;
  images: ProjectImage[];
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  highlights: string[];
  sort_order: number;
  published: boolean;
}

export interface Testimonial {
  id: string;
  client_display_name: string;
  quote: string;
  project_id: string | null;
  project_label?: string;
  rating: number;
  location_area: string;
  consent: boolean;
  published: boolean;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  created_at: string;
}
