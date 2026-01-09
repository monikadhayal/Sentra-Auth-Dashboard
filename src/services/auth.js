const TOKEN_KEY = "auth_token";

export const login = () => {
  localStorage.setItem(
    "auth_token",
    JSON.stringify({
      value: "mock-token",
      expires: Date.now() + 60 * 60 * 1000,
    })
  );
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  const data = JSON.parse(localStorage.getItem("auth_token"));
  return data && Date.now() < data.expires;
};
