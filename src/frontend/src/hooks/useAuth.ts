import { createContext, useContext, useEffect, useState } from "react";
import type { Session, User } from "../types";

const USERS_KEY = "sentinel_users";
const SESSION_KEY = "sentinel_session";

function hashPassword(email: string, password: string): string {
  return btoa(`${email}:${password}`);
}

function getUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as User[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export interface AuthState {
  session: Session | null;
  login: (
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  signup: (
    name: string,
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  logout: () => void;
  isAuthenticated: boolean;
}

export function createAuthState(): AuthState {
  let session: Session | null = null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    session = raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    session = null;
  }

  const login = (
    email: string,
    password: string,
  ): { success: boolean; error?: string } => {
    const users = getUsers();
    const hash = hashPassword(email, password);
    const user = users.find(
      (u) => u.email === email && u.passwordHash === hash,
    );
    if (!user) {
      return { success: false, error: "Invalid email or password." };
    }
    const s: Session = { email: user.email, name: user.name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    return { success: true };
  };

  const signup = (
    name: string,
    email: string,
    password: string,
  ): { success: boolean; error?: string } => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return {
        success: false,
        error: "An account with this email already exists.",
      };
    }
    if (password.length < 6) {
      return {
        success: false,
        error: "Password must be at least 6 characters.",
      };
    }
    const newUser: User = {
      name,
      email,
      passwordHash: hashPassword(email, password),
    };
    saveUsers([...users, newUser]);
    const s: Session = { email, name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    return { success: true };
  };

  const logout = (): void => {
    localStorage.removeItem(SESSION_KEY);
  };

  return {
    session,
    login,
    signup,
    logout,
    isAuthenticated: session !== null,
  };
}

export const AuthContext = createContext<{
  session: Session | null;
  login: (
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  signup: (
    name: string,
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  logout: () => void;
  isAuthenticated: boolean;
} | null>(null);

export function useAuthProvider() {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleStorage = () => {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        setSession(raw ? (JSON.parse(raw) as Session) : null);
      } catch {
        setSession(null);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = (
    email: string,
    password: string,
  ): { success: boolean; error?: string } => {
    const users = getUsers();
    const hash = hashPassword(email, password);
    const user = users.find(
      (u) => u.email === email && u.passwordHash === hash,
    );
    if (!user) {
      return { success: false, error: "Invalid email or password." };
    }
    const s: Session = { email: user.email, name: user.name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    setSession(s);
    return { success: true };
  };

  const signup = (
    name: string,
    email: string,
    password: string,
  ): { success: boolean; error?: string } => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return {
        success: false,
        error: "An account with this email already exists.",
      };
    }
    if (password.length < 6) {
      return {
        success: false,
        error: "Password must be at least 6 characters.",
      };
    }
    const newUser: User = {
      name,
      email,
      passwordHash: hashPassword(email, password),
    };
    saveUsers([...users, newUser]);
    const s: Session = { email, name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    setSession(s);
    return { success: true };
  };

  const logout = (): void => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
  };

  return { session, login, signup, logout, isAuthenticated: session !== null };
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthContext.Provider");
  return ctx;
}
