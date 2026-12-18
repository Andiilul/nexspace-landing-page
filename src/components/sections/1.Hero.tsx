import { alpha, styled } from "@mui/material/styles";

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const HeroWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  isolation: "isolate",
  overflow: "hidden",
  display: "flex",
  width: "100%",
  boxSizing: "border-box",
  padding: theme.spacing(6, 3),
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: theme.palette.background.paper,

  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(8, 4),
  },

  [theme.breakpoints.up("md")]: {
    minHeight: 768,
    padding: theme.spacing(6),
  },

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    pointerEvents: "none",
    backgroundImage: `radial-gradient(
      ${alpha(theme.palette.text.secondary, 0.45)} 1.5px,
      transparent 1.5px
    )`,
    backgroundSize: "28px 28px",
    maskImage:
      "radial-gradient(ellipse at 75% 50%, black 0%, transparent 85%)",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    pointerEvents: "none",
    background: `radial-gradient(
      ellipse at 75% 50%,
      ${alpha(theme.palette.primary.main, 0.15)} 0%,
      transparent 50%
    )`,
  },
}));

const HeroContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  maxWidth: 1280,
  gap: theme.spacing(6),

  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
    gap: theme.spacing(4),
  },
}));

const Hero = () => {


  return (
    <HeroWrapper sx={{ userSelect: "none" }}>
      <HeroContainer>
        <Stack
          sx={{
            flex: { md: "1 1 55%" },
            minWidth: 0,
            gap: { xs: 3, md: 4 },
            justifyContent: "center",
            alignItems: { xs: "center", md: "flex-start" },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Typography
            sx={{
              color: "primary.main",
              fontWeight: 600,
              fontSize: { xs: "0.75rem", sm: "0.875rem", md: "1rem" },
              letterSpacing: "0.08em",
            }}
          >
            PERSONAL DESKTOP WORKSPACE
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              fontSize: {
                xs: "2.5rem",
                sm: "3.5rem",
                md: "3.75rem",
                lg: "4.5rem",
              },
              lineHeight: 1.1,
              letterSpacing: "-0.04em",
            }}
          >
            Big ideas start
            <br />
            with a little
            <br />
            <Box
              component="span"
              sx={{
                color: "primary.main",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "-0.07em",
              }}
            >
              space.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" },
              lineHeight: 1.6,
              maxWidth: 480,
            }}
          >
            Your own little universe — Made for focused work
          </Typography>
        </Stack>

        <Stack
          sx={{
            minWidth: 0,
            width: { xs: "100%", md: "auto" },
            gap: 2,
            justifyContent: "center",
            alignItems: "center",
            display: { xs: "none", md: "block" },
          }}
        >
          <Box
            component="img"
            src="/logo/Logo%20Icon%20Only.svg"
            alt="NexSpace"
            draggable={false}
            sx={{
              display: "block",
              width: "100%",
              maxWidth: { xs: 200, sm: 280, md: 360 },
              height: "auto",
              objectFit: "contain",

            }}
          />

          <Typography
            component="p"
            variant="h2"
            sx={{
              fontWeight: 600,
              letterSpacing: "-4px",
              color: "primary.main",
              width: "100%",
              textAlign: "center"
            }}
          >
            Nexspace.
          </Typography>
        </Stack>
      </HeroContainer>
    </HeroWrapper>
  );
};

export default Hero;