import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, { TOKEN_KEY, getErrorMessage, setUnauthorisedHandler } from '../api/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // If a token is saved, wait until the server confirms it.
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');

  const logout = useCallback((message = '') => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setLoadError('');
    setNotice(message);
  }, []);

  const restoreSession = useCallback(async () => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    setLoading(true);
    setLoadError('');
    try {
      const { data } = await api.get('/users/me');
      setUser(data.user);
    } catch (error) {
      // A rejected token is handled by logout. Anything else can be retried.
      if (error.response?.status !== 401) setLoadError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setUnauthorisedHandler(logout);
    restoreSession();
  }, [logout, restoreSession]);

  const startSession = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    setNotice('');
    setLoadError('');
    setUser(data.user);
  };

  const login = async (credentials) => {
    const { data } = await api.post('/users/login', credentials);
    startSession(data);
  };

  const register = async (details) => {
    const { data } = await api.post('/users/register', details);
    startSession(data);
  };

  const value = { user, loading, loadError, notice, login, register, logout, restoreSession };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
