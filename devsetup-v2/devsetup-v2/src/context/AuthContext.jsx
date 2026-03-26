/**
 * src/context/AuthContext.jsx
 * ─────────────────────────────────────────────────────
 * Global auth state. Listens for the 'ds:unauthorized' event fired by the
 * axios interceptor so that any expired/revoked token triggers a clean logout
 * from anywhere in the app — without prop drilling.
 */
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
} from 'react';

import {
  authService,
  getToken,
  setToken,
  clearAuth,
  getStoredUser,
  storeUser,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setTok] = useState(() => getToken());
  const [loading, setLoading] = useState(true);

  // ── Initial load ─────────────────────────────────────
  useEffect(() => {
    try {
      const stored = getStoredUser();
      const tok = getToken();

      if (stored && tok) {
        setUser(stored);
        setTok(tok);
      }
    } catch {
      setUser(null);
      setTok(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Listen for global logout (401) ───────────────────
  useEffect(() => {
    const handle = () => {
      setUser(null);
      setTok(null);
    };

    window.addEventListener('ds:unauthorized', handle);
    return () => window.removeEventListener('ds:unauthorized', handle);
  }, []);

  // ── Auth actions ─────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const res = await authService.login({ email, password });

    // ✅ FIX: support both response formats safely
    const data = res.data?.data || res.data;

    const t = data?.token;
    const u = data?.user;

    if (!t || !u) {
      throw new Error("Invalid login response");
    }

    setToken(t);
    storeUser(u);
    setTok(t);
    setUser(u);

    return u;
  }, []);

  const signup = useCallback(async (name, email, password) => {
    const res = await authService.signup({ name, email, password });

    // ✅ FIX: support both response formats safely
    const data = res.data?.data || res.data;

    const t = data?.token;
    const u = data?.user;

    if (!t || !u) {
      throw new Error("Invalid signup response");
    }

    setToken(t);
    storeUser(u);
    setTok(t);
    setUser(u);

    return u;
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setTok(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};