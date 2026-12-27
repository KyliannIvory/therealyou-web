import { cache } from "react";
import axios from "axios";
import type { SalonDetails } from "@/types/salon";

function decodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

const fetchSalon = cache(async (slug: string): Promise<SalonDetails | null> => {
  const apiUrl = process.env.API_URL;
  if (!apiUrl) {
    throw new Error("API_URL is not defined");
  }

  try {
    const { data } = await axios.get<SalonDetails>(
      `${apiUrl}/api/v1/public/salons/${encodeURIComponent(slug)}`,
      { timeout: 5000 },
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status: number | undefined = error.response?.status;
      if (status === 400 || status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch salon: ${status ?? error.message}`);
    }
    throw error;
  }
});

export function getSalonBySlug(slug: string): Promise<SalonDetails | null> {
  return fetchSalon(decodeSlug(slug));
}
