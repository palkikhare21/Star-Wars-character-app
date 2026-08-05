import { FaGithub, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div>
          <h1 className="text-lg font-bold text-gray-800">
            StarWars
          </h1>

          <p className="text-xs text-gray-500">
            Character Explorer
          </p>
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <button className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600">
            <FaSearch size={15} />
            Search
          </button>

          <a
            href="https://github.com/palkikhare21/Star-Wars-character-app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
          >
            <FaGithub size={16} />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

