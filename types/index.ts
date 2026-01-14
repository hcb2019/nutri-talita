export interface Profile {
  title?: string;
  crn?: string;
  bio?: string;
  whatsapp?: string; // fallback from data.ts structure
  instagram?: string; // fallback from data.ts structure
  social?: {
    whatsapp?: string;
    instagram?: string;
  };
}

export interface Coupon {
  _id?: string;
  id?: string;
  brand: string; // Brand name (e.g. "Ocean Drop")
  code: string;
  discount?: string;
  description?: string;
  link?: string;
  color?: string;
}
