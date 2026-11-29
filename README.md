# UniNest

UniNest is a responsive React university community and student services platform with a public website, student workspace, and role-protected administrator console.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Demo accounts

- Admin: `admin@uninest.com` / `Admin123!`
- Student: `student@uninest.com` / `Student123!`

## Main features

- Public landing, about, services, and contact pages
- Persistent demo authentication and role-based routing
- Student dashboard, service discovery, messages, profile editing, favorites, and reviews
- Admin dashboards, CRUD management, categories, message moderation, review moderation, reports, and demo reset
- Local-storage persistence, dark mode, responsive drawers, MUI components, and Recharts visualizations

## React concepts demonstrated

- `useState`, `useEffect`, `useContext`, and reusable components
- Context API for authentication and application-wide CRUD state
- React Router, protected routes, layouts, and `useNavigate`
- Local storage persistence and responsive MUI theming

This is a frontend educational demo. Authentication and data stored in localStorage are not production-secure.

## Practical UniNest guide

### How the application is organized

- `src/App.jsx` defines the public, student and administrator routes.
- `src/layout/` contains the shared public and dashboard layouts.
- `src/pages/` contains page components for public, authentication, student and administrator areas.
- `src/context/` contains the application data and authentication state.
- `src/data/initialData.js` provides the demo records used on first launch.

### How components communicate

The `AppProvider` in `src/context/AppContext.jsx` holds the application data and exposes CRUD functions to its children. The `AuthProvider` in `src/context/AuthContext.jsx` reads the current session and uses the same application data to check login details. Pages call `useApp()` and `useAuth()` instead of passing every value through many component levels.

For example, an administrator editing a service calls `upsertService()` through `useApp()`. That function updates the `data.services` array, the updated state is saved to localStorage, and public and student pages read the same state to display the change.

### Authentication and protected routes

`ProtectedRoute` in `src/routes/Guards.jsx` checks the logged-in user and role. It redirects signed-out users to `/login`, then sends users with the wrong role to `/unauthorized`.

The session key is stored in localStorage when “Remember me” is selected and in sessionStorage otherwise. Demo accounts remain available in `src/data/initialData.js`. This is suitable for a university frontend demonstration, not for a production authentication system.

### CRUD and persistence

The application uses React state for CRUD operations and localStorage for persistence:

1. A form updates a local state value with `useState`.
2. The submit handler validates the values.
3. A context function such as `upsertService()` replaces or adds the matching record.
4. The `data` state changes, causing every connected component to re-render.
5. `AppContext` writes the full demo data object to `uninest-data-v1` in localStorage.

Deleting a user removes their messages and reviews as well. Deleting a category is blocked while services still use that category.

### Review moderation

A student review starts with `Pending` status. Only reviews with `Approved` status are displayed on the public landing page. Administrators can approve, reject or delete reviews from the administrator review page.

### Required React concepts

- `useState` manages forms, dialogs, filters, sorting, menus and password visibility.
- `useEffect` synchronizes application data and authentication sessions with browser storage.
- `useContext` provides shared application and authentication state without extra libraries.
- Props pass layout options and route-specific values into components.
- React Router defines public, student and administrator layouts.
- `useNavigate` and route links handle login, logout and dashboard navigation.
- Material UI provides the cards, dialogs, forms, tables and responsive navigation.
- `useMemo` on the public services page avoids recalculating the filtered and sorted list unless its inputs change.
