import {
  createContext,
  useContext,
  useState,
} from "react";
import type { ReactNode } from "react";
import * as auth from "./fakeAuth";

interface AuthContextType {
  loggedIn: boolean;
  login: (u: string, p: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>(null!);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [loggedIn, setLoggedIn] = useState(
    auth.isAuthenticated()
  );

  const handleLogin = (
    username: string,
    password: string
  ) => {
    const success = auth.login(username, password);

    setLoggedIn(success);

    return success;
  };

  const handleLogout = () => {
    auth.logout();
    setLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        loggedIn,
        login: handleLogin,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);