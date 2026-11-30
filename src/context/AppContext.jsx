import { createContext, useContext, useEffect, useState } from "react";
import { initialData } from "../data/initialData";

export const AppContext = createContext(null);
const STORAGE_KEY = "uninest-data-v1";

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
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      
    }
  }, [data]);

  const notify = (message, severity = "success") =>
    setToast({ open: true, message, severity });

  const closeToast = () =>
    setToast((oldToast) => ({
      ...oldToast,
      open: false,
    }));

  const addActivity = (action, description) =>
    setData((old) => ({
      ...old,
      activities: [
        {
          id: `a-${Date.now()}`,
          action,
          description,
          createdAt: new Date().toISOString(),
        },
        ...old.activities,
      ].slice(0, 30),
    }));

  const resetData = () => {
    setData(structuredClone(initialData));
    notify("Demo data has been restored.");
  };

  const actions = {
    setData,
    notify,
    addActivity,
    resetData,

    upsertUser: (user) =>
      setData((old) => {
        let users = [...old.users];
        const index = users.findIndex((item) => item.id === user.id);

        if (index >= 0) {
          users[index] = user;
        } else {
          users = [...users, user];
        }

        return { ...old, users };
      }),

    deleteUser: (id) =>
      setData((old) => {
        return {
          ...old,
          users: old.users.filter((item) => item.id !== id),
          messages: old.messages.filter((item) => item.userId !== id),
          reviews: old.reviews.filter((item) => item.userId !== id),
        };
      }),

    upsertService: (service) =>
      setData((old) => {
        let services = [...old.services];
        const index = services.findIndex((item) => item.id === service.id);

        if (index >= 0) {
          services[index] = service;
        } else {
          services = [service, ...services];
        }

        return { ...old, services };
      }),

    deleteService: (id) =>
      setData((old) => ({
        ...old,
        services: old.services.filter((item) => item.id !== id),
      })),

    upsertCategory: (category) =>
      setData((old) => {
        let categories = [...old.categories];
        const index = categories.findIndex((item) => item.id === category.id);

        if (index >= 0) {
          categories[index] = category;
        } else {
          categories = [...categories, category];
        }

        return { ...old, categories };
      }),

    deleteCategory: (id) =>
      setData((old) => ({
        ...old,
        categories: old.categories.filter((item) => item.id !== id),
      })),

    addMessage: (message) =>
      setData((old) => ({
        ...old,
        messages: [message, ...old.messages],
      })),

    updateMessage: (id, patch) =>
      setData((old) => ({
        ...old,
        messages: old.messages.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      })),

    addReview: (review) =>
      setData((old) => ({
        ...old,
        reviews: [review, ...old.reviews],
      })),

    updateReview: (id, patch) =>
      setData((old) => ({
        ...old,
        reviews: old.reviews.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      })),

    deleteReview: (id) =>
      setData((old) => ({
        ...old,
        reviews: old.reviews.filter((item) => item.id !== id),
      })),

    toggleFavorite: (serviceId) =>
      setData((old) => {
        const favorites = old.favorites || [];
        let newFavorites = [];

        if (favorites.includes(serviceId)) {
          newFavorites = favorites.filter((id) => id !== serviceId);
        } else {
          newFavorites = [...favorites, serviceId];
        }

        return { ...old, favorites: newFavorites };
      }),
  };

  return (
    <AppContext.Provider value={{ data, toast, closeToast, ...actions }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
