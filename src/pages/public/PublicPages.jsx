import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Rating,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { useApp } from "../../context/AppContext";

const iconMap = {
  School: SchoolRoundedIcon,
  Work: WorkRoundedIcon,
  Favorite: FavoriteRoundedIcon,
  Groups: GroupsRoundedIcon,
};

export function LandingPage() {
  const { data } = useApp();
  const theme = useTheme();
  const darkMode = theme.palette.mode === "dark";
  const approved = data.reviews.filter(
    (review) => review.status === "Approved",
  );
  const stats = [
    [
      data.users.filter((user) => user.role === "student").length,
      "Registered students",
    ],
    [data.services.length, "Available services"],
    [approved.length, "Community reviews"],
    [
      data.services.filter((item) => item.status === "Upcoming").length,
      "Active opportunities",
    ],
  ];
  return (
    <>
      <Box sx={{ overflow: "hidden", py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.05fr .95fr" },
              alignItems: "center",
              gap: { xs: 5, md: 8 },
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: ".12em",
                }}
              >
                THE STUDENT PLATFORM
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "44px", md: "68px" },
                  lineHeight: 1.02,
                  mt: 2,
                  mb: 3,
                }}
              >
                University life, in one place.
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ fontSize: 18, lineHeight: 1.75, maxWidth: 590, mb: 4 }}
              >
                Find student services, check opportunities and keep up with what
                is happening across campus.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/services"
                  endIcon={<ArrowForwardRoundedIcon />}
                >
                  Explore Services
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/register"
                >
                  Join UniNest
                </Button>
              </Stack>
            </Box>
            <Paper
              sx={{
                p: { xs: 2, md: 3 },
                borderRadius: 5,
                bgcolor: "#3157D5",
                color: "white",
                transform: { md: "rotate(1deg)" },
                boxShadow: "0 30px 70px rgba(49,87,213,.25)",
              }}
            >
              <Paper
                sx={{
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  color: "text.primary",
                }}
              >
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      CAMPUS DIRECTORY
                    </Typography>
                    <Typography fontWeight={800}>
                      This week at UniNest
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: "secondary.main" }}>UN</Avatar>
                </Stack>
                <Box
                  sx={{
                    mt: 2,
                    p: 2.5,
                    borderRadius: 3,
                    bgcolor: darkMode ? "#22314F" : "#EDF2FF",
                    border: "1px solid",
                    borderColor: darkMode
                      ? "rgba(170,181,202,.18)"
                      : "rgba(49,87,213,.10)",
                    backgroundImage: darkMode
                      ? "radial-gradient(circle at 100% 0%,rgba(108,99,255,.18),transparent 55%)"
                      : "linear-gradient(135deg,#EDF2FF,#F7F9FF)",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: darkMode ? "#AFC0FF" : "primary.main" }}
                    fontWeight={800}
                  >
                    FEATURED SERVICE
                  </Typography>
                  <Typography
                    variant="h6"
                    mt={0.5}
                    sx={{ color: darkMode ? "#FFFFFF" : "#172033" }}
                  >
                    Career mentoring
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: darkMode ? "#C2CBDA" : "#758096" }}
                  >
                    Student Success Hub · View service details
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 1.5,
                    mt: 2,
                  }}
                >
                  {[
                    [data.categories.length, "Categories"],
                    [data.services.length, "Services"],
                    [
                      data.services.filter((item) => item.status === "Upcoming")
                        .length,
                      "Upcoming",
                    ],
                  ].map(([n, l]) => (
                    <Paper
                      key={l}
                      variant="outlined"
                      sx={{ p: 1.5, textAlign: "center" }}
                    >
                      <Typography fontWeight={850} color="primary.main">
                        {n}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {l}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              </Paper>
            </Paper>
          </Box>
        </Container>
      </Box>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(4,1fr)" },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            bgcolor: "background.paper",
            p: { xs: 1, md: 3 },
            mb: 10,
          }}
        >
          {stats.map(([n, l]) => (
            <Box
              key={l}
              sx={{
                textAlign: "center",
                p: 2,
                borderRight: { md: "1px solid rgba(117,128,150,.15)" },
              }}
            >
              <Typography variant="h4">{n}</Typography>
              <Typography variant="body2" color="text.secondary">
                {l}
              </Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ mb: 10 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: { md: "end" },
              mb: 3,
            }}
          >
            <Box>
              <Typography
                variant="overline"
                color="primary.main"
                fontWeight={800}
              >
                FEATURED SUPPORT
              </Typography>
              <Typography variant="h3" sx={{ fontSize: { xs: 32, md: 42 } }}>
                Services made for campus life
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/services"
              endIcon={<ArrowForwardRoundedIcon />}
            >
              View all services
            </Button>
          </Stack>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "repeat(4,1fr)",
              },
              gap: 2.5,
            }}
          >
            {data.services.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </Box>
        </Box>
        <Box
          sx={{
            mb: 10,
            p: { xs: 3, md: 6 },
            borderRadius: 5,
            bgcolor: "#10182B",
            color: "#fff",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 5,
          }}
        >
          <Box>
            <Typography variant="overline" color="#8EA6FF" fontWeight={800}>
              WHY UNINEST
            </Typography>
            <Typography variant="h3" mt={1}>
              Fewer places to check.
            </Typography>
          </Box>
          <Typography
            color="#AAB5CA"
            sx={{ lineHeight: 1.8, alignSelf: "center" }}
          >
            UniNest brings academic support, career advice, wellbeing resources
            and student activities together in a clear campus directory.
          </Typography>
        </Box>
        <Box sx={{ mb: 10 }}>
          <Typography
            variant="h3"
            sx={{ textAlign: "center", fontSize: { xs: 32, md: 42 }, mb: 4 }}
          >
            How it works
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2,1fr)",
                md: "repeat(4,1fr)",
              },
              gap: 2.5,
            }}
          >
            {[
              ["01", "Find", "Discover a service or opportunity."],
              ["02", "Connect", "Use clear details to get started."],
              ["03", "Participate", "Join activities and make progress."],
              ["04", "Share", "Leave feedback for the community."],
            ].map(([number, title, description], index) => (
              <Card
                key={number}
                variant="outlined"
                sx={{
                  position: "relative",
                  height: "100%",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 3.25 }, height: "100%" }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      mb: 3,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      bgcolor: "primary.main",
                      color: "white",
                      boxShadow: "0 8px 20px rgba(49,87,213,.20)",
                    }}
                  >
                    <Typography fontWeight={900} variant="body2">
                      {number}
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {description}
                  </Typography>
                  {index < 3 && (
                    <Box
                      sx={{
                        display: { xs: "none", md: "block" },
                        position: "absolute",
                        right: -14,
                        top: 46,
                        width: 28,
                        height: 2,
                        bgcolor: "divider",
                      }}
                    />
                  )}
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
        {approved.length > 0 && (
          <Box sx={{ mb: 10 }}>
            <Typography
              variant="h3"
              sx={{ textAlign: "center", fontSize: { xs: 32, md: 42 }, mb: 4 }}
            >
              From UniNest students
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 3,
              }}
            >
              {approved.slice(0, 2).map((review) => {
                const user = data.users.find(
                  (item) => item.id === review.userId,
                );
                return (
                  <Card key={review.id}>
                    <CardContent sx={{ p: 3 }}>
                      <Rating value={review.rating} readOnly />
                      <Typography sx={{ my: 2, lineHeight: 1.7 }}>
                        “{review.comment}”
                      </Typography>{" "}
                      <Stack
                        direction="row"
                        sx={{ alignItems: "center" }}
                        spacing={1}
                      >
                        <Avatar
                          sx={{
                            bgcolor: "primary.light",
                            color: "primary.main",
                          }}
                        >
                          {user?.name?.[0] || "S"}
                        </Avatar>
                        <Box>
                          <Typography fontWeight={800}>
                            {user?.name || "Student"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            UniNest community
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
          </Box>
        )}
        <Paper
          sx={{
            p: { xs: 4, md: 6 },
            textAlign: "center",
            borderRadius: 5,
            color: darkMode ? "#FFFFFF" : "#172033",
            bgcolor: darkMode ? "#18233A" : "#EDF2FF",
            border: "1px solid",
            borderColor: darkMode
              ? "rgba(170,182,202,.18)"
              : "rgba(49,87,213,.10)",
            backgroundImage: darkMode
              ? "radial-gradient(circle at 50% 0%,rgba(108,99,255,.18),transparent 55%)"
              : "linear-gradient(135deg,#EDF2FF,#F7F9FF)",
          }}
        >
          <Typography
            variant="h3"
            sx={{ fontSize: { xs: 32, md: 42 }, color: "inherit" }}
          >
            Create an account
          </Typography>
          <Typography
            sx={{ mt: 1, mb: 3, color: darkMode ? "#AAB5CA" : "#758096" }}
          >
            Save services, send messages and keep track of your campus activity.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
          >
            Join UniNest
          </Button>
        </Paper>
      </Container>
    </>
  );
}

export function ServiceCard({ service }) {
  const { data, toggleFavorite } = useApp();
  const [open, setOpen] = useState(false);
  const category = data.categories.find(
    (item) => item.id === service.categoryId,
  );
  const Icon = iconMap[service.icon] || SchoolRoundedIcon;
  const favorite = (data.favorites || []).includes(service.id);
  return (
    <>
      <Card
        sx={{
          height: "100%",
          transition: "transform .2s, box-shadow .2s",
          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 18px 42px rgba(23,32,51,.10)",
          },
        }}
      >
        <CardContent
          sx={{
            p: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                bgcolor: "primary.light",
                color: "primary.main",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Icon />
            </Box>
            <Button
              size="small"
              aria-label={
                favorite
                  ? `Remove ${service.name} from saved services`
                  : `Save ${service.name}`
              }
              onClick={() => toggleFavorite(service.id)}
              sx={{
                minWidth: 44,
                px: 0,
                color: favorite ? "secondary.main" : "text.secondary",
              }}
            >
              {favorite ? "★" : "☆"}
            </Button>
          </Stack>
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
            {service.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.7, flexGrow: 1 }}
          >
            {service.description}
          </Typography>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              mt: 2,
            }}
          >
            <Typography variant="caption" color="primary.main" fontWeight={800}>
              {category?.name}
            </Typography>
            <Typography
              variant="caption"
              color={
                service.status === "Available" ? "success.main" : "warning.main"
              }
            >
              {service.status}
            </Typography>
          </Stack>
          <Button
            sx={{ mt: 2, px: 0, justifyContent: "flex-start" }}
            onClick={() => setOpen(true)}
            endIcon={<ArrowForwardRoundedIcon />}
          >
            View details
          </Button>
        </CardContent>
      </Card>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{service.name}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ py: 1 }}>
            <Typography color="text.secondary">
              {service.description}
            </Typography>
            <Typography>
              <strong>Category:</strong> {category?.name}
            </Typography>
            <Typography>
              <strong>Status:</strong> {service.status}
            </Typography>
            <Button variant="contained" component={Link} to="/login">
              Sign in to connect
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function AboutPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 9 }}>
      <Typography variant="overline" color="primary.main" fontWeight={800}>
        ABOUT UNINEST
      </Typography>
      <Typography
        variant="h2"
        sx={{ maxWidth: 760, mt: 1, mb: 3, fontSize: { xs: 38, md: 54 } }}
      >
        A clear starting point for university services.
      </Typography>
      <Typography
        color="text.secondary"
        sx={{ maxWidth: 760, lineHeight: 1.8, mb: 7 }}
      >
        UniNest brings useful campus information into one service directory.
        Students can find support, check current opportunities and contact the
        university team.
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {[
          [
            "Our purpose",
            "Make university services easier to find and understand.",
          ],
          [
            "Our aim",
            "Help each student reach the right support without searching several different places.",
          ],
          ["Our approach", "Useful. Inclusive. Clear. Easy to explain."],
          [
            "What is available",
            "Academic support, career opportunities, wellbeing resources and student activities.",
          ],
        ].map(([title, text]) => (
          <Card key={title}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5">{title}</Typography>
              <Typography color="text.secondary" mt={1}>
                {text}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Typography variant="h4" mt={8} mb={3}>
        Project team
      </Typography>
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
        {[
          ["AH", "Amina Hassan", "Product & Community"],
          ["JL", "Jordan Lee", "Student Experience"],
          ["MT", "Maya Thompson", "Campus Partnerships"],
        ].map(([initial, name, role]) => (
          <Card key={name}>
            <CardContent sx={{ textAlign: "center", p: 4 }}>
              <Avatar
                sx={{
                  mx: "auto",
                  width: 72,
                  height: 72,
                  bgcolor: "primary.main",
                  mb: 2,
                }}
              >
                {initial}
              </Avatar>
              <Typography fontWeight={800}>{name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {role}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}

export function ServicesPage() {
  const { data } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("name");
  const filtered = data.services
    .filter((item) => {
      const categoryName =
        data.categories.find((entry) => entry.id === item.categoryId)?.name ||
        "";
      const searchText =
        `${item.name} ${item.description} ${categoryName}`.toLowerCase();
      const matchesQuery = !query || searchText.includes(query.toLowerCase());
      return (
        matchesQuery &&
        (!category || item.categoryId === category) &&
        (!status || item.status === status)
      );
    })
    .sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return a.name.localeCompare(b.name);
    });
  return (
    <Container maxWidth="lg" sx={{ py: 9 }}>
      <Typography variant="overline" color="primary.main" fontWeight={800}>
        UNIVERSITY SERVICES
      </Typography>
      <Typography
        variant="h2"
        sx={{ mt: 1, mb: 4, fontSize: { xs: 38, md: 52 } }}
      >
        Find the support you need
      </Typography>
      <Paper sx={{ p: 2, mb: 4 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          <TextField
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services"
            slotProps={{
              input: {
                startAdornment: (
                  <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} />
                ),
              },
            }}
          />
          <FormControl>
            <InputLabel>Category</InputLabel>
            <Select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="">All categories</MenuItem>
              {data.categories.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <InputLabel>Status</InputLabel>
            <Select
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="">All statuses</MenuItem>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Upcoming">Upcoming</MenuItem>
            </Select>
          </FormControl>
          <FormControl>
            <InputLabel>Sort</InputLabel>
            <Select
              label="Sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <MenuItem value="name">Name A–Z</MenuItem>
              <MenuItem value="newest">Newest</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>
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
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </Box>
      ) : (
        <Paper sx={{ p: 6, textAlign: "center" }}>
          <SearchRoundedIcon sx={{ fontSize: 48, color: "text.disabled" }} />
          <Typography variant="h6" mt={1}>
            Nothing matches just yet
          </Typography>
          <Typography color="text.secondary">
            Try a broader search or clear one of your filters.
          </Typography>
          <Button
            sx={{ mt: 2 }}
            onClick={() => {
              setQuery("");
              setCategory("");
              setStatus("");
            }}
          >
            Clear filters
          </Button>
        </Paper>
      )}
    </Container>
  );
}

export function ContactPage() {
  const { addMessage, notify } = useApp();
  const [values, setValues] = useState({ email: "", subject: "", content: "" });
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(values.email))
      return setError("Enter a valid email address.");
    if (!values.subject.trim() || !values.content.trim())
      return setError("Please add both a subject and a message.");
    addMessage({
      id: `m-${Date.now()}`,
      userId: "contact",
      subject: values.subject.trim(),
      content: `${values.content.trim()}\n\nContact email: ${values.email.trim()}`,
      status: "Pending",
      adminReply: "",
      createdAt: new Date().toISOString(),
    });
    setValues({ email: "", subject: "", content: "" });
    setError("");
    notify("Thanks! Your message has been sent to the UniNest team.");
  };
  return (
    <Container maxWidth="lg" sx={{ py: 9 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: ".8fr 1.2fr" },
          gap: 6,
        }}
      >
        <Box>
          <Typography variant="overline" color="primary.main" fontWeight={800}>
            CONTACT
          </Typography>
          <Typography
            variant="h2"
            sx={{ mt: 1, mb: 2, fontSize: { xs: 38, md: 52 } }}
          >
            We’re here to help.
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
            Ask a question, share feedback or tell us how UniNest can support
            your campus.
          </Typography>
          <Stack spacing={2} mt={4}>
            <Box>
              <Typography fontWeight={800}>Email</Typography>
              <Typography color="text.secondary">hello@uninest.edu</Typography>
            </Box>
            <Box>
              <Typography fontWeight={800}>Student support</Typography>
              <Typography color="text.secondary">
                Monday–Friday, 9:00–17:00
              </Typography>
            </Box>
          </Stack>
        </Box>
        <Paper component="form" onSubmit={submit} sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h5" mb={3}>
            Send us a message
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Email address"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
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
            {error && (
              <Typography color="error.main" variant="body2">
                {error}
              </Typography>
            )}
            <Button
              type="submit"
              variant="contained"
              sx={{ alignSelf: "flex-start" }}
            >
              Send message
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
}
