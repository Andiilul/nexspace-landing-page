import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";
import { alpha, useTheme } from "@mui/material/styles";

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const ProductShowcase = () => {
  const theme = useTheme();

  return (
    <LayoutWrapper
      sx={{
        backgroundColor: "background.default",
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",

        // Section background gradient
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",

          background: `linear-gradient(
            to bottom,
            ${theme.palette.background.paper} 0%,
            ${theme.palette.background.paper} 20%,
            ${alpha(theme.palette.primary.light, 0.2)} 45%,
            ${theme.palette.background.default} 100%
          )`,
        },
      }}
    >
      <LayoutContainer
        sx={{
          display: "flex",
          gap: "16px",
          flexDirection: "column",

          // Tablet
          "@media (min-width: 768px)": {
            gap: "24px",
          },

          // Laptop
          "@media (min-width: 1024px)": {
            gap: "32px",
          },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",

            "@media (min-width: 768px)": {
              alignItems: "normal",
            },
          }}
        >
          <Typography
            variant="body1"
            color="primary"
            sx={{
              fontWeight: 600,
            }}
          >
            THE WORKSPACE
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",

              "@media (min-width: 768px)": {
                flexDirection: "row",
              },
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 690,
                textAlign: "center",

                "@media (min-width: 768px)": {
                  textAlign: "left",
                },
              }}
            >
              A better space
              <br />
              to do your best work.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                textAlign: "center",

                "@media (min-width: 768px)": {
                  textAlign: "left",
                },
              }}
            >
              Plan your projects, organize your ideas,
              <br />
              and manage your development workflow
              <br />
              in one personal desktop workspace
            </Typography>
          </Box>
        </Box>

        {/* Screenshot */}
        <Box
          sx={{
            position: "relative",
            display: "flex",
            width: "100%",
            border: `solid 2px ${alpha(
              theme.palette.text.primary,
              0.2,
            )}`,
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <Box
            component="img"
            src={`/images/2.Product-Showcase A ${theme.palette.mode}.webp`}
            draggable={false}
            alt="NexSpace Product Showcase"
            sx={{
              display: "block",
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default ProductShowcase;