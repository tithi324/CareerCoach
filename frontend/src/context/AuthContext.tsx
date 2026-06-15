import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Client-side auth.
 *
 * The FastAPI backend does not yet expose /auth endpoints (the User model
 * exists in models.py but no router is wired up). To keep the product flow
 * complete, we persist a lightweight session in localStorage. When a real
 * auth API lands, swap the bodies of `login`/`signup` for fetch() calls.
 */

export interface User {
  name: string;
  email: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const STORAGE_KEY = "careercoach_user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStored(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStored());

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      async login(email) {
        // Simulated auth — accepts any credentials, derives a display name.
        const name = email.split("@")[0].replace(/[._-]/g, " ") || "Developer";
        setUser({ name: name.replace(/\b\w/g, (c) => c.toUpperCase()), email });
      },
      async signup(name, email) {
        setUser({ name, email });
      },
      logout() {
        setUser(null);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
