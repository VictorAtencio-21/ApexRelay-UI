import { API_URL } from "../constants";
import { Seasons } from "../types/seasons";

export const getSeasons = async (): Promise<Seasons[]> => {
  try {
    const response = await fetch(`${API_URL}/events/seasons`);
    if (!response.ok) {
      throw new Error(`Error fetching seasons: ${response.statusText}`);
    }

    const data = await response.json();
    return data.seasons;
  } catch (error) {
    console.error(error);
    return [];
  }
};
