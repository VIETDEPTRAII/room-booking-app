'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { authenticateUser, saveSession, loadSession, clearSession } from '../lib/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = loadSession();
    if (session) setCurrentUser(session);
    setIsLoading(false);
  }, []);

  function login(email, password) {
    const result = authenticateUser(email, password);
    if (result.success) {
      saveSession(result.user);
      setCurrentUser(result.user);
    }
    return result;
  }

  function logout() {
    clearSession();
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
