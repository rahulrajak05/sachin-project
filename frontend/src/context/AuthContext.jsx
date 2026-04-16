import { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      const stored = localStorage.getItem('auth');
      return stored ? JSON.parse(stored) : null;
    } catch {
      localStorage.removeItem('auth');
      return null;
    }
  });

  // Local auth is read synchronously during initialization,
  // so there is no async bootstrap phase to keep in loading state.
  const [loading] = useState(false);

  useEffect(() => {
    if (auth) {
      localStorage.setItem('auth', JSON.stringify(auth));
    } else {
      localStorage.removeItem('auth');
    }
  }, [auth]);

  const login = async (identifier, password) => {
    const response = await authService.login(identifier, password);
    const { accessToken, refreshToken, user } = response.data;
    setAuth({ accessToken, refreshToken, user });
    return response.data;
  };

  const logout = () => {
    setAuth(null);
  };

  const updateUser = (user) => {
    if (auth) {
      setAuth({ ...auth, user });
    }
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
