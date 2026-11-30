import { Box, Button, Typography } from "@mui/material";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import { Link } from "react-router-dom";

export default function NotFound({ unauthorized = false }) {
  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "grid",
        placeContent: "center",
        textAlign: "center",
        p: 3,
      }}
    >
      <SearchOffRoundedIcon
        sx={{ fontSize: 64, color: "text.disabled", mx: "auto" }}
      />
      <Typography variant="h3" mt={2}>
        {unauthorized ? "You don’t have access here" : "This page wandered off"}
      </Typography>
      <Typography color="text.secondary" mt={1} mb={3}>
        {unauthorized
          ? "Your account is not allowed to open this area."
          : "We could not find the page you were looking for."}
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Back to UniNest
      </Button>
    </Box>
  );
}
