import { useState, useRef, useEffect } from "react";
import { alpha, styled } from "@mui/material/styles";

import GitHubIcon from "@mui/icons-material/GitHub";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

/* =========================================================
   ANIMATION CONFIGURATION
========================================================= */

const ANIMATION = {
  duration: "450ms",
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  collapseDelay: 800,
};

/* =========================================================
   NAVBAR WRAPPER
========================================================= */

const NavbarWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  position: "fixed",
  bottom: 0,
  left: 0,
  right: 0,

  padding: "24px",
  zIndex: theme.zIndex.appBar,
  pointerEvents: "none",
}));

/* =========================================================
   NAVBAR CONTAINER
========================================================= */

const NavbarContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  width: "160px",
  maxWidth: "100%",
  height: "60px",

  borderRadius: "12px",
  boxSizing: "border-box",

  backgroundColor: alpha(theme.palette.background.paper, 0.8),
  backdropFilter: "blur(4px)",
  WebkitBackdropFilter: "blur(4px)",

  border: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
  boxShadow: `0 8px 32px ${alpha(
    theme.palette.common.black,
    0.15,
  )}`,

  pointerEvents: "auto",
  userSelect: "none",
  overflow: "hidden",

  transition: `
    width ${ANIMATION.duration} ${ANIMATION.easing},
    height ${ANIMATION.duration} ${ANIMATION.easing},
    border-radius ${ANIMATION.duration} ${ANIMATION.easing},
    box-shadow ${ANIMATION.duration} ${ANIMATION.easing}
  `,

  '&[data-expanded="true"]': {
    width: "960px",

    boxShadow: `0 12px 48px ${alpha(
      theme.palette.common.black,
      0.25,
    )}`,
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
}));

/* =========================================================
   ANIMATED CONTENT
========================================================= */

const AnimatedContent = styled(Box)({
  position: "absolute",
  inset: 0,

  display: "flex",
  alignItems: "center",

  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",

  transform: "translateY(6px) scale(0.98)",

  transition: `
    opacity 120ms ease,
    transform 180ms ease,
    visibility 0ms linear 180ms
  `,

  '&[data-active="true"]': {
    opacity: 1,
    visibility: "visible",
    pointerEvents: "auto",

    transform: "translateY(0) scale(1)",

    transition: `
      opacity 220ms ease 160ms,
      transform 300ms ${ANIMATION.easing} 120ms,
      visibility 0ms
    `,
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    transform: "none",
  },
});

/* =========================================================
   COLLAPSED CONTENT
========================================================= */

const CollapsedContent = styled(AnimatedContent)({
  justifyContent: "center",
  gap: "8px",
  padding: "8px",
});

/* =========================================================
   EXPANDED CONTENT
========================================================= */

const ExpandedContent = styled(AnimatedContent)({
  justifyContent: "space-between",
  gap: "24px",
  padding: "8px 16px",
  whiteSpace: "nowrap",
});

/* =========================================================
   BRAND
========================================================= */

const NavbarBrandContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  cursor: "pointer",
  flexShrink: 0,
});

const NavbarLogo = styled("img")({
  width: "24px",
  height: "24px",
  objectFit: "contain",
  userSelect: "none",
});

const NavbarBrand = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontSize: "22px",
  fontWeight: 700,
  letterSpacing: "-0.05em",
  whiteSpace: "nowrap",
}));

/* =========================================================
   NAVIGATION MENU
========================================================= */

const NavbarMenu = styled("nav")({
  display: "flex",
  alignItems: "center",
  gap: "4px",
});

const NavButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textTransform: "none",
  fontSize: "14px",
  fontWeight: 500,

  padding: "8px 14px",
  borderRadius: "6px",

  transition: `
    color 150ms ease,
    background-color 150ms ease
  `,

  "&:hover": {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.action.hover,
  },
}));

/* =========================================================
   NAVBAR ACTIONS
========================================================= */

const NavbarActions = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  flexShrink: 0,
});

const GitHubButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,

  transition: `
    color 150ms ease,
    background-color 150ms ease
  `,

  "&:hover": {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.action.hover,
  },
}));

const Separator = styled(Box)(({ theme }) => ({
  width: "1px",
  height: "24px",
  backgroundColor: theme.palette.divider,
  flexShrink: 0,
}));

const DownloadButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 600,
  fontSize: "14px",

  padding: "8px 16px",
  borderRadius: "6px",

  boxShadow: "none",
  whiteSpace: "nowrap",

  transition: `
    background-color 150ms ease,
    transform 150ms ease
  `,

  "&:hover": {
    backgroundColor: theme.palette.primary.light,
    boxShadow: "none",
  },

  "&:active": {
    transform: "scale(0.96)",
  },
}));

/* =========================================================
   COLLAPSED BUTTONS
========================================================= */

const CollapsedButton = styled(IconButton)(({ theme }) => ({
  width: "42px",
  height: "42px",
  borderRadius: "8px",
  flexShrink: 0,

  color: theme.palette.text.secondary,

  transition: `
    color 150ms ease,
    background-color 150ms ease,
    transform 200ms ${ANIMATION.easing}
  `,

  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.action.hover,
    transform: "scale(1.08)",
  },

  "&:active": {
    transform: "scale(0.92)",
  },
}));

