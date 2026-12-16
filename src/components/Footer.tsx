import { alpha, styled } from "@mui/material/styles";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/* =========================================================
   FOOTER LAYOUT
========================================================= */

const FooterWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",

  padding: "64px 48px 120px",
  backgroundColor: theme.palette.background.default,
  borderTop: `1px solid ${theme.palette.divider}`,

  [theme.breakpoints.down("sm")]: {
    padding: "48px 24px 120px",
  },
}));

const FooterContainer = styled(Box)({
  width: "100%",
  maxWidth: "1280px",

  display: "flex",
  flexDirection: "column",
  gap: "48px",
});

const FooterContent = styled(Box)(({ theme }) => ({
  width: "100%",
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr",
  gap: "48px",

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1.5fr 1fr 1fr",
    gap: "24px",
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr 1fr",
    gap: "40px 24px",
  },
}));

/* =========================================================
   BRAND
========================================================= */

const FooterBrandContainer = styled(Stack)(({ theme }) => ({
  alignItems: "flex-start",
  gap: "16px",

  [theme.breakpoints.down("sm")]: {
    gridColumn: "1 / -1",
  },
}));

const FooterBrand = styled("a")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  width: "fit-content",

  color: theme.palette.primary.main,
  fontFamily: '"Inter", sans-serif',
  fontSize: "32px",
  fontWeight: 800,
  letterSpacing: "-0.06em",
  lineHeight: 1,

  textDecoration: "none",
  userSelect: "none",
  transition: "color 180ms ease",

  "&:hover": {
    color: theme.palette.primary.light,
  },
}));

const BrandDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: 1.8,
}));

const BrandStatus = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginTop: "4px",
});

const StatusDot = styled("span")(({ theme }) => ({
  width: "6px",
  height: "6px",
  flexShrink: 0,

  borderRadius: "50%",
  backgroundColor: theme.palette.primary.main,

  boxShadow: `0 0 8px ${alpha(
    theme.palette.primary.main,
    0.3
  )}`,
}));

const StatusText = styled(Typography)(({ theme }) => ({
  fontSize: "12px",
  color: theme.palette.text.secondary,
}));

/* =========================================================
   FOOTER NAVIGATION
========================================================= */

const FooterGroup = styled(Stack)({
  alignItems: "flex-start",
  gap: "12px",
});

const GroupTitle = styled(Typography)(({ theme }) => ({
  fontSize: "15px",
  fontWeight: 600,
  color: theme.palette.text.primary,
  marginBottom: "6px",
}));

const FooterLink = styled("a")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  width: "fit-content",

  position: "relative",

  color: theme.palette.text.secondary,
  fontSize: "14px",
  fontWeight: 400,
  textDecoration: "none",

  transition: "color 180ms ease",

  "&::after": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: "-3px",

    width: "100%",
    height: "1px",
    backgroundColor: theme.palette.primary.main,

    transform: "scaleX(0)",
    transformOrigin: "left",
    transition: "transform 200ms ease",
  },

  "&:hover": {
    color: theme.palette.primary.main,

    "&::after": {
      transform: "scaleX(1)",
    },
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: "4px",
  },

  "& svg": {
    fontSize: "13px",
    opacity: 0.6,
    transition: "transform 180ms ease, opacity 180ms ease",
  },

  "&:hover svg": {
    transform: "translate(2px, -2px)",
    opacity: 1,
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",

    "&::after, & svg": {
      transition: "none",
    },
  },
}));

const HighlightLink = styled(FooterLink)(({ theme }) => ({
  color: theme.palette.primary.main,

  "&:hover": {
    color: theme.palette.primary.light,
  },
}));

/* =========================================================
   FOOTER BOTTOM
========================================================= */

const FooterBottom = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "16px",

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "8px",
  },
}));

const CopyrightText = styled(Typography)(({ theme }) => ({
  fontSize: "13px",
  fontWeight: 400,
  color: theme.palette.text.secondary,
}));

const DeveloperCredit = styled(Box)({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "6px",
});

const DeveloperLink = styled(FooterLink)(({ theme }) => ({
  fontSize: "13px",
  fontWeight: 500,
  color: theme.palette.primary.main,
}));

/* =========================================================
   FOOTER COMPONENT
========================================================= */

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterContainer>

        <FooterContent>

          {/* BRAND */}

          <FooterBrandContainer>
            <FooterBrand href="/">
              nexspace.
            </FooterBrand>

            <Box>
              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "text.primary",
                }}
              >
                Your own little universe.
              </Typography>

              <BrandDescription>
                Made for focused work.
              </BrandDescription>
            </Box>

            <BrandStatus>
              <StatusDot />

              <StatusText>
                Personal Desktop Workspace
              </StatusText>
            </BrandStatus>
          </FooterBrandContainer>

          {/* PRODUCT */}

          <FooterGroup>
            <GroupTitle>Product</GroupTitle>

            <FooterLink href="/#overview">
              Overview
            </FooterLink>

            <FooterLink href="/#features">
              Features
            </FooterLink>

            <FooterLink href="/#download">
              Download
            </FooterLink>
          </FooterGroup>

          {/* RESOURCES */}

          <FooterGroup>
            <GroupTitle>Resources</GroupTitle>

            <HighlightLink href="/releases">
              Release Notes
              <ArrowOutwardRoundedIcon />
            </HighlightLink>
            {/* 
            <HighlightLink href="/palette">
              Color Palette
              <ArrowOutwardRoundedIcon />
            </HighlightLink> */}

            <FooterLink
              href="https://github.com/Andiilul"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowOutwardRoundedIcon />
            </FooterLink>
          </FooterGroup>

        </FooterContent>

        <Divider />

        {/* COPYRIGHT & DEVELOPER */}

        <FooterBottom>
          <CopyrightText>
            © 2026 NexSpace.
          </CopyrightText>

          <DeveloperCredit>
            <CopyrightText>
              Designed & developed by
            </CopyrightText>

            <DeveloperLink
              href="https://github.com/Andiilul"
              target="_blank"
              rel="noopener noreferrer"
            >
              @Andiilul
              <ArrowOutwardRoundedIcon />
            </DeveloperLink>
          </DeveloperCredit>
        </FooterBottom>

      </FooterContainer>
    </FooterWrapper>
  );
};

export default Footer;