import {
  DESTINATIONS_PATH,
  HOTELS_PATH,
  MOCKAPI_BASE_URL,
  REVALIDATE_SECONDS,
} from "@/lib/constants";
import type { Destination, Hotel } from "@/lib/types";

const defaultFetchOptions: RequestInit = {
  next: { revalidate: REVALIDATE_SECONDS },
};

const fetchJson = async <T>(path: string): Promise<T> => {
  const response = await fetch(
    `${MOCKAPI_BASE_URL}${path}`,
    defaultFetchOptions,
  );

  if (!response.ok) {
    throw new Error(`MockAPI request failed: ${path} (${response.status})`);
  }

  return response.json() as Promise<T>;
};

export const getDestinations = (): Promise<Destination[]> =>
  fetchJson<Destination[]>(DESTINATIONS_PATH);

export const getDestinationById = (id: string): Promise<Destination> =>
  fetchJson<Destination>(`${DESTINATIONS_PATH}/${id}`);

export const getHotelById = (id: string): Promise<Hotel> =>
  fetchJson<Hotel>(`${HOTELS_PATH}/${id}`);