const CollapsedDownloadButton = styled(CollapsedButton)(
  ({ theme }) => ({
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,

    "&:hover": {
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.primary.contrastText,
    },
  }),
);

/* =========================================================
   NAVBAR COMPONENT
========================================================= */

const DesktopNavbar = () => {
  const [expanded, setExpanded] = useState(false);

  const collapseTimeout = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  /* Cancel pending collapse */

  const clearCollapseTimeout = () => {
    if (collapseTimeout.current !== null) {
      clearTimeout(collapseTimeout.current);
      collapseTimeout.current = null;
    }
  };

  /* Expand immediately */

  const handleExpand = () => {
    clearCollapseTimeout();
    setExpanded(true);
  };

  /* Collapse after delay */

  const handleMouseLeave = () => {
    clearCollapseTimeout();

    if (!expanded) return;

    collapseTimeout.current = setTimeout(() => {
      setExpanded(false);
      collapseTimeout.current = null;
    }, ANIMATION.collapseDelay);
  };

  /* Cancel collapse when cursor returns */

  const handleMouseEnter = () => {
    clearCollapseTimeout();
  };

  /* Collapse immediately */

  const handleCollapse = () => {
    clearCollapseTimeout();
    setExpanded(false);
  };

  /* Cleanup timeout on unmount */

  useEffect(() => {
    return () => {
      if (collapseTimeout.current !== null) {
        clearTimeout(collapseTimeout.current);
      }
    };
  }, []);

  return (
    <NavbarWrapper>
      <NavbarContainer
        data-expanded={expanded}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            handleCollapse();
          }
        }}
      >
        {/* ===============================================
          COLLAPSED MODE
      =============================================== */}

        <CollapsedContent
          data-active={!expanded}
          aria-hidden={expanded}
          inert={expanded}
        >
          <CollapsedButton aria-label="NexSpace">
            <NavbarLogo
              src="/logo/Logo%20Icon%20Only.svg"
              alt="NexSpace"
            />
          </CollapsedButton>

          <CollapsedButton
            onMouseEnter={handleExpand}
            onClick={handleExpand}
            aria-label="Expand navigation"
            aria-expanded={expanded}
          >
            <MenuRoundedIcon />
          </CollapsedButton>

          <CollapsedDownloadButton aria-label="Download NexSpace">
            <DownloadRoundedIcon />
          </CollapsedDownloadButton>
        </CollapsedContent>

        {/* ===============================================
          EXPANDED MODE
      =============================================== */}

        <ExpandedContent
          data-active={expanded}
          aria-hidden={!expanded}
          inert={!expanded}
        >
          <NavbarBrandContainer>
            <NavbarLogo
              src="/logo/Logo%20Icon%20Only.svg"
              alt="NexSpace"
            />

            <NavbarBrand>nexspace.</NavbarBrand>
          </NavbarBrandContainer>

          <NavbarMenu>
            <NavButton>Overview</NavButton>
            <NavButton>Features</NavButton>
            <NavButton>Themes</NavButton>
          </NavbarMenu>

          <NavbarActions>
            <GitHubButton aria-label="GitHub">
              <GitHubIcon fontSize="small" />
            </GitHubButton>

            <Separator />

            <DownloadButton
              variant="contained"
              color="primary"
              startIcon={<DownloadRoundedIcon />}
            >
              Download
            </DownloadButton>
          </NavbarActions>
        </ExpandedContent>
      </NavbarContainer>
    </NavbarWrapper>
  );
};

/* =========================================================
   MOBILE NAVBAR
========================================================= */

const mobileMenu = [
  { label: "Overview", href: "/#overview" },
  { label: "Features", href: "/#features" },
  { label: "Themes", href: "/#themes" },
];

const MobileNavbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            sx={{ mr: 2 }}
          >
            <MenuRoundedIcon />
          </IconButton>

          <Box
            component="a"
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <NavbarLogo
              src="/logo/Logo%20Icon%20Only.svg"
              alt=""
            />
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, letterSpacing: "-0.05em" }}
            >
              nexspace.
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Reserve the height of the fixed AppBar. */}
      <Toolbar />

      <Drawer
        anchor="left"
        variant="temporary"
        open={drawerOpen}
        onClose={closeDrawer}
      >
        <Box
          component="nav"
          aria-label="Mobile navigation"
          sx={{ width: 260, maxWidth: "100vw" }}
        >
          <Toolbar>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <NavbarLogo
                src="/logo/Logo%20Icon%20Only.svg"
                alt=""
              />
              <NavbarBrand>nexspace.</NavbarBrand>
            </Box>
          </Toolbar>

          <Divider />

          <List>
            {mobileMenu.map(({ label, href }) => (
              <ListItem key={href} disablePadding>
                <ListItemButton
                  component="a"
                  href={href}
                  onClick={closeDrawer}
                >
                  <ListItemText primary={label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          <List>
            <ListItem disablePadding>
              <ListItemButton
                component="a"
                href="https://github.com/Andiilul"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeDrawer}
              >
                <ListItemText primary="GitHub" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

/* =========================================================
   RESPONSIVE NAVBAR
========================================================= */

const Navbar = () => {
  const medium = useMediaQuery("(min-width:768px)");

  return medium ? <DesktopNavbar /> : <MobileNavbar />;
};

export default Navbar;
