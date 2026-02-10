import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Mock mode - set to true for testing without backend
const MOCK_MODE = false;

// Test user credentials
const TEST_USER = {
  _id: "test123",
  name: "Test User",
  email: "test@test.com",
  password: "test123",
  role: "student",
  enrolledCourses: [],
};

// Admin user credentials
const ADMIN_USER = {
  _id: "admin123",
  name: "Alex Johnson",
  email: "admin@skillnest.com",
  password: "admin123",
  role: "admin",
  enrolledCourses: [],
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (token && savedUser) {
      if (MOCK_MODE) {
        setUser(JSON.parse(savedUser));
        setLoading(false);
      } else {
        fetchUser(token);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async (token) => {
    try {
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    if (MOCK_MODE) {
      // Check for admin credentials
      if (email === "admin@skillnest.com" && password === "admin123") {
        localStorage.setItem("token", "admin-token-12345");
        localStorage.setItem("user", JSON.stringify(ADMIN_USER));
        setUser(ADMIN_USER);
        return ADMIN_USER;
      }

      // Mock login - accept test credentials or any email
      if (email === "test@test.com" && password === "test123") {
        localStorage.setItem("token", "mock-token-12345");
        localStorage.setItem("user", JSON.stringify(TEST_USER));
        setUser(TEST_USER);
        return TEST_USER;
      } else if (email && password) {
        // Accept any credentials in mock mode (as student)
        const mockUser = { ...TEST_USER, email, name: email.split("@")[0] };
        localStorage.setItem("token", "mock-token-12345");
        localStorage.setItem("user", JSON.stringify(mockUser));
        setUser(mockUser);
        return mockUser;
      } else {
        throw {
          response: { data: { message: "Please enter email and password" } },
        };
      }
    }

    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data));
    setUser(response.data);
    return response.data;
  };

  const register = async (name, email, password) => {
    if (MOCK_MODE) {
      const mockUser = { ...TEST_USER, name, email };
      localStorage.setItem("token", "mock-token-12345");
      localStorage.setItem("user", JSON.stringify(mockUser));
      setUser(mockUser);
      return mockUser;
    }

    const response = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
    });
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data));
    setUser(response.data);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, MOCK_MODE }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
