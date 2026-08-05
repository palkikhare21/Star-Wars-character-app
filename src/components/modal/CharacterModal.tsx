import type { Character } from "../../types/character";
import { format } from "date-fns";

interface CharacterModalProps {
  character: Character;
  onClose: () => void;
}

const CharacterModal = ({ character, onClose }: CharacterModalProps) => {

    return(

         <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            {character.name}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl text-gray-400 hover:text-black"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500">Height</p>
            <p>{Number(character.height) / 100} m</p>
          </div>

          <div>
            <p className="text-gray-500">Mass</p>
            <p>{character.mass} kg</p>
          </div>

          <div>
            <p className="text-gray-500">Birth Year</p>
            <p>{character.birth_year}</p>
          </div>

          <div>
            <p className="text-gray-500">Films</p>
            <p>{character.films.length}</p>
          </div>

          <div>
            <p className="text-gray-500">Created</p>
            <p>
              {format(
                new Date(character.created),
                "dd-MM-yyyy"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterModal;