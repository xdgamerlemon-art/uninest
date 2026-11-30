import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useState } from "react";
import {
  Outlet,
  Link as RouterLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Brand from "./Brand";
import { useAuth } from "../context/AuthContext";

const COPYRIGHT_YEAR = new Date().getFullYear();

export default function PublicLayout({ mode, toggleMode }) {
  const [open, setOpen] = useState(false);
  const mobile = useMediaQuery("(max-width:900px)");
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Contact", "/contact"],
  ];

  const accountAction = () => {
    if (!user) navigate("/login");
    else navigate(user.role === "admin" ? "/admin" : "/student");
  };

  const nav = (
    <Box
      sx={{
        display: "flex",
        flexDirection: mobile ? "column" : "row",
        alignItems: mobile ? "stretch" : "center",
        gap: mobile ? 0 : 1,
      }}
    >
      {links.map(([label, path]) => (
        <Button
          key={path}
          component={RouterLink}
          to={path}
          color="inherit"
          sx={{
            justifyContent: mobile ? "flex-start" : "center",
            color: location.pathname === path ? "primary.main" : "text.primary",
            bgcolor:
              location.pathname === path && mobile
                ? "action.hover"
                : "transparent",
          }}
        >
          {label}
        </Button>
      ))}
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="sticky"
        color="transparent"
        sx={{
          bgcolor:
            mode === "dark" ? "rgba(16,24,43,.92)" : "rgba(255,255,255,.88)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: "76px !important",
              justifyContent: "space-between",
            }}
          >
            <Brand />
            {mobile ? (
              <Box>
                <IconButton onClick={toggleMode} aria-label="Toggle color mode">
                  {mode === "light" ? (
                    <DarkModeRoundedIcon />
                  ) : (
                    <LightModeRoundedIcon />
                  )}
                </IconButton>
                <IconButton
                  onClick={() => setOpen(true)}
                  aria-label="Open menu"
                >
                  <MenuRoundedIcon />
                </IconButton>
              </Box>
            ) : (
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {nav}
                <IconButton onClick={toggleMode} aria-label="Toggle color mode">
                  {mode === "light" ? (
                    <DarkModeRoundedIcon />
                  ) : (
                    <LightModeRoundedIcon />
                  )}
                </IconButton>
                {user ? (
                  <Avatar
                    sx={{ bgcolor: "primary.main", cursor: "pointer" }}
                    onClick={accountAction}
                  >
                    {user.name[0]}
                  </Avatar>
                ) : (
                  <>
                    <Button component={RouterLink} to="/login" color="inherit">
                      Login
                    </Button>
                    <Button
                      component={RouterLink}
                      variant="contained"
                      to="/register"
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer open={open} onClose={() => setOpen(false)}>
        {
          <Box sx={{ width: 280, p: 2 }}>
            <Brand />
            <Box sx={{ mt: 2 }}>{nav}</Box>
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              onClick={accountAction}
            >
              {user ? "Open Dashboard" : "Get Started"}
            </Button>
            {user && (
              <Button
                fullWidth
                color="error"
                sx={{ mt: 1 }}
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
              >
                Logout
              </Button>
            )}
          </Box>
        }
      </Drawer>
      <Outlet />
      <Box
        component="footer"
        sx={{ bgcolor: "#10182B", color: "#fff", mt: 10, py: 7 }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" },
              gap: 5,
            }}
          >
            <Box>
              <Brand />
              <Typography sx={{ color: "#AAB5CA", mt: 2, maxWidth: 380 }}>
                Find university services, campus opportunities and student
                support in one place.
              </Typography>
            </Box>
            <Box>
              <Typography fontWeight={800} mb={1}>
                Explore
              </Typography>
              {links.slice(1).map(([label, path]) => (
                <Typography
                  key={path}
                  component={RouterLink}
                  to={path}
                  sx={{
                    display: "block",
                    color: "#AAB5CA",
                    textDecoration: "none",
                    mb: 1,
                  }}
                >
                  {label}
                </Typography>
              ))}
            </Box>
            <Box>
              <Typography fontWeight={800} mb={1}>
                Stay connected
              </Typography>
              <Typography
                component="a"
                href="mailto:hello@uninest.edu"
                sx={{ color: "#AAB5CA", textDecoration: "none" }}
              >
                hello@uninest.edu
              </Typography>
              <Box sx={{ mt: 2 }}>
                <IconButton
                  component="a"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  sx={{ color: "#AAB5CA" }}
                >
                  <InstagramIcon />
                </IconButton>
                <IconButton
                  component="a"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  sx={{ color: "#AAB5CA" }}
                >
                  <LinkedInIcon />
                </IconButton>
                <IconButton
                  component="a"
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  sx={{ color: "#AAB5CA" }}
                >
                  <GitHubIcon />
                </IconButton>
              </Box>
            </Box>
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: "#7D8AA4",
              borderTop: "1px solid rgba(255,255,255,.08)",
              mt: 5,
              pt: 3,
            }}
          >
            © {COPYRIGHT_YEAR} UniNest. Helping students stay informed and
            involved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
