import { createContext, useContext, useEffect, useState } from 'react';
import { initialData } from '../data/initialData';

export const AppContext = createContext(null);
const STORAGE_KEY = 'uninest-data-v1';

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(initialData);
  } catch {
    return structuredClone(initialData);
  }
}

export function AppProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // The in-memory demo remains usable if browser storage is unavailable.
    }
  }, [data]);

  const notify = (message, severity = 'success') => setToast({ open: true, message, severity });
  const closeToast = () => setToast((value) => ({ ...value, open: false }));
  const addActivity = (action, description) => setData((old) => ({
    ...old,
    activities: [{ id: `a-${Date.now()}`, action, description, createdAt: new Date().toISOString() }, ...old.activities].slice(0, 30),
  }));
  const resetData = () => {
    setData(structuredClone(initialData));
    notify('Demo data has been restored.');
  };

  const actions = {
    setData,
    notify,
    addActivity,
    resetData,
    upsertUser: (user) => setData((old) => {
      const exists = old.users.some((item) => item.id === user.id);
      return { ...old, users: exists ? old.users.map((item) => item.id === user.id ? user : item) : [...old.users, user] };
    }),
    deleteUser: (id) => setData((old) => ({
      ...old,
      users: old.users.filter((item) => item.id !== id),
      messages: old.messages.filter((item) => item.userId !== id),
      reviews: old.reviews.filter((item) => item.userId !== id),
    })),
    upsertService: (service) => setData((old) => {
      const exists = old.services.some((item) => item.id === service.id);
      return { ...old, services: exists ? old.services.map((item) => item.id === service.id ? service : item) : [service, ...old.services] };
    }),
    deleteService: (id) => setData((old) => ({ ...old, services: old.services.filter((item) => item.id !== id) })),
    upsertCategory: (category) => setData((old) => {
      const exists = old.categories.some((item) => item.id === category.id);
      return { ...old, categories: exists ? old.categories.map((item) => item.id === category.id ? category : item) : [...old.categories, category] };
    }),
    deleteCategory: (id) => setData((old) => ({ ...old, categories: old.categories.filter((item) => item.id !== id) })),
    addMessage: (message) => setData((old) => ({ ...old, messages: [message, ...old.messages] })),
    updateMessage: (id, patch) => setData((old) => ({ ...old, messages: old.messages.map((item) => item.id === id ? { ...item, ...patch } : item) })),
    addReview: (review) => setData((old) => ({ ...old, reviews: [review, ...old.reviews] })),
    updateReview: (id, patch) => setData((old) => ({ ...old, reviews: old.reviews.map((item) => item.id === id ? { ...item, ...patch } : item) })),
    deleteReview: (id) => setData((old) => ({ ...old, reviews: old.reviews.filter((item) => item.id !== id) })),
    toggleFavorite: (serviceId) => setData((old) => {
      const favorites = old.favorites || [];
      return { ...old, favorites: favorites.includes(serviceId) ? favorites.filter((id) => id !== serviceId) : [...favorites, serviceId] };
    }),
  };

  return <AppContext.Provider value={{ data, toast, closeToast, ...actions }}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
