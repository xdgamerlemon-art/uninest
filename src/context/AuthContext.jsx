import { createContext, useContext, useEffect, useState } from 'react';
import { useApp } from './AppContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data, upsertUser, notify, addActivity } = useApp();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('uninest-auth')) || JSON.parse(sessionStorage.getItem('uninest-auth')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!user) {
      localStorage.removeItem('uninest-auth');
      sessionStorage.removeItem('uninest-auth');
      return;
    }
    const storage = localStorage.getItem('uninest-auth') ? localStorage : sessionStorage;
    try { storage.setItem('uninest-auth', JSON.stringify(user)); } catch { /* no-op */ }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const freshUser = data.users.find((item) => item.id === user.id);
    if (!freshUser) {
      setUser(null);
      return;
    }
    if (JSON.stringify(freshUser) !== JSON.stringify(user)) setUser(freshUser);
  }, [data.users, user]);

  const login = (email, password, remember = true) => {
    const found = data.users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (!found) return { ok: false, message: 'We could not match that email and password. Try the demo account below.' };
    try {
      localStorage.removeItem('uninest-auth');
      sessionStorage.removeItem('uninest-auth');
      (remember ? localStorage : sessionStorage).setItem('uninest-auth', JSON.stringify(found));
    } catch { /* no-op */ }
    setUser(found);
    notify(`Welcome back, ${found.name.split(' ')[0]}!`);
    return { ok: true, user: found };
  };

  const register = (values) => {
    if (data.users.some((item) => item.email.toLowerCase() === values.email.toLowerCase())) {
      return { ok: false, message: 'An account with that email already exists.' };
    }
    const created = { id: `u-${Date.now()}`, name: values.name, email: values.email, password: values.password, role: 'student', createdAt: new Date().toISOString() };
    upsertUser(created);
    setUser(created);
    addActivity('New student joined', `${created.name} created an account.`);
    notify('Your UniNest account is ready!');
    return { ok: true, user: created };
  };

  const logout = () => { setUser(null); notify('You have been logged out.'); };
  const updateProfile = (patch) => {
    const updated = { ...user, ...patch };
    upsertUser(updated);
    setUser(updated);
  };

  return <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
