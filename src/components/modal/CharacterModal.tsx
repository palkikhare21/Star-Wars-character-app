import type { Character } from "../../types/character";
import { format } from "date-fns";
import { useHomeworld } from "../../hooks/useHomeworld";


interface CharacterModalProps {
  character: Character;
  onClose: () => void;
}

const CharacterModal = ({ character, onClose }: CharacterModalProps) => {
  const { data: planet, isLoading } = useHomeworld(character.homeworld);

  return (

    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl m-4 rounded-3xl bg-slate-900 border border-slate-700 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto text-slate-200"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">
            {character.name}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl text-slate-500 hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div>
            <p className="text-slate-400">Height</p>
            <p>{Number(character.height) / 100} m</p>
          </div>

          <div>
            <p className="text-slate-400">Mass</p>
            <p>{character.mass} kg</p>
          </div>

          <div>
            <p className="text-slate-400">Birth Year</p>
            <p>{character.birth_year}</p>
          </div>

          <div>
            <p className="text-slate-400">Films</p>
            <p>{character.films.length}</p>
          </div>

          <div>
            <p className="text-slate-400">Created</p>
            <p>
              {format(
                new Date(character.created),
                "dd-MM-yyyy"
              )}
            </p>
          </div>
        </div>
        <hr className="my-8 border-slate-800" />

<h3 className="mb-5 text-xl font-semibold text-white">
    Homeworld
</h3>

{isLoading ? (
    <p className="text-slate-400">Loading planet...</p>
) : (
    <div className="grid grid-cols-2 gap-4 sm:gap-6">

        <div>
            <p className="text-slate-400">
                Planet
            </p>

            <p>{planet?.name}</p>
        </div>

        <div>
            <p className="text-slate-400">
                Terrain
            </p>

            <p>{planet?.terrain}</p>
        </div>

        <div>
            <p className="text-slate-400">
                Climate
            </p>

            <p>{planet?.climate}</p>
        </div>

        <div>
            <p className="text-slate-400">
                Residents
            </p>

            <p>{planet?.residents.length}</p>
        </div>

    </div>
)}
      </div>
    </div>
  );
};

export default CharacterModal;