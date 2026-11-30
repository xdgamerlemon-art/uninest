import { createTheme } from "@mui/material/styles";

export function createUniNestTheme(mode = "light") {
  return createTheme({
    palette: {
      mode,
      primary: { main: "#3157D5", dark: "#2343A6", light: "#EDF2FF" },
      secondary: { main: "#6C63FF" },
      success: { main: "#16A37B" },
      warning: { main: "#E6A23C" },
      error: { main: "#DC4C4C" },
      background:
        mode === "dark"
          ? { default: "#10182B", paper: "#18233A" }
          : { default: "#F6F8FC", paper: "#FFFFFF" },
      text:
        mode === "dark"
          ? { primary: "#F4F7FC", secondary: "#AAB5CA" }
          : { primary: "#172033", secondary: "#758096" },
    },
    typography: {
      fontFamily: 'Inter, "Segoe UI", sans-serif',
      h1: { fontWeight: 800, letterSpacing: "-0.04em" },
      h2: { fontWeight: 800, letterSpacing: "-0.03em" },
      h3: { fontWeight: 800, letterSpacing: "-0.02em" },
      h4: { fontWeight: 750, letterSpacing: "-0.02em" },
      h5: { fontWeight: 750 },
      h6: { fontWeight: 750 },
      button: { textTransform: "none", fontWeight: 700 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            border: "1px solid rgba(117,128,150,.12)",
            boxShadow: "0 10px 34px rgba(23,32,51,.06)",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 10, paddingInline: 18, minHeight: 42 },
          contained: { boxShadow: "none" },
        },
      },
      MuiTextField: { defaultProps: { size: "small" } },
      MuiAppBar: { styleOverrides: { root: { boxShadow: "none" } } },
    },
  });
}
