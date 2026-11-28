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
