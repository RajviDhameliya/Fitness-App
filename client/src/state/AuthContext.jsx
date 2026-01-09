import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const api = useMemo(() => {
    const instance = axios.create({ baseURL: apiBaseUrl });
    instance.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
    return instance;
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  };

  const loadProfile = async () => {
    if (!token) return;
    try {
      const res = await api.get("/api/profile");
      setUser(res.data);
    } catch (error) {
      setStatus("Session expired. Please log in again.");
      logout();
    }
  };

  useEffect(() => {
    loadProfile();
  }, [token]);

  const login = async (payload) => {
    setLoading(true);
    setStatus("");
    try {
      const res = await api.post("/api/auth/login", payload);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setStatus("Welcome back! Your dashboard is ready.");
      return true;
    } catch (error) {
      setStatus("Authentication failed. Check your details.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    setStatus("");
    try {
      const res = await api.post("/api/auth/register", payload);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setStatus("Account created. Welcome to your coach.");
      return true;
    } catch (error) {
      setStatus("Account creation failed. Try a different email.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const isProfileComplete = Boolean(user?.onboardingCompleted);

  return (
    <AuthContext.Provider
      value={{
        api,
        token,
        user,
        setUser,
        status,
        setStatus,
        loading,
        login,
        register,
        logout,
        loadProfile,
        isProfileComplete,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
