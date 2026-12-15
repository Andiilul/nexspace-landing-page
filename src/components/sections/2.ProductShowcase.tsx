import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";
import { Box, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

const ProductShowcase = () => {
  const theme = useTheme();


  return (
    <LayoutWrapper
      sx={{
        backgroundColor: "background.paper",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <LayoutContainer
        sx={{
          display: "flex",
          gap: "16px",
          flexDirection: "column",
          //Laptop
          ['@media (min-width: 1024px)']: {
            gap: "32px",

          },
          //Tablet
          ['@media (min-width: 768px)']: {
            gap: "24px",

          },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            //Laptop
            ['@media (min-width: 1024px)']: {

            },
            //Tablet
            ['@media (min-width: 768px)']: {
              alignItems: "normal",

            },
          }}
        >
          <Typography variant="body1" color="primary" sx={{
            fontWeight: "600"
          }}>
            THE WORKSPACE
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              //Laptop
              ['@media (min-width: 1024px)']: {

              },
              //Tablet
              ['@media (min-width: 768px)']: {
                flexDirection: "row",

              },
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 690,
                textAlign: "center",
                //Laptop
                ['@media (min-width: 1024px)']: {

                },
                //Tablet
                ['@media (min-width: 768px)']: {
                  textAlign: "left"
                },
              }}
            >
              A better space
              <br />
              to do your best work.
            </Typography>

            <Typography variant="body1" sx={{
              fontWeight: "600",
              textAlign: "center",
              //Laptop
              ['@media (min-width: 1024px)']: {

              },
              //Tablet
              ['@media (min-width: 768px)']: {
                textAlign: "left"
              },
            }}>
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
            isolation: "isolate",
            display: "flex",
            width: "100%",

            // Background gradient
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              bottom: "-128px",
              left: "50%",
              width: "100vw",
              transform: "translateX(-50%)",
              zIndex: -1,
              pointerEvents: "none",

              background: `linear-gradient(
                to bottom,
                ${alpha(theme.palette.primary.light, 0)} 0%,
                ${alpha(theme.palette.primary.light, 0.2)} 100%
              )`,
            },
          }}
        >
          <Box sx={{
            border: `solid 2px ${alpha(theme.palette.text.primary, 0.2)}`,
            borderRadius: "12px",
            overflow: "clip"
          }}>
            <Box
              component="img"
              src={`/images/2.Product-Showcase A ${theme.palette.mode}.png`}
              alt="NexSpace Product Showcase"
              sx={{
                display: "block",
                width: "100%",
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default ProductShowcase;