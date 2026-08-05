import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import type { Character } from "../types/character";

const fetchCharacters = async (): Promise<Character[]> => {
  const { data } = await api.get<Character[]>("/people");

  return data;
};

export const useCharacters = () => {
  return useQuery({
    queryKey: ["characters"],
    queryFn: fetchCharacters,
  });
};