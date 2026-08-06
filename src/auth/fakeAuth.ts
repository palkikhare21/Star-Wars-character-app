const TOKEN_KEY = "techstax-token";

export const login = (
  username: string,
  password: string
) => {
  if (username === "demo" && password === "demo123") {
    localStorage.setItem(TOKEN_KEY, "fake-jwt-token");
    return true;
  }

  return false;
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  return !!localStorage.getItem(TOKEN_KEY);
};