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
  let cardColorClass = "border-blue-900/50 bg-blue-900/10";
  let badgeColorClass = "bg-blue-900/40 text-blue-300";

  switch (speciesId) {
    case "2":
      speciesName = "Droid";
      cardColorClass = "border-slate-700 bg-slate-800/40";
      badgeColorClass = "bg-slate-700 text-slate-300";
      break;
    case "3":
      speciesName = "Wookiee";
      cardColorClass = "border-amber-900/50 bg-amber-900/10";
      badgeColorClass = "bg-amber-900/40 text-amber-300";
      break;
    case "4":
      speciesName = "Rodian";
      cardColorClass = "border-emerald-900/50 bg-emerald-900/10";
      badgeColorClass = "bg-emerald-900/40 text-emerald-300";
      break;
    case "5":
      speciesName = "Hutt";
      cardColorClass = "border-orange-900/50 bg-orange-900/10";
      badgeColorClass = "bg-orange-900/40 text-orange-300";
      break;
    case "1":
    default:
      speciesName = character.species.length === 0 ? "Unknown" : "Alien";
      if (character.species.length > 0 && speciesId !== "1") {
        cardColorClass = "border-purple-900/50 bg-purple-900/10";
        badgeColorClass = "bg-purple-900/40 text-purple-300";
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
      <div className="relative overflow-hidden h-64 bg-slate-800">
        {!isImageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
            {/* Sleek CSS3 Spinner */}
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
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
          <h3 className="text-2xl font-bold text-white">
            {character.name}
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            {character.gender.toUpperCase()}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex flex-col items-center justify-center rounded-xl bg-slate-800/50 p-4 border border-slate-700/50">
            <p className="text-slate-400">Height</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {character.height === "unknown"
                ? "Unknown"
                : `${character.height} cm`}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl bg-slate-800/50 p-4 border border-slate-700/50">
            <p className="text-slate-400">Mass</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {character.mass === "unknown"
                ? "Unknown"
                : `${character.mass} kg`}
            </p>
          </div>
        </div>

        {/* Birth Year */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-800 border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300">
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