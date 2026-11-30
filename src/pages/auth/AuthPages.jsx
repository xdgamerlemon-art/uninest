import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  IconButton,
  Link as MuiLink,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Brand from "../../layout/Brand";
import { useAuth } from "../../context/AuthContext";

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    email: "",
    password: "",
    remember: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return (
      <Navigate to={user.role === "admin" ? "/admin" : "/student"} replace />
    );
  }

  function changeValue(field, value) {
    setValues({ ...values, [field]: value });
  }

  function submit(event) {
    event.preventDefault();

    if (!values.email || !values.password) {
      setError("Enter both your email and password.");
      return;
    }

    const result = login(values.email, values.password, values.remember);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    if (result.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/student");
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue to UniNest.">
      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Email address"
            type="email"
            value={values.email}
            onChange={(event) => changeValue("email", event.target.value)}
          />

          <Stack direction="row">
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={(event) => changeValue("password", event.target.value)}
            />
            <IconButton
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <VisibilityOffRoundedIcon />
              ) : (
                <VisibilityRoundedIcon />
              )}
            </IconButton>
          </Stack>

          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={values.remember}
                  onChange={(event) =>
                    changeValue("remember", event.target.checked)
                  }
                />
              }
              label="Remember me"
            />
            <MuiLink
              component="button"
              type="button"
              variant="body2"
              underline="hover"
              onClick={() =>
                setError("Demo reset: use one of the accounts listed below.")
              }
            >
              Forgot password?
            </MuiLink>
          </Stack>

          {error && <Alert severity="error">{error}</Alert>}

          <Button type="submit" variant="contained" size="large">
            Sign in
          </Button>

          <Typography variant="body2" sx={{ textAlign: "center" }}>
            New to UniNest?{" "}
            <MuiLink component={Link} to="/register">
              Create an account
            </MuiLink>
          </Typography>

          <Alert severity="info" variant="outlined">
            <strong>Demo accounts</strong>
            <br />
            Admin: admin@uninest.com / Admin123!
            <br />
            Student: student@uninest.com / Student123!
          </Alert>
        </Stack>
      </Box>
    </AuthShell>
  );
}

export function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return (
      <Navigate to={user.role === "admin" ? "/admin" : "/student"} replace />
    );
  }

  function changeValue(field, value) {
    setValues({ ...values, [field]: value });
  }

  function submit(event) {
    event.preventDefault();

    if (values.name.trim().length < 2) {
      setError("Tell us your full name.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(values.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (values.password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (values.password !== values.confirm) {
      setError("Your passwords do not match.");
      return;
    }
    if (!values.terms) {
      setError("Please accept the terms to continue.");
      return;
    }

    const result = register(values);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/student");
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join UniNest and make campus life feel simpler."
    >
      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Full name"
            value={values.name}
            onChange={(event) => changeValue("name", event.target.value)}
          />
          <TextField
            label="Email address"
            type="email"
            value={values.email}
            onChange={(event) => changeValue("email", event.target.value)}
          />
          <Stack direction="row">
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={(event) => changeValue("password", event.target.value)}
            />
            <IconButton onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <VisibilityOffRoundedIcon />
              ) : (
                <VisibilityRoundedIcon />
              )}
            </IconButton>
          </Stack>
          <TextField
            label="Confirm password"
            type={showPassword ? "text" : "password"}
            value={values.confirm}
            onChange={(event) => changeValue("confirm", event.target.value)}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={values.terms}
                onChange={(event) => changeValue("terms", event.target.checked)}
              />
            }
            label="I agree to the UniNest terms and privacy policy"
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button type="submit" variant="contained" size="large">
            Create account
          </Button>
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            Already have an account?{" "}
            <MuiLink component={Link} to="/login">
              Sign in
            </MuiLink>
          </Typography>
        </Stack>
      </Box>
    </AuthShell>
  );
}

function AuthShell({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
      }}
    >
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: 5,
          bgcolor: "#10182B",
          color: "white",
          backgroundImage:
            "radial-gradient(circle at 20% 20%,rgba(108,99,255,.32),transparent 30%)",
        }}
      >
        <Brand />
        <Box>
          <Typography variant="h2" sx={{ maxWidth: 560 }}>
            Campus information, in one place.
          </Typography>
          <Typography sx={{ color: "#AAB5CA", mt: 2, maxWidth: 500 }}>
            Find services, keep track of conversations and stay involved in
            university life.
          </Typography>
        </Box>
        <Typography variant="caption" color="#7D8AA4">
          UniNest Education Technology
        </Typography>
      </Box>

      <Container
        maxWidth="xs"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          py: 5,
        }}
      >
        <Brand compact={false} />
        <Typography variant="h4" mt={5} mb={1}>
          {title}
        </Typography>
        <Typography color="text.secondary" mb={4}>
          {subtitle}
        </Typography>
        {children}
      </Container>
    </Box>
  );
}
