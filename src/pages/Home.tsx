import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import Loading from "../components/states/Loading";
import CharacterCard from "../components/cards/CharacterCard";
import type { Character } from "../types/character";
import CharacterModal from "../components/modal/CharacterModal";

const ITEMS_PER_PAGE = 12;

const Home = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useCharacters();

  if (isLoading) {
    return <Loading />;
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
  const filteredCharacters = data.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentCharacters = filteredCharacters.slice(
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
        <h2 className="text-4xl font-bold text-white">
          Characters
        </h2>

        <p className="mt-2 text-slate-400">
          Showing {currentCharacters.length} of {data.length} characters
        </p>
      </div>

      <input
        type="text"
        placeholder="Search characters..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1); // Reset page on search
        }}
        className="mb-10 w-full rounded-xl border border-slate-700 bg-slate-900/50 p-4 text-white focus:border-blue-500 focus:bg-slate-800 outline-none placeholder:text-slate-500"
      />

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
