import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { alpha, useTheme } from "@mui/material/styles";

const InteractiveCanvas = () => {
  const theme = useTheme();

  return (
    <LayoutWrapper
      sx={{
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",

        background: `linear-gradient(
          to bottom,
          ${theme.palette.background.paper} 0%,
          ${theme.palette.background.default} 100%
        )`,
      }}
    >
      <LayoutContainer
        sx={(theme) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: theme.layoutSpacing.md,
        })}
      >
        {/* Section Header */}
        <Box
          sx={(theme) => ({
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: theme.layoutSpacing.xs,
          })}
        >
          <Typography
            variant="body1"
            color="primary"
            sx={{ fontWeight: 600 }}
          >
            INTERACTIVE CANVAS
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 650,
              letterSpacing: "-0.035em",
            }}
          >
            Connect your ideas.
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              maxWidth: "640px",
              lineHeight: 1.7,
            }}
          >
            Visualize your plans, connect tasks, and capture ideas
            on a flexible canvas built for your projects.
          </Typography>
        </Box>

        {/* Canvas Showcase */}
        <Box
          sx={{
            position: "relative",
            isolation: "isolate",
            width: "100%",

            // Decorative background glow
            "&::before": {
              content: '""',
              position: "absolute",
              inset: "-64px",
              zIndex: -1,
              pointerEvents: "none",

              background: `radial-gradient(
                ellipse at center,
                ${alpha(theme.palette.primary.main, 0.12)} 0%,
                transparent 70%
              )`,
            },
          }}
        >
          <Box
            sx={{
              width: "100%",
              overflow: "hidden",
              borderRadius: {
                xs: "8px",
                md: "16px",
              },

              border: `1px solid ${alpha(
                theme.palette.text.primary,
                0.15,
              )}`,

              boxShadow: `0 24px 64px ${alpha(
                theme.palette.common.black,
                theme.palette.mode === "dark" ? 0.25 : 0.08,
              )}`,

              backgroundColor: "background.paper",
            }}
          >
            <Box
              component="img"
              src={`/images/6.${theme.palette.mode}.webp`}
              alt="NexSpace Interactive Canvas"
              draggable={false}
              loading="lazy"
              decoding="async"
              sx={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "16 / 9",
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>

        {/* Feature Highlights */}
        <Box
          sx={(theme) => ({
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            alignItems: "center",
            justifyContent: "center",
            gap: theme.layoutSpacing.md,
          })}
        >
          {[
            "Visual planning",
            "Connected tasks",
            "Flexible notes",
          ].map((feature) => (
            <Box
              key={feature}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Box
                sx={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "primary.main",
                }}
              />

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {feature}
              </Typography>
            </Box>
          ))}
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default InteractiveCanvas;