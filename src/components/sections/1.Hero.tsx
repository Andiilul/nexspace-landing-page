import { Box, Stack, Typography } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";

const HeroWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  isolation: "isolate",
  overflow: "hidden",

  display: "flex",
  width: "100%",
  height: "768px",
  padding: "48px",

  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",

  backgroundColor: theme.palette.background.paper,

  // Dot pattern

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    pointerEvents: "none",
    backgroundImage: `radial-gradient(${alpha(theme.palette.text.secondary, 0.45)} 1.5px, transparent 1.5px)`,
    backgroundSize: "28px 28px",
    maskImage: "radial-gradient(ellipse at 75% 50%, black 0%, transparent 85%)",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    pointerEvents: "none",
    background: `radial-gradient(ellipse at 75% 50%, ${alpha(theme.palette.primary.main, 0.15)} 0%, transparent 50%)`,
  },
}));


const HeroContainer = styled(Box)({
  display: "flex",
  width: "100%",
  height: "100%",
  justifyContent: "space-between",
  maxWidth: "1280px",
});

const Hero = () => {
  return (
    <HeroWrapper sx={{
      userSelect:"none"
    }}>
      <HeroContainer>
        <Stack
          spacing={4}
          sx={{
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <Typography
            sx={{
              color: "primary.main",
              fontWeight: 600,
            }}
          >
            PERSONAL DESKTOP WORKSPACE
          </Typography>

          <Stack>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "text.primary",
              }}
            >
              Big ideas start
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "text.primary",
              }}
            >
              with a little
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "primary.main",
                letterSpacing: "-0.375rem",
                fontFamily: "Inter",
              }}
            >
              space.
            </Typography>
          </Stack>

          <Typography variant="h6" sx={{ color: "text.secondary" }}>
            Your own little universe - Made for focused work
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          <img
            style={{
              height: "360px",
            }}
            src="/logo/Logo%20Icon%20Only.svg"
            alt="NexSpace"
          />

          <Typography
            variant="h2"
            sx={{
              fontWeight: 600,
              letterSpacing: "0px",
              color: "primary.main",
            }}
          >
            Nexspace.
          </Typography>
        </Box>
      </HeroContainer>
    </HeroWrapper>
  );
};

export default Hero;