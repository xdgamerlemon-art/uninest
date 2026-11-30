import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { ServiceCard } from "../public/PublicPages";

export function StudentHome() {
  const { data } = useApp();
  const { user } = useAuth();
  const [reviewOpen, setReviewOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const { addReview, notify } = useApp();
  const submitReview = () => {
    if (!comment.trim())
      return notify("Write a short comment before submitting.", "error");
    addReview({
      id: `r-${Date.now()}`,
      userId: user.id,
      rating,
      comment: comment.trim(),
      status: "Pending",
      createdAt: new Date().toISOString(),
    });
    setComment("");
    setReviewOpen(false);
    notify("Thanks! Your review is waiting for approval.");
  };
  const myMessages = data.messages.filter((m) => m.userId === user.id);
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4">
            Welcome back, {user.name.split(" ")[0]}!
          </Typography>
          <Typography color="text.secondary" mt={0.5}>
            Here’s what is happening around campus today.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => setReviewOpen(true)}
        >
          Share feedback
        </Button>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4,1fr)" },
          gap: 2,
          mb: 4,
        }}
      >
        {[
          ["Services", data.services.length],
          ["Saved", (data.favorites || []).length],
          ["My messages", myMessages.length],
          ["Replies", myMessages.filter((m) => m.adminReply).length],
        ].map(([l, n]) => (
          <Card key={l}>
            <CardContent>
              <Typography variant="h4">{n}</Typography>
              <Typography color="text.secondary">{l}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.3fr .7fr" },
          gap: 3,
        }}
      >
        <Card>
          <CardContent>
            {" "}
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="h6">Recommended for you</Typography>
              <Button
                component={Link}
                to="/student/services"
                endIcon={<ArrowForwardRoundedIcon />}
              >
                Explore
              </Button>
            </Stack>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              {data.services.slice(0, 2).map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" mb={2}>
              Recent activity
            </Typography>
            <Stack divider={<Divider />}>
              {myMessages.slice(0, 3).map((m) => (
                <Box py={1.5} key={m.id}>
                  <Typography fontWeight={750}>{m.subject}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {m.status} · {new Date(m.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
      <Dialog
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Share your UniNest experience</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Typography>How would you rate your experience?</Typography>
            <Rating
              value={rating}
              onChange={(_, v) => setRating(v || 1)}
              size="large"
            />
            <TextField
              label="Your feedback"
              multiline
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={submitReview}>
            Submit for review
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export function StudentServices() {
  const { data } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const filtered = data.services.filter((s) => {
    const categoryName =
      data.categories.find((item) => item.id === s.categoryId)?.name || "";
    const matchesQuery =
      !query ||
      `${s.name} ${s.description} ${categoryName}`
        .toLowerCase()
        .includes(query.toLowerCase());
    return matchesQuery && (!category || s.categoryId === category);
  });
  return (
    <>
      <Typography variant="h4" mb={3}>
        Explore services
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "2fr 1fr" },
          gap: 2,
          maxWidth: 700,
          mb: 3,
        }}
      >
        <TextField
          placeholder="Search services"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <FormControl>
          <InputLabel>Category</InputLabel>
          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="">All categories</MenuItem>
            {data.categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {filtered.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(3,1fr)",
            },
            gap: 3,
          }}
        >
          {filtered.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </Box>
      ) : (
        <Card>
          <CardContent sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h6">
              No services match these filters
            </Typography>
            <Typography color="text.secondary" mt={1}>
              Try another search or choose a different category.
            </Typography>
          </CardContent>
        </Card>
      )}
    </>
  );
}

export function StudentMessages() {
  const { data, addMessage, notify } = useApp();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({ subject: "", content: "" });
  const messages = data.messages.filter((m) => m.userId === user.id);
  const submit = () => {
    if (!values.subject.trim() || !values.content.trim())
      return notify("Add a subject and message before sending.", "error");
    addMessage({
      id: `m-${Date.now()}`,
      userId: user.id,
      subject: values.subject.trim(),
      content: values.content.trim(),
      status: "Pending",
      adminReply: "",
      createdAt: new Date().toISOString(),
    });
    setValues({ subject: "", content: "" });
    setOpen(false);
    notify("Message sent. The UniNest team will take a look.");
  };
  return (
    <>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}
      >
        <Box>
          <Typography variant="h4">Messages</Typography>
          <Typography color="text.secondary">
            Your conversations with UniNest
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<SendRoundedIcon />}
          onClick={() => setOpen(true)}
        >
          New message
        </Button>
      </Stack>
      <Card>
        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Subject</TableCell>
                <TableCell>Status</TableCell>
                <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                  Date
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {messages.length ? (
                messages.map((m) => (
                  <TableRow key={m.id} hover>
                    <TableCell>
                      <Typography fontWeight={750}>{m.subject}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {m.content}
                      </Typography>
                      {m.adminReply && (
                        <Typography variant="body2" color="primary.main" mt={1}>
                          Reply: {m.adminReply}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={m.status}
                        color={
                          m.status === "Replied"
                            ? "success"
                            : m.status === "Pending"
                              ? "warning"
                              : "default"
                        }
                      />
                    </TableCell>
                    <TableCell
                      sx={{ display: { xs: "none", md: "table-cell" } }}
                    >
                      {new Date(m.createdAt).toLocaleDateString()}{" "}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3}>
                    <Box sx={{ py: 3, textAlign: "center" }}>
                      <Typography fontWeight={750}>
                        You haven’t sent any messages yet
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        mt={0.5}
                      >
                        Use “New message” if you need help from the UniNest
                        team.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>
      </Card>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Send a message</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Subject"
              value={values.subject}
              onChange={(e) =>
                setValues({ ...values, subject: e.target.value })
              }
            />
            <TextField
              label="Message"
              multiline
              rows={5}
              value={values.content}
              onChange={(e) =>
                setValues({ ...values, content: e.target.value })
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={submit}>
            Send message
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export function StudentProfile() {
  const { user, updateProfile } = useAuth();
  const { data, notify } = useApp();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({
    name: user.name,
    email: user.email,
    password: user.password,
  });
  const [error, setError] = useState("");
  const save = () => {
    if (values.name.trim().length < 2)
      return setError("Please enter your full name.");
    if (!/\S+@\S+\.\S+/.test(values.email))
      return setError("Please enter a valid email.");
    if (
      data.users.some(
        (item) =>
          item.id !== user.id &&
          item.email.toLowerCase() === values.email.toLowerCase(),
      )
    )
      return setError("Another account already uses that email.");
    if (values.password.length < 8)
      return setError("Password must have at least 8 characters.");
    updateProfile({
      name: values.name,
      email: values.email,
      password: values.password,
    });
    setError("");
    setOpen(false);
    notify("All set! Your profile has been updated.");
  };
  return (
    <>
      <Typography variant="h4" mb={3}>
        Profile
      </Typography>
      <Card sx={{ maxWidth: 800 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          {" "}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{ alignItems: "center" }}
            spacing={3}
          >
            <Avatar
              sx={{
                width: 88,
                height: 88,
                bgcolor: "primary.main",
                fontSize: 34,
              }}
            >
              {user.name[0]}
            </Avatar>
            <Box flex={1}>
              <Typography variant="h5">{user.name}</Typography>
              <Typography color="text.secondary">{user.email}</Typography>
              <Chip label={user.role} sx={{ mt: 1 }} />
            </Box>
            <Button variant="outlined" onClick={() => setOpen(true)}>
              Edit profile
            </Button>
          </Stack>
          <Divider sx={{ my: 4 }} />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 3,
            }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary">
                REGISTRATION DATE
              </Typography>
              <Typography fontWeight={750} mt={0.5}>
                {new Date(user.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                ACCOUNT ROLE
              </Typography>
              <Typography
                fontWeight={750}
                mt={0.5}
                sx={{ textTransform: "capitalize" }}
              >
                {user.role}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit profile</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Full name"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
            <TextField
              label="Email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
            <TextField
              label="Password"
              type="password"
              value={values.password}
              onChange={(e) =>
                setValues({ ...values, password: e.target.value })
              }
            />
            {error && (
              <Typography color="error.main" variant="body2">
                {error}
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save changes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
