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
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Rating,
  Alert,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ChartTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";

function Stat({ label, value, color = "primary.main" }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h4" color={color}>
          {value}
        </Typography>
        <Typography color="text.secondary">{label}</Typography>
      </CardContent>
    </Card>
  );
}

export function AdminDashboard() {
  const { data } = useApp();
  const users = data.users.length,
    admins = data.users.filter((u) => u.role === "admin").length,
    pending = data.messages.filter((m) => m.status === "Pending").length,
    reviewsPending = data.reviews.filter((r) => r.status === "Pending").length;
  const categoryData = data.categories.map((c) => ({
    name: c.name,
    value: data.services.filter((s) => s.categoryId === c.id).length,
  }));
  return (
    <>
      <Typography variant="h4" mb={3}>
        Campus overview
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4,1fr)" },
          gap: 2,
          mb: 3,
        }}
      >
        <Stat label="Total users" value={users} />
        <Stat label="Administrators" value={admins} />
        <Stat label="Active services" value={data.services.length} />
        <Stat label="Pending messages" value={pending} color="warning.main" />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" },
          gap: 2,
          mb: 3,
        }}
      >
        <Stat
          label="Pending reviews"
          value={reviewsPending}
          color="warning.main"
        />
        <Stat
          label="Approved reviews"
          value={data.reviews.filter((r) => r.status === "Approved").length}
          color="success.main"
        />
        <Stat
          label="Recent registrations"
          value={
            data.users.filter(
              (u) => new Date(u.createdAt) > new Date("2026-01-01"),
            ).length
          }
        />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" mb={2}>
              Services by category
            </Typography>
            <Box sx={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <ChartTooltip />
                  <Bar dataKey="value" fill="#3157D5" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" mb={2}>
              Recent registrations
            </Typography>
            {data.users
              .slice(-4)
              .reverse()
              .map((u) => (
                <Stack
                  key={u.id}
                  direction="row"
                  sx={{ alignItems: "center" }}
                  spacing={1.5}
                  py={1.5}
                >
                  <Avatar
                    sx={{ bgcolor: "primary.light", color: "primary.main" }}
                  >
                    {u.name[0]}
                  </Avatar>
                  <Box>
                    <Typography fontWeight={750}>{u.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {u.role} · {new Date(u.createdAt).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Stack>
              ))}
          </CardContent>
        </Card>
      </Box>
    </>
  );
}

export function AdminUsers() {
  const { data, upsertUser, deleteUser, notify, addActivity } = useApp();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [sort, setSort] = useState("newest");
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const filtered = data.users
    .filter(
      (u) =>
        (!query ||
          `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase())) &&
        (!role || u.role === role),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : new Date(b.createdAt) - new Date(a.createdAt),
    );
  const save = () => {
    if (!edit.name.trim() || !edit.email.trim())
      return notify("Name and email are required.", "error");
    if (!/\S+@\S+\.\S+/.test(edit.email))
      return notify("Enter a valid email address.", "error");
    if (
      data.users.some(
        (u) =>
          u.id !== edit.id &&
          u.email.toLowerCase() === edit.email.toLowerCase(),
      )
    )
      return notify("Another account already uses that email.", "error");
    const original = data.users.find((u) => u.id === edit.id);
    if (
      original?.role === "admin" &&
      edit.role === "student" &&
      data.users.filter((u) => u.role === "admin").length === 1
    )
      return notify("Keep at least one administrator in the system.", "error");
    upsertUser(edit);
    addActivity("User updated", `${edit.name}'s account was updated.`);
    notify("Account details saved.");
    setEdit(null);
  };
  const remove = () => {
    const admins = data.users.filter((u) => u.role === "admin");
    if (confirm.role === "admin" && admins.length === 1) {
      notify("Keep at least one administrator in the system.", "error");
      setConfirm(null);
      return;
    }
    deleteUser(confirm.id);
    addActivity("User removed", `${confirm.name}'s account was removed.`);
    notify("The account and related records were removed.");
    setConfirm(null);
  };
  return (
    <>
      {" "}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{ justifyContent: "space-between", mb: 3 }}
      >
        <Box>
          <Typography variant="h4">Users</Typography>
          <Typography color="text.secondary">
            Manage UniNest accounts
          </Typography>
        </Box>
      </Stack>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1.5fr 1fr 1fr" },
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          placeholder="Search name or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <FormControl>
          <InputLabel>Role</InputLabel>
          <Select
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <MenuItem value="">All roles</MenuItem>
            <MenuItem value="student">Student</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>{" "}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel>Sort</InputLabel>
          <Select
            label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="newest">Newest</MenuItem>
            <MenuItem value="name">Name A-Z</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Card>
        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <Stack
                      direction="row"
                      sx={{ alignItems: "center" }}
                      spacing={1}
                    >
                      <Avatar
                        sx={{
                          width: 34,
                          height: 34,
                          bgcolor: "primary.light",
                          color: "primary.main",
                        }}
                      >
                        {u.name[0]}
                      </Avatar>
                      <Typography fontWeight={750}>{u.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={u.role}
                      color={u.role === "admin" ? "primary" : "default"}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => setEdit({ ...u })}>
                      <EditRoundedIcon fontSize="small" />
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      disabled={u.id === user.id}
                      onClick={() => setConfirm(u)}
                    >
                      <DeleteRoundedIcon fontSize="small" />
                    </Button>{" "}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Card>
      <Dialog open={!!edit} onClose={() => setEdit(null)} fullWidth>
        <DialogTitle>Edit user</DialogTitle>
        {edit && (
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField
                label="Name"
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
              <TextField
                label="Email"
                value={edit.email}
                onChange={(e) => setEdit({ ...edit, email: e.target.value })}
              />
              <FormControl>
                <InputLabel>Role</InputLabel>
                <Select
                  label="Role"
                  value={edit.role}
                  onChange={(e) => setEdit({ ...edit, role: e.target.value })}
                >
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Confirm
        open={!!confirm}
        title="Remove account?"
        text={`Remove ${confirm?.name}? Their messages and reviews will also be removed.`}
        onCancel={() => setConfirm(null)}
        onConfirm={remove}
      />
    </>
  );
}

export function AdminServices() {
  const { data, upsertService, deleteService, notify, addActivity } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("name");
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const blank = {
    id: "",
    name: "",
    description: "",
    categoryId: data.categories[0]?.id || "",
    status: "Available",
    icon: "School",
    createdAt: "",
  };
  const filtered = data.services
    .filter(
      (s) =>
        (!query || s.name.toLowerCase().includes(query.toLowerCase())) &&
        (!category || s.categoryId === category) &&
        (!status || s.status === status),
    )
    .sort((a, b) =>
      sort === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : a.name.localeCompare(b.name),
    );
  const save = () => {
    if (!edit.name.trim() || !edit.description.trim())
      return notify("Name and description are required.", "error");
    if (!edit.categoryId)
      return notify("Choose a category for this service.", "error");
    const item = {
      ...edit,
      id: edit.id || `s-${Date.now()}`,
      createdAt: edit.createdAt || new Date().toISOString(),
    };
    upsertService(item);
    addActivity(
      edit.id ? "Service updated" : "Service created",
      `${item.name} was ${edit.id ? "updated" : "added"}.`,
    );
    notify(edit.id ? "Service details saved." : "New service is live.");
    setEdit(null);
  };
  return (
    <>
      {" "}
      <Stack direction="row" sx={{ justifyContent: "space-between", mb: 3 }}>
        <Box>
          <Typography variant="h4">Services</Typography>
          <Typography color="text.secondary">
            Create and maintain campus services
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => setEdit({ ...blank })}
        >
          Add service
        </Button>
      </Stack>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "2fr 1fr 1fr 1fr" },
          gap: 2,
          mb: 2,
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
            <MenuItem value="Unavailable">Unavailable</MenuItem>
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel>Sort</InputLabel>
          <Select
            label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="name">Name A-Z</MenuItem>
            <MenuItem value="newest">Newest</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Card>
        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Service</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>
                    <Typography fontWeight={750}>{s.name}</Typography>
                  </TableCell>
                  <TableCell>
                    {data.categories.find((c) => c.id === s.categoryId)?.name}
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={s.status}
                      color={s.status === "Available" ? "success" : "warning"}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => setEdit({ ...s })}>
                      <EditRoundedIcon fontSize="small" />
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => setConfirm(s)}
                    >
                      <DeleteRoundedIcon fontSize="small" />
                    </Button>{" "}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Card>
      <Dialog open={!!edit} onClose={() => setEdit(null)} fullWidth>
        <DialogTitle>{edit?.id ? "Edit service" : "Add service"}</DialogTitle>
        {edit && (
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField
                label="Name"
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
              <TextField
                label="Description"
                multiline
                rows={3}
                value={edit.description}
                onChange={(e) =>
                  setEdit({ ...edit, description: e.target.value })
                }
              />
              <FormControl>
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  value={edit.categoryId}
                  onChange={(e) =>
                    setEdit({ ...edit, categoryId: e.target.value })
                  }
                >
                  {data.categories.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl>
                <InputLabel>Status</InputLabel>
                <Select
                  label="Status"
                  value={edit.status}
                  onChange={(e) => setEdit({ ...edit, status: e.target.value })}
                >
                  <MenuItem value="Available">Available</MenuItem>
                  <MenuItem value="Upcoming">Upcoming</MenuItem>
                  <MenuItem value="Unavailable">Unavailable</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Confirm
        open={!!confirm}
        title="Delete service?"
        text={`Remove ${confirm?.name} from UniNest?`}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          deleteService(confirm.id);
          notify("Service removed.");
          setConfirm(null);
        }}
      />
    </>
  );
}

