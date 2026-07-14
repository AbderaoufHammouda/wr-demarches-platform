import { createContext, useContext, useState, type ReactNode } from "react";

export type UserRole = "user" | "admin";

export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  avatar?: string;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (firstName: string, lastName: string, email: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

// ─── Demo users ────────────────────────────────────────────────────────────
const DEMO_ADMIN: AuthUser = {
  id: "admin-1",
  firstName: "Admin",
  lastName: "WR",
  email: "admin@wrdemarche.com",
  role: "admin",
};

function makeUser(email: string, firstName: string, lastName: string): AuthUser {
  return {
    id: `user-${Math.random().toString(36).slice(2, 8)}`,
    firstName,
    lastName,
    email,
    role: email === "admin@wrdemarche.com" ? "admin" : "user",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 1000));
    if (email === DEMO_ADMIN.email) {
      setUser(DEMO_ADMIN);
    } else {
      // Extract name from email for demo
      const name = email.split("@")[0];
      setUser(makeUser(email, name.charAt(0).toUpperCase() + name.slice(1), ""));
    }
  };

  const signup = async (firstName: string, lastName: string, email: string) => {
    await new Promise((r) => setTimeout(r, 1000));
    setUser(makeUser(email, firstName, lastName));
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
