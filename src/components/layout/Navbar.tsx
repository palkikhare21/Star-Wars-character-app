import { useState } from "react";
import { FaGithub, FaSearch, FaUser } from "react-icons/fa";
import { useAuth } from "../../auth/AuthContext";
import LoginModal from "../modal/LoginModal";

const Navbar = () => {
  const { loggedIn, logout } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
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
          <nav className="flex items-center gap-4 sm:gap-6">
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600">
              <FaSearch size={15} />
              <span className="hidden sm:inline">Search</span>
            </button>

            <a
              href="https://github.com/palkikhare21/Star-Wars-character-app"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
            >
              <FaGithub size={16} />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            {/* Auth Buttons */}
            {loggedIn ? (
              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 sm:px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
              >
                <FaUser size={14} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 sm:px-4 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <FaUser size={14} />
                <span className="hidden sm:inline">Login</span>
              </button>
            )}
          </nav>
        </div>
      </header>

      {isLoginModalOpen && (
        <LoginModal onClose={() => setIsLoginModalOpen(false)} />
      )}
    </>
  );
};

export default Navbar;

