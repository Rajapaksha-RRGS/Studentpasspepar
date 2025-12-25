import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();
export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem("pp_token") || null
  );
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      api.setAuthToken(token);
      api
        .me()
        .then((res) => setUser(res.data.user))
        .catch(() => setUser(null));
    } else {
      api.setAuthToken(null);
      setUser(null);
    }
  }, [token]);

  async function login(credentials) {
    const res = await api.login(credentials);
    const t = res.data.token;
    localStorage.setItem("pp_token", t);
    setToken(t);
    return res;
  }

  function logout() {
    localStorage.removeItem("pp_token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
