export type Destination = {
  id: string;
  destination: string;
  description: string;
  heroImage: string;
  createdAt?: string;
};

export type HotelRoom = {
  roomImage: string;
  roomName: string;
  features: string[];
  price: string;
  discount?: string;
};

export type Hotel = {
  id: string;
  hotelName: string;
  description: string;
  image: string;
  address: string;
  /** Preserved MockAPI field name (typo in API). */
  phoneNunber: string;
  featuresHotel: string[];
  roomsList: HotelRoom[];
  createdAt?: string;
};
