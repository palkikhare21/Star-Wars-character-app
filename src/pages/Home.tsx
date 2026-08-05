import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import CharacterCard from "../components/cards/CharacterCard";
import type { Character } from "../types/character";
import CharacterModal from "../components/modal/CharacterModal";

const ITEMS_PER_PAGE = 12;

const Home = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const { data, isLoading, isError } = useCharacters();

  if (isLoading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <p className="text-lg font-medium text-gray-500">
          Loading characters...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-60 items-center justify-center">
        <p className="text-lg font-medium text-red-500">
          Failed to load characters.
        </p>
      </div>
    );
  }

  if (!data) return null;

  // Pagination
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentCharacters = data.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section
      id="characters"
      className="mx-auto max-w-7xl px-6 py-20"
    >
      {/* Heading */}
      <div className="mb-10">
        <h2 className="text-4xl font-bold text-gray-900">
          Characters
        </h2>

        <p className="mt-2 text-gray-600">
          Showing {currentCharacters.length} of {data.length} characters
        </p>
      </div>

      {/* Character Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {currentCharacters.map((character) => (
          <CharacterCard
            key={character.url}
            character={character}
            onClick={() => setSelectedCharacter(character)}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-12 flex items-center justify-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage((prev) => prev - 1)
          }
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Previous
        </button>

        <span className="px-4 font-medium">
          {currentPage} / {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() =>
            setCurrentPage((prev) => prev + 1)
          }
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Next
        </button>
      </div>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </section>
  );
};

export default Home;
