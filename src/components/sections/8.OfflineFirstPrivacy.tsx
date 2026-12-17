import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import WifiOffRounded from "@mui/icons-material/WifiOffRounded";
import StorageOutlined from "@mui/icons-material/StorageOutlined";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";

import { alpha } from "@mui/material/styles";

const features = [
  {
    title: "Work offline",
    description:
      "Keep working on your projects, even without an internet connection.",
    icon: WifiOffRounded,
  },
  {
    title: "Local storage",
    description:
      "Your workspace data is stored locally on your own device.",
    icon: StorageOutlined,
  },
  {
    title: "Own your data",
    description:
      "Stay in control of your workspace with local backup and restore.",
    icon: ShieldOutlined,
  },
];

const OfflineFirstPrivacy = () => {
  return (
    <LayoutWrapper
      sx={{
        backgroundColor: "background.default",
      }}
    >
      <LayoutContainer
        sx={(theme) => ({
          display: "flex",
          flexDirection: "column",
          gap: theme.layoutSpacing.lg,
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
            variant="h2"
            sx={{
              fontWeight: 650,
              letterSpacing: "-0.035em",
            }}
          >
            Local by design.
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Your workspace. Your device. Your data.
          </Typography>
        </Box>

        {/* Features */}
        <Box
          sx={(theme) => ({
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "center",
            gap: theme.layoutSpacing.md,
          })}
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Box
                key={feature.title}
                sx={(theme) => ({
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  minWidth: 0,
                  alignItems: "center",
                  textAlign: "center",
                  gap: theme.layoutSpacing.sm,
                  padding: theme.layoutSpacing.sm,
                })}
              >
                {/* Icon */}
                <Box
                  sx={(theme) => ({
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,

                    width: {
                      xs: "56px",
                      md: "72px",
                    },

                    height: {
                      xs: "56px",
                      md: "72px",
                    },

                    fontSize: {
                      xs: "28px",
                      md: "36px",
                    },

                    borderRadius: "18px",
                    color: "primary.main",
                    backgroundColor:
                      theme.palette.primary.contrastText,

                    border: `1px solid ${alpha(
                      theme.palette.primary.main,
                      0.12,
                    )}`,
                  })}
                >
                  <Icon fontSize="inherit" />
                </Box>

                {/* Content */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600 }}
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                      maxWidth: "320px",
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default OfflineFirstPrivacy;