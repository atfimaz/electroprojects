import { createContext, useContext, useMemo, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { user, loading, setUser } = useAuth();
  const value = useMemo(() => ({ user, loading, setUser }), [user, loading, setUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}
