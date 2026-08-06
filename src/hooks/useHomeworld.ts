import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Planet {
  name: string;
  terrain: string;
  climate: string;
  residents: string[];
}

const fetchPlanet = async (url: string): Promise<Planet> => {
  const { data } = await axios.get(url);
  return data;
};

export const useHomeworld = (url: string) => {
  return useQuery({
    queryKey: ["planet", url],
    queryFn: () => fetchPlanet(url),
    enabled: !!url,
  });
};