import {
  Avatar,
  Badge,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import RateReviewRoundedIcon from "@mui/icons-material/RateReviewRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Brand from "./Brand";
import { useAuth } from "../context/AuthContext";
import { useApp } from "../context/AppContext";

export default function DashboardLayout({ mode, toggleMode, admin = false }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobile = useMediaQuery("(max-width:900px)");
  const { user, logout } = useAuth();
  const { data } = useApp();
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const base = admin ? "/admin" : "/student";
  const items = admin
    ? [
        ["Overview", "", BarChartRoundedIcon],
        ["Users", "users", PeopleRoundedIcon],
        ["Services", "services", SchoolRoundedIcon],
        ["Categories", "categories", CategoryRoundedIcon],
        ["Messages", "messages", MailRoundedIcon],
        ["Reviews", "reviews", RateReviewRoundedIcon],
        ["Reports", "reports", BarChartRoundedIcon],
        ["Settings", "settings", SettingsRoundedIcon],
      ]
    : [
        ["Dashboard", "", HomeRoundedIcon],
        ["Explore services", "services", ExploreRoundedIcon],
        ["Messages", "messages", MailRoundedIcon],
        ["Profile", "profile", PersonRoundedIcon],
      ];
  const width = collapsed ? 84 : 248;
  const notifications = admin
    ? [
        ...data.messages
          .filter((message) => message.status === "Pending")
          .slice(0, 3)
          .map((message) => ({
            text: `${message.subject} needs review`,
            path: "/admin/messages",
          })),
        ...data.reviews
          .filter((item) => item.status === "Pending")
          .slice(0, 2)
          .map(() => ({
            text: "A new student review is waiting",
            path: "/admin/reviews",
          })),
      ]
    : data.messages
        .filter((message) => message.userId === user?.id && message.adminReply)
        .slice(0, 4)
        .map((message) => ({
          text: `Reply available: ${message.subject}`,
          path: "/student/messages",
        }));
  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      <Toolbar
        sx={{
          px: collapsed ? 1 : 2,
          minHeight: "76px !important",
          justifyContent: collapsed ? "center" : "space-between",
        }}
      >
        <Brand compact={collapsed} />
        {!collapsed && !mobile && (
          <IconButton onClick={() => setCollapsed(true)}>
            <ChevronLeftRoundedIcon />
          </IconButton>
        )}
      </Toolbar>

      <List sx={{ px: 1, flex: 1 }}>
        {items.map(([label, path, Icon]) => {
          const destination = path ? `${base}/${path}` : base;
          const active =
            location.pathname === destination ||
            (!path && location.pathname === base);

          return (
            <Tooltip
              key={label}
              title={collapsed ? label : ""}
              placement="right"
            >
              <ListItemButton
                selected={active}
                onClick={() => {
                  navigate(destination);
                  setMobileOpen(false);
                }}
                sx={{
                  mb: 0.5,
                  borderRadius: 2,
                  minHeight: 48,
                  justifyContent: collapsed ? "center" : "flex-start",
                  px: collapsed ? 1 : 2,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: collapsed ? 0 : 40,
                    justifyContent: "center",
                    color: active ? "primary.main" : "text.secondary",
                  }}
                >
                  <Icon />
                </ListItemIcon>
                {!collapsed && <ListItemText primary={label} />}
              </ListItemButton>
            </Tooltip>
          );
        })}
      </List>

      {collapsed && !mobile && (
        <IconButton
          sx={{ mx: "auto", mb: 2 }}
          onClick={() => setCollapsed(false)}
        >
          <ChevronRightRoundedIcon />
        </IconButton>
      )}

      <List sx={{ px: 1, pb: 2 }}>
        <ListItemButton
          onClick={() => {
            logout();
            navigate("/");
          }}
          sx={{ borderRadius: 2 }}
        >
          <ListItemIcon
            sx={{ minWidth: collapsed ? 0 : 40, justifyContent: "center" }}
          >
            <LogoutRoundedIcon />
          </ListItemIcon>
          {!collapsed && <ListItemText primary="Logout" />}
        </ListItemButton>
      </List>
    </Box>
  );
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
      }}
    >
      {mobile ? (
        <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
          <Box sx={{ width: 248, height: "100%" }}>{drawer}</Box>
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width,
              borderRight: "1px solid",
              borderColor: "divider",
              transition: "width .2s",
            },
          }}
        >
          {drawer}
        </Drawer>
      )}
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        <Toolbar
          sx={{
            height: 76,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            justifyContent: "space-between",
            px: { xs: 2, md: 4 },
          }}
        >
          {mobile ? (
            <IconButton onClick={() => setMobileOpen(true)}>
              <MenuRoundedIcon />
            </IconButton>
          ) : (
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {admin ? "Administration" : "My UniNest"}
            </Typography>
          )}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              onClick={toggleMode}
              aria-label="Toggle dashboard color mode"
            >
              {mode === "light" ? (
                <DarkModeRoundedIcon />
              ) : (
                <LightModeRoundedIcon />
              )}
            </IconButton>
            <IconButton
              aria-label="Open notifications"
              onClick={(event) => setNotificationAnchor(event.currentTarget)}
            >
              <Badge
                color="error"
                variant={notifications.length ? "dot" : "standard"}
              >
                <NotificationsRoundedIcon />
              </Badge>
            </IconButton>
            <Menu
              anchorEl={notificationAnchor}
              open={Boolean(notificationAnchor)}
              onClose={() => setNotificationAnchor(null)}
            >
              <Typography sx={{ px: 2, py: 1 }} fontWeight={800}>
                Notifications
              </Typography>
              {notifications.length ? (
                notifications.map((notification, index) => (
                  <MenuItem
                    key={`${notification.text}-${index}`}
                    onClick={() => {
                      setNotificationAnchor(null);
                      navigate(notification.path);
                    }}
                    sx={{ maxWidth: 320, whiteSpace: "normal" }}
                  >
                    {notification.text}
                  </MenuItem>
                ))
              ) : (
                <MenuItem onClick={() => setNotificationAnchor(null)}>
                  You’re all caught up
                </MenuItem>
              )}
            </Menu>
            <Avatar sx={{ bgcolor: "primary.main" }}>
              {user?.name?.[0] || "U"}
            </Avatar>
          </Box>
        </Toolbar>
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, maxWidth: 1500, mx: "auto" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
