import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

function readStoredAuth() {
  try {
    const savedUser = localStorage.getItem('authUser');

    if (savedUser) {
      return {
        user: JSON.parse(savedUser),
      };
    }
  } catch (error) {
    console.error('Failed to restore auth session:', error);
  }

  return { user: null };
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => readStoredAuth());
  const user = auth.user;

  const login = (userData) => {
    setAuth({ user: userData });
    localStorage.setItem('authUser', JSON.stringify(userData));
  };

  const logout = () => {
    setAuth({ user: null });
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: Boolean(user) }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
