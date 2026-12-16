import { styled } from "@mui/material/styles";
import { Link } from "react-router";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const NotFoundWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  minHeight: "720px",
  padding: "48px 24px",
  textAlign: "center",
  backgroundColor: theme.palette.background.default,
}));

const ErrorCode = styled(Typography)(({ theme }) => ({
  fontSize: "180px",
  fontWeight: 800,
  fontFamily: "Inter, sans-serif",
  letterSpacing: "-0.08em",
  lineHeight: 1,
  color: theme.palette.primary.main,
  userSelect: "none",

  [theme.breakpoints.down("sm")]: {
    fontSize: "100px",
  },
}));

const HomeButton = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",

  padding: "12px 24px",
  borderRadius: "8px",

  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,

  fontSize: "14px",
  fontWeight: 600,
  textDecoration: "none",

  transition: "background-color 200ms ease, transform 200ms ease",

  "&:hover": {
    backgroundColor: theme.palette.primary.light,
    transform: "translateY(-2px)",
  },

  "&:active": {
    transform: "translateY(0)",
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: "4px",
  },
}));

const NotFoundPage = () => {
  return (
    <NotFoundWrapper>
      <Stack spacing={3} sx={{ alignItems: "center" }}>
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "12px",
            letterSpacing: "0.15em",
            fontWeight: 500,
          }}
        >
          ERROR / PAGE NOT FOUND
        </Typography>

        <ErrorCode>404</ErrorCode>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            letterSpacing: "-0.04em",
          }}
        >
          Lost in space.
        </Typography>

        <Typography sx={{ color: "text.secondary" }}>
          The page you're looking for doesn't exist.
        </Typography>

        <HomeButton to="/">
          <ArrowBackRoundedIcon fontSize="small" />
          Back to home
        </HomeButton>
      </Stack>
    </NotFoundWrapper>
  );
};

export default NotFoundPage;