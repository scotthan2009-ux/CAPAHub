"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type UserRole = "admin" | "user";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  switchRole: () => void;
}

const MOCK_USERS: User[] = [
  { id: "u1", name: "张明", email: "zhangming@eci.com", role: "admin" },
  { id: "u2", name: "李华", email: "lihua@eci.com", role: "user" },
  { id: "u3", name: "王芳", email: "wangfang@eci.com", role: "user" },
  { id: "u4", name: "陈伟", email: "chenwei@eci.com", role: "user" },
  { id: "u5", name: "赵丽", email: "zhaoli@eci.com", role: "user" },
  { id: "u6", name: "刘强", email: "liuqiang@eci.com", role: "user" },
  { id: "u7", name: "孙婷", email: "sunting@eci.com", role: "user" },
  { id: "u8", name: "周杰", email: "zhoujie@eci.com", role: "admin" },
];

const AUTH_STORAGE_KEY = "capahub-auth";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount; stay null if nothing stored
  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        // corrupted data – stay logged out
      }
    }
    setLoading(false);
  }, []);

  // Persist user to localStorage on change
  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const login = (email: string, _password: string): boolean => {
    const found = MOCK_USERS.find((u) => u.email === email);
    if (found) {
      setUser({ ...found });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = () => {
    if (!user) return;
    setUser({
      ...user,
      role: user.role === "admin" ? "user" : "admin",
    });
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export { AuthProvider, useAuth, MOCK_USERS };
export type { User, UserRole, AuthContextType };
