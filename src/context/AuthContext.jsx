import { createContext, useContext, useEffect, useState } from 'react';
import { useApp } from './AppContext';

const AuthContext = createContext(null);
const SESSION_KEY = 'uninest-auth';

function readSession() {
  try {
    const saved = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function removeSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage may be blocked by the browser.
  }

  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage may be blocked by the browser.
  }
}

export function AuthProvider({ children }) {
  const { data, upsertUser, notify, addActivity } = useApp();
  const [sessionUser, setSessionUser] = useState(readSession);

  const user = sessionUser
    ? data.users.find(candidate => candidate.id === sessionUser.id) || null
    : null;

  useEffect(() => {
    if (!user) {
      removeSession();
      return;
    }

    try {
      const rememberThisSession = Boolean(localStorage.getItem(SESSION_KEY));
      const storage = rememberThisSession ? localStorage : sessionStorage;
      storage.setItem(SESSION_KEY, JSON.stringify(user));

      if (rememberThisSession) sessionStorage.removeItem(SESSION_KEY);
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      // Keep the authenticated state in memory if storage is unavailable.
    }
  }, [user]);

  function login(email, password, remember = true) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const matchedUser = data.users.find(candidate =>
      String(candidate.email || '').toLowerCase() === normalizedEmail
      && candidate.password === password
    );

    if (!matchedUser) {
      return {
        ok: false,
        message: 'We could not match that email and password. Try the demo account below.'
      };
    }

    removeSession();

    try {
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem(SESSION_KEY, JSON.stringify(matchedUser));
    } catch {
      // Authentication can continue in memory.
    }

    setSessionUser(matchedUser);
    notify(`Welcome back, ${matchedUser.name.split(' ')[0]}!`);
    return { ok: true, user: matchedUser };
  }

  function register(registration) {
    const name = String(registration.name || '').trim();
    const email = String(registration.email || '').trim();
    const password = String(registration.password || '');

    if (!name || !email || !password) {
      return { ok: false, message: 'Please complete all required fields.' };
    }

    const normalizedEmail = email.toLowerCase();
    const emailIsTaken = data.users.some(candidate =>
      String(candidate.email || '').toLowerCase() === normalizedEmail
    );

    if (emailIsTaken) {
      return { ok: false, message: 'An account with that email already exists.' };
    }

    const createdUser = {
      id: `u-${Date.now()}`,
      name,
      email,
      password,
      role: 'student',
      createdAt: new Date().toISOString()
    };

    upsertUser(createdUser);
    setSessionUser(createdUser);

    removeSession();
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(createdUser));
    } catch {
      // Authentication can continue in memory.
    }

    addActivity('New student joined', `${createdUser.name} created an account.`);
    notify('Your UniNest account is ready!');
    return { ok: true, user: createdUser };
  }

  function logout() {
    removeSession();
    setSessionUser(null);
    notify('You have been logged out.');
  }

  function updateProfile(patch) {
    if (!user) return { ok: false, message: 'You must be logged in.' };

    const nextPatch = { ...patch };

    if (typeof nextPatch.name === 'string') {
      nextPatch.name = nextPatch.name.trim();
      if (!nextPatch.name) return { ok: false, message: 'Name cannot be empty.' };
    }

    if (typeof nextPatch.email === 'string') {
      nextPatch.email = nextPatch.email.trim();
      if (!nextPatch.email) return { ok: false, message: 'Email cannot be empty.' };

      const normalizedEmail = nextPatch.email.toLowerCase();
      const emailIsTaken = data.users.some(candidate =>
        candidate.id !== user.id
        && String(candidate.email || '').toLowerCase() === normalizedEmail
      );

      if (emailIsTaken) {
        return { ok: false, message: 'An account with that email already exists.' };
      }
    }

    const updatedUser = { ...user, ...nextPatch };
    upsertUser(updatedUser);
    setSessionUser(updatedUser);
    return { ok: true, user: updatedUser };
  }

  const contextValue = { user, login, register, logout, updateProfile };
  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
