import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";

import { alpha, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CreateOutlined from '@mui/icons-material/CreateOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import TerminalOutlined from '@mui/icons-material/TerminalOutlined';

const PillarsCard = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  position: "relative",
  overflow: "hidden",
  borderRadius: "16px",

  // border: `1px solid ${alpha(theme.palette.divider, 0.8)}`,

  // background: `linear-gradient(
  //   145deg,
  //   ${alpha(theme.palette.primary.main, 0.05)} 0%,
  //   ${theme.palette.background.paper} 65%
  // )`,

  transition: theme.transitions.create(
    ["transform", "border-color", "box-shadow"],
    {
      duration: 250,
      easing: theme.transitions.easing.easeInOut,
    },
  ),

  // Hover animation
  "@media (hover: hover) and (pointer: fine)": {
    "&:hover": {
      transform: "translateY(-4px)",
      // borderColor: alpha(theme.palette.primary.main, 0.45),
      // boxShadow: `0 8px 32px ${alpha(
      //   theme.palette.primary.main,
      //   0.06,
      // )}`
      // ,
    },

    "&:hover .pillar-icon": {
      backgroundColor: alpha(theme.palette.primary.main, 0.16),
      transform: "scale(1.05)",
    },
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",

    "&:hover": {
      transform: "none",
    },

    "&:hover .pillar-icon": {
      transform: "none",
    },
  },
}));

const PillarsIcon = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  width: "56px",
  height: "56px",
  flexShrink: 0,

  borderRadius: "12px",
  fontSize: "28px",

  color: theme.palette.primary.main,
  backgroundColor: alpha(theme.palette.primary.main, 0.08),
  border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,

  transition: theme.transitions.create(
    ["background-color", "transform"],
    {
      duration: 250,
    },
  ),

  [theme.breakpoints.up("md")]: {
    width: "64px",
    height: "64px",
    fontSize: "32px",
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
}));

const pillars = [
  {
    name: "Organize",
    desc: "Bring structure to your projects, tasks, and plans.",
    icon: <FolderOutlined color="primary" fontSize="inherit" />,
  },
  {
    name: "Create",
    desc: "Capture ideas and turn thoughts into something real.",
    icon: <CreateOutlined color="secondary" fontSize="inherit" />,
  },
  {
    name: "Build",
    desc: "Keep your development workflow in one workspace.",
    icon: <TerminalOutlined color="info" fontSize="inherit" />,
  },
];

const ProductIntroduction = () => {
  return (
    <LayoutWrapper
      sx={{
        backgroundColor: "background.default",
      }}
    >
      <LayoutContainer
        sx={(theme) => ({
          gap: theme.layoutSpacing.md,
        })}
      >
        {/* Introduction */}
        <Box
          sx={(theme) => ({
            display: "flex",
            flexDirection: "column",
            gap: theme.layoutSpacing.xs,
          })}
        >
          <Typography
            variant="body1"
            color="primary"
            sx={{
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            WHAT IS NEXSPACE?
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 650,
              letterSpacing: "-0.035em",
              lineHeight: 1.15,
            }}
          >
            More than a project manager.
            <br />
            Your own digital workspace.
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              maxWidth: "980px",
              lineHeight: 1.8,
            }}
          >
            NexSpace is a personal desktop workspace designed to bring
            your projects, ideas, plans, and development workflows
            together. A dedicated space for everything you work on,
            without the noise of scattered tools.
          </Typography>
        </Box>

        <Divider />

        {/* Three Pillars */}
        <Box
          sx={(theme) => ({
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, minmax(0, 1fr))",
            },

            alignItems: "stretch",
            gap: theme.layoutSpacing.sm,
          })}
        >
          {pillars.map((pillar) => (
            <PillarsCard
              key={pillar.name}
              sx={(theme) => ({
                padding: theme.layoutSpacing.sm,
                gap: theme.layoutSpacing.sm,
              })}
            >
              {/* Icon */}
              <PillarsIcon className="pillar-icon">
                {pillar.icon}
              </PillarsIcon>

              {/* Content */}
              <Box
                sx={(theme) => ({
                  display: "flex",
                  flexDirection: "column",
                  gap: theme.layoutSpacing.xs,
                })}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {pillar.name}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.7,
                  }}
                >
                  {pillar.desc}
                </Typography>
              </Box>
            </PillarsCard>
          ))}
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default ProductIntroduction;