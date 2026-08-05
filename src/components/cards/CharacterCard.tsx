import type { Character } from "../../types/character";

interface Props {
  character: Character;
  onClick: () => void;
}

const CharacterCard = ({ character, onClick }: Props) => {

  // Generate a consistent image based on character ID
  const imageId = character.name.replace(/\s+/g, "-");


  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      {/* {image} */}
      <div className="overflow-hidden">
        <img
          src={`https://picsum.photos/seed/${imageId}/500/500`}
          alt={character.name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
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