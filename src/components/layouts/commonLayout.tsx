import { styled } from "@mui/material/styles";
import Box from '@mui/material/Box';

export const LayoutWrapper = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  boxSizing: "border-box",

  // Mobile
  padding: "32px 16px",

  // Tablet
  "@media (min-width: 768px)": {
    padding: "40px 24px",
  },

  // Laptop & Desktop
  "@media (min-width: 1024px)": {
    padding: "48px 48px",
  },
}));

export const LayoutContainer = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  maxWidth: "1280px",
  marginInline: "auto",
  boxSizing: "border-box",
}));