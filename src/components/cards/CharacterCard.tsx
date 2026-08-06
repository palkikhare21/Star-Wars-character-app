import { useState } from "react";
import type { Character } from "../../types/character";

interface Props {
  character: Character;
  onClick: () => void;
}

const CharacterCard = ({ character, onClick }: Props) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Get species ID from URL
  const speciesId = character.species.length > 0 
    ? character.species[0].split("/").filter(Boolean).pop() 
    : "human"; // default to human style if no species

  let speciesName = "Human";
  let cardColorClass = "border-blue-200 bg-blue-50/30";
  let badgeColorClass = "bg-blue-100 text-blue-700";

  switch (speciesId) {
    case "2":
      speciesName = "Droid";
      cardColorClass = "border-gray-300 bg-gray-50/50";
      badgeColorClass = "bg-gray-200 text-gray-700";
      break;
    case "3":
      speciesName = "Wookiee";
      cardColorClass = "border-amber-200 bg-amber-50/30";
      badgeColorClass = "bg-amber-100 text-amber-700";
      break;
    case "4":
      speciesName = "Rodian";
      cardColorClass = "border-emerald-200 bg-emerald-50/30";
      badgeColorClass = "bg-emerald-100 text-emerald-700";
      break;
    case "5":
      speciesName = "Hutt";
      cardColorClass = "border-orange-200 bg-orange-50/30";
      badgeColorClass = "bg-orange-100 text-orange-700";
      break;
    case "1":
    default:
      speciesName = character.species.length === 0 ? "Unknown" : "Alien";
      if (character.species.length > 0 && speciesId !== "1") {
        cardColorClass = "border-purple-200 bg-purple-50/30";
        badgeColorClass = "bg-purple-100 text-purple-700";
      }
      if (speciesId === "1") speciesName = "Human";
      break;
  }

  // Generate a consistent image based on character ID
  const imageId = character.name.replace(/\s+/g, "-");


  return (
    <div 
      onClick={onClick}
      className={`group cursor-pointer overflow-hidden rounded-2xl border ${cardColorClass} shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
    >
      {/* {image} */}
      <div className="relative overflow-hidden h-64 bg-gray-100">
        {!isImageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            {/* Sleek CSS3 Spinner */}
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-800" />
          </div>
        )}
        <img
          src={`https://picsum.photos/seed/${imageId}/500/500`}
          alt={character.name}
          onLoad={() => setIsImageLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
            isImageLoaded ? "opacity-100 blur-0" : "opacity-0 blur-md"
          }`}
        />
      </div>

      {/* {content} */} 
      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            {character.name}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {character.gender.toUpperCase()}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-100 p-4">
            <p className="text-gray-500">Height</p>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {character.height === "unknown"
                ? "Unknown"
                : `${character.height} cm`}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-100 p-4">
            <p className="text-gray-500">Mass</p>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {character.mass === "unknown"
                ? "Unknown"
                : `${character.mass} kg`}
            </p>
          </div>
        </div>

        {/* Birth Year */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700">
            {character.birth_year}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColorClass}`}>
            {speciesName}
          </span>
          <button
            className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
    
  );
};

export default CharacterCard;