import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("solestyle_user")); }
    catch { return null; }
  });

  const saveSession = (data) => {
    localStorage.setItem("solestyle_token", data.token);
    localStorage.setItem("solestyle_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (email, password, isAdmin = false) => {
    const endpoint = isAdmin ? "/auth/admin-login" : "/auth/login";
    const { data } = await api.post(endpoint, { email, password });
    saveSession(data);
    return data.user;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    saveSession(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("solestyle_token");
    localStorage.removeItem("solestyle_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}
