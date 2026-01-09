const TOKEN_KEY = "auth_token";

export const login = () => {
  localStorage.setItem(TOKEN_KEY, "mock-token");
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  return Boolean(localStorage.getItem(TOKEN_KEY));
};
