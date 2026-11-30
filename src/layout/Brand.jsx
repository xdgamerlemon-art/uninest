import { Box, Typography } from "@mui/material";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import { Link } from "react-router-dom";

export default function Brand({ compact = false }) {
  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        color: "inherit",
        textDecoration: "none",
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: "12px",
          display: "grid",
          placeItems: "center",
          bgcolor: "primary.main",
          color: "white",
          boxShadow: "0 8px 18px rgba(49,87,213,.22)",
        }}
      >
        <SchoolRoundedIcon />
      </Box>
      {!compact && (
        <Typography
          variant="h6"
          sx={{ fontWeight: 850, letterSpacing: "-.04em" }}
        >
          UniNest
        </Typography>
      )}
    </Box>
  );
}
