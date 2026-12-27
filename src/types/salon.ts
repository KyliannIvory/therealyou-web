export type SalonDetails = {
  id: string;
  name: string;
  description: string;
  phone: string;
  address: Address;
  offerings: Offering[];
  slug: string;
};

export type Address = {
  city: string;
  municipality: string;
  neighborhood: string;
  locationMarker: string;
};

export type Offering = {
  id: string;
  name: string;
  category: Category;
  durationInMinutes: number;
  priceXof: number;
};

export type Category = "BRAIDS" | "BARBER" | "LOCKS" | "HAIR_CARE" | "WIGS_WEAVES";