export function AdminCategories() {
  const { data, upsertCategory, deleteCategory, notify } = useApp();
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const save = () => {
    if (!edit.name.trim()) return notify("Enter a category name.", "error");
    const duplicate = data.categories.some(
      (c) =>
        c.id !== edit.id &&
        c.name.toLowerCase() === edit.name.trim().toLowerCase(),
    );
    if (duplicate)
      return notify("A category with that name already exists.", "error");
    upsertCategory({
      ...edit,
      name: edit.name.trim(),
      id: edit.id || `c-${Date.now()}`,
    });
    notify(edit.id ? "Category updated." : "Category created.");
    setEdit(null);
  };
  return (
    <>
      <Stack direction="row" sx={{ justifyContent: "space-between", mb: 3 }}>
        <Box>
          <Typography variant="h4">Categories</Typography>
          <Typography color="text.secondary">
            Organize the UniNest service directory
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => setEdit({ id: "", name: "", description: "" })}
        >
          Add category
        </Button>
      </Stack>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(3,1fr)",
          },
          gap: 2,
        }}
      >
        {data.categories.map((c) => {
          const used = data.services.filter(
            (s) => s.categoryId === c.id,
          ).length;
          return (
            <Card key={c.id}>
              <CardContent>
                <Typography variant="h6">{c.name}</Typography>
                <Typography color="text.secondary" mt={1}>
                  {c.description}
                </Typography>
                <Typography
                  variant="caption"
                  color="primary.main"
                  display="block"
                  mt={2}
                >
                  {used} connected service{used === 1 ? "" : "s"}
                </Typography>
                <Stack direction="row" mt={2}>
                  <Button size="small" onClick={() => setEdit({ ...c })}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => setConfirm(c)}
                  >
                    Delete
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>
      <Dialog open={!!edit} onClose={() => setEdit(null)} fullWidth>
        <DialogTitle>{edit?.id ? "Edit category" : "Add category"}</DialogTitle>
        {edit && (
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField
                label="Name"
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
              <TextField
                label="Description"
                multiline
                rows={3}
                value={edit.description}
                onChange={(e) =>
                  setEdit({ ...edit, description: e.target.value })
                }
              />
            </Stack>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Confirm
        open={!!confirm}
        title="Delete category?"
        text={
          data.services.some((s) => s.categoryId === confirm?.id)
            ? "This category is still connected to services. Move or delete those services first."
            : "Remove this category from UniNest?"
        }
        confirmDisabled={data.services.some(
          (s) => s.categoryId === confirm?.id,
        )}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          deleteCategory(confirm.id);
          notify("Category removed.");
          setConfirm(null);
        }}
      />
    </>
  );
}

export function AdminMessages() {
  const { data, updateMessage, notify } = useApp();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState(null);
  const [reply, setReply] = useState("");
  const filtered = data.messages
    .filter(
      (m) =>
        (!search || m.subject.toLowerCase().includes(search.toLowerCase())) &&
        (!status || m.status === status),
    )
    .sort((a, b) =>
      sort === "subject"
        ? a.subject.localeCompare(b.subject)
        : new Date(b.createdAt) - new Date(a.createdAt),
    );
  const change = (m, patch) => {
    updateMessage(m.id, patch);
    notify(patch.status ? "Message status updated." : "Reply sent.");
  };
  return (
    <>
      <Typography variant="h4" mb={3}>
        Messages
      </Typography>{" "}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "2fr 1fr 1fr" },
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          placeholder="Search subject"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <FormControl>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="">All statuses</MenuItem>{" "}
            {["Pending", "Approved", "Rejected", "Replied"].map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel>Sort</InputLabel>
          <Select
            label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="newest">Newest</MenuItem>
            <MenuItem value="subject">Subject A-Z</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Card>
        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Subject</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((m) => {
                const sender = data.users.find((u) => u.id === m.userId);
                return (
                  <TableRow key={m.id}>
                    <TableCell>
                      <Typography fontWeight={750}>{m.subject}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {sender?.name || "Website visitor"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip size="small" label={m.status} />
                    </TableCell>
                    <TableCell>
                      {new Date(m.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        onClick={() => {
                          setView(m);
                          setReply(m.adminReply || "");
                        }}
                      >
                        View
                      </Button>{" "}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Box>
      </Card>
      <Dialog
        open={!!view}
        onClose={() => setView(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{view?.subject}</DialogTitle>
        {view && (
          <DialogContent>
            <Typography color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
              {view.content}
            </Typography>
            <Stack direction="row" spacing={1} mt={3}>
              <Button
                size="small"
                onClick={() => change(view, { status: "Approved" })}
              >
                Approve
              </Button>
              <Button
                size="small"
                color="error"
                onClick={() => change(view, { status: "Rejected" })}
              >
                Reject
              </Button>
              <Button
                size="small"
                onClick={() =>
                  change(view, {
                    status: "Replied",
                    adminReply:
                      reply ||
                      view.adminReply ||
                      "We have reviewed your message and will be in touch.",
                  })
                }
              >
                Mark reviewed
              </Button>
            </Stack>
            <TextField
              fullWidth
              label="Administrator reply"
              multiline
              rows={3}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              sx={{ mt: 2 }}
            />
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setView(null)}>Close</Button>
          <Button
            variant="contained"
            onClick={() => {
              change(view, {
                status: "Replied",
                adminReply: reply || "Thank you for your message.",
              });
              setView(null);
            }}
          >
            Send reply
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export function AdminReviews() {
  const { data, updateReview, deleteReview, notify } = useApp();
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [confirm, setConfirm] = useState(null);
  const filtered = data.reviews
    .filter((r) => !status || r.status === status)
    .sort((a, b) =>
      sort === "rating"
        ? b.rating - a.rating
        : new Date(b.createdAt) - new Date(a.createdAt),
    );
  const moderate = (review, next) => {
    updateReview(review.id, { status: next });
    notify(
      next === "Approved"
        ? "Review approved and published."
        : "Review rejected.",
    );
    setConfirm(null);
  };
  return (
    <>
      <Typography variant="h4" mb={3}>
        Reviews
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
        <FormControl sx={{ minWidth: 220 }}>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="">All statuses</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
            <MenuItem value="Rejected">Rejected</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 220 }}>
          <InputLabel>Sort</InputLabel>
          <Select
            label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="newest">Newest</MenuItem>
            <MenuItem value="rating">Highest rating</MenuItem>
          </Select>
        </FormControl>
      </Stack>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 2,
        }}
      >
        {filtered.map((r) => {
          const u = data.users.find((u) => u.id === r.userId);
          return (
            <Card key={r.id}>
              <CardContent>
                {" "}
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Stack direction="row" spacing={1.5}>
                    <Avatar
                      sx={{ bgcolor: "primary.light", color: "primary.main" }}
                    >
                      {u?.name?.[0] || "S"}
                    </Avatar>
                    <Box>
                      <Typography fontWeight={800}>
                        {u?.name || "Student"}
                      </Typography>
                      <Rating value={r.rating} readOnly size="small" />
                    </Box>
                  </Stack>
                  <Chip size="small" label={r.status} />
                </Stack>
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                  {r.comment}
                </Typography>
                <Stack direction="row" spacing={1} mt={2}>
                  <Button
                    size="small"
                    disabled={r.status === "Approved"}
                    onClick={() => setConfirm({ review: r, next: "Approved" })}
                  >
                    Approve
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    disabled={r.status === "Rejected"}
                    onClick={() => setConfirm({ review: r, next: "Rejected" })}
                  >
                    Reject
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => {
                      setConfirm({ review: r, next: "Deleted" });
                    }}
                  >
                    Delete
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>
      <Confirm
        open={!!confirm}
        title={
          confirm?.next === "Deleted" ? "Delete review?" : "Moderate review?"
        }
        text={`Change this review to ${confirm?.next?.toLowerCase() || "deleted"}?`}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          if (confirm.next === "Deleted") {
            deleteReview(confirm.review.id);
            notify("Review deleted.");
            setConfirm(null);
          } else moderate(confirm.review, confirm.next);
        }}
      />
    </>
  );
}

export function AdminReports() {
  const { data } = useApp();
  const messageData = ["Pending", "Approved", "Rejected", "Replied"].map(
    (name) => ({
      name,
      value: data.messages.filter((m) => m.status === name).length,
    }),
  );
  const userData = [
    {
      name: "Students",
      value: data.users.filter((u) => u.role === "student").length,
    },
    {
      name: "Admins",
      value: data.users.filter((u) => u.role === "admin").length,
    },
  ];
  const colors = ["#E6A23C", "#16A37B", "#DC4C4C", "#3157D5"];
  return (
    <>
      <Typography variant="h4" mb={3}>
        Reports
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" mb={2}>
              Account distribution
            </Typography>
            <Box sx={{ height: 280 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={userData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={70}
                    outerRadius={110}
                    label
                  >
                    {userData.map((_, i) => (
                      <Cell key={i} fill={colors[i]} />
                    ))}
                  </Pie>
                  <ChartTooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" mb={2}>
              Message statuses
            </Typography>
            <Box sx={{ height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={messageData}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <ChartTooltip />
                  <Bar dataKey="value" fill="#6C63FF" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}

export function AdminSettings() {
  const { resetData } = useApp();
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <Typography variant="h4" mb={3}>
        Settings
      </Typography>
      <Card sx={{ maxWidth: 760 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h6">Demo data</Typography>
          <Typography color="text.secondary" mt={1}>
            Restore the original UniNest users, services, categories, messages
            and reviews. This replaces changes saved in this browser.
          </Typography>
          <Alert severity="warning" sx={{ mt: 3 }}>
            This reset cannot be undone.
          </Alert>
          <Button
            variant="outlined"
            color="error"
            sx={{ mt: 3 }}
            onClick={() => setConfirm(true)}
          >
            Reset demo data
          </Button>
        </CardContent>
      </Card>
      <Confirm
        open={confirm}
        title="Reset all demo data?"
        text="The original sample state will replace your current changes."
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          resetData();
          setConfirm(false);
        }}
      />
    </>
  );
}

function Confirm({
  open,
  title,
  text,
  onCancel,
  onConfirm,
  confirmDisabled = false,
}) {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Typography>{text}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button
          disabled={confirmDisabled}
          variant="contained"
          color="error"
          onClick={onConfirm}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}
