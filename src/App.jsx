import { useEffect, useState } from "react";
import { Alert, CssBaseline, Snackbar } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { AuthProvider } from "./context/AuthContext";
import { createUniNestTheme } from "./theme/theme";
import PublicLayout from "./layout/PublicLayout";
import DashboardLayout from "./layout/DashboardLayout";
import { ProtectedRoute } from "./routes/Guards";
import {
  LandingPage,
  AboutPage,
  ServicesPage,
  ContactPage,
} from "./pages/public/PublicPages";
import { LoginPage, RegisterPage } from "./pages/auth/AuthPages";
import {
  StudentHome,
  StudentServices,
  StudentMessages,
  StudentProfile,
} from "./pages/student/StudentPages";
import {
  AdminDashboard,
  AdminUsers,
  AdminServices,
  AdminCategories,
  AdminMessages,
  AdminReviews,
  AdminReports,
  AdminSettings,
} from "./pages/admin/AdminPages";
import NotFound from "./pages/NotFound";

function DocumentTitle() {
  const location = useLocation();
  useEffect(() => {
    const labels = {
      "/": "UniNest | University Life in One Place",
      "/about": "About UniNest",
      "/services": "Explore Services | UniNest",
      "/contact": "Contact UniNest",
      "/login": "Sign In | UniNest",
      "/register": "Join UniNest",
      "/student": "Student Dashboard | UniNest",
      "/admin": "Administration | UniNest",
    };
    document.title = labels[location.pathname] || "UniNest";
  }, [location.pathname]);
  return null;
}

function AppShell() {
  const [mode, setMode] = useState(
    () => localStorage.getItem("uninest-theme") || "light",
  );
  const theme = createUniNestTheme(mode);
  const { toast, closeToast } = useApp();
  const toggleMode = () =>
    setMode((old) => {
      const next = old === "light" ? "dark" : "light";
      localStorage.setItem("uninest-theme", next);
      return next;
    });
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <DocumentTitle />
        <Routes>
          <Route element={<PublicLayout mode={mode} toggleMode={toggleMode} />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route
            element={
              <ProtectedRoute role="student">
                <DashboardLayout mode={mode} toggleMode={toggleMode} />
              </ProtectedRoute>
            }
          >
            <Route path="/student" element={<StudentHome />} />
            <Route path="/student/home" element={<StudentHome />} />
            <Route path="/student/services" element={<StudentServices />} />
            <Route path="/student/messages" element={<StudentMessages />} />
            <Route path="/student/profile" element={<StudentProfile />} />
          </Route>
          <Route
            element={
              <ProtectedRoute role="admin">
                <DashboardLayout mode={mode} toggleMode={toggleMode} admin />
              </ProtectedRoute>
            }
          >
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/services" element={<AdminServices />} />
            <Route path="/admin/categories" element={<AdminCategories />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
            <Route path="/admin/reviews" element={<AdminReviews />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
          <Route path="/unauthorized" element={<NotFound unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={closeToast}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={closeToast}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </AppProvider>
  );
}
