import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";

import { useState } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import TaskAltOutlined from "@mui/icons-material/TaskAltOutlined";
import ViewKanbanOutlined from "@mui/icons-material/ViewKanbanOutlined";
import TimelineOutlined from "@mui/icons-material/TimelineOutlined";

import { alpha, useTheme } from "@mui/material/styles";

const features = [
  {
    title: "Project Overview",
    description:
      "Keep track of your project status, progress, and recent updates in one place.",
    icon: DashboardOutlined,
    image: "4. Bento Overview",
  },
  {
    title: "Kanban Board",
    description:
      "Visualize your workflow from backlog to completion.",
    icon: ViewKanbanOutlined,
    image: "4. Bento Kanban",
  },
  {
    title: "Milestone Timeline",
    description:
      "Plan your milestones and see how your project progresses over time.",
    icon: TimelineOutlined,
    image: "4. Bento Timeline",
  },
  {
    title: "Task Management",
    description:
      "Organize your tasks, set deadlines, and track what needs to be done.",
    icon: TaskAltOutlined,
    image: "4. Bento Task",
  },
];

type BentoCardProps = {
  feature: (typeof features)[number];
};

const BentoCard = ({ feature }: BentoCardProps) => {
  const theme = useTheme();
  const Icon = feature.icon;

  const [ratio, setRatio] = useState(1);

  return (
    <Card
      variant="outlined"
      sx={(theme) => ({
        display: "flex",
        flexDirection: "column",

        // Automatically distribute width based on image ratio
        flex: {
          xs: "0 0 auto",
          md: `${ratio} 1 0px`,
        },

        // Exclude padding and border from the image width ratio
        boxSizing: "content-box",
        minWidth: 0,

        padding: theme.layoutSpacing.sm,
        gap: theme.layoutSpacing.sm,

        overflow: "hidden",
        borderRadius: "16px",

        backgroundColor: "background.paper",
        borderColor: alpha(theme.palette.divider, 0.9),
      })}
    >
      {/* Card Header */}
      <Box
        sx={(theme) => ({
          display: "flex",
          flexDirection: "column",
          gap: theme.layoutSpacing.xs,
        })}
      >
        {/* Icon */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            width: "44px",
            height: "44px",
            borderRadius: "10px",

            fontSize: "24px",
            color: "primary.main",
            backgroundColor: "primary.contrastText",

            border: `1px solid ${alpha(
              theme.palette.primary.main,
              0.12,
            )}`,
          }}
        >
          <Icon fontSize="inherit" />
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          {feature.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ lineHeight: 1.7 }}
        >
          {feature.description}
        </Typography>
      </Box>

      {/* Screenshot Container */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-end",

          flexGrow: 1,
          minWidth: 0,

          position: "relative",
          isolation: "isolate",

          "&::before": {
            content: '""',
            position: "absolute",
            inset: "-16px",
            zIndex: -1,
            pointerEvents: "none",
            userSelect:"none",
            background: `radial-gradient(
              ellipse at bottom center,
              ${alpha(theme.palette.primary.main, 0.08)} 0%,
              transparent 75%
            )`,
          },
        }}
      >
        <Box
          component="img"
          src={`/images/${feature.image} ${theme.palette.mode}.png`}
          alt={`NexSpace ${feature.title}`}
          loading="lazy"
          draggable={false}
          decoding="async"
          onLoad={(event) => {
            const image = event.currentTarget as HTMLImageElement;

            if (image.naturalHeight > 0) {
              setRatio(image.naturalWidth / image.naturalHeight);
            }
          }}
          sx={{
            display: "block",
            boxSizing: "border-box",

            width: "100%",
            height: "auto",
            minWidth: 0,

            objectFit: "contain",

            borderRadius: "8px",
            border: "1px solid",
            borderColor: "divider",
          }}
        />
      </Box>
    </Card>
  );
};

const ProjectManagement = () => {
  return (
    <LayoutWrapper
      sx={(theme) => ({
        background: `linear-gradient(
          to bottom,
          ${theme.palette.background.default} 0%,
          ${theme.palette.background.paper} 20%,
          ${theme.palette.background.paper} 80%,
          ${theme.palette.background.default} 100%
        )`,
      })}
    >
      <LayoutContainer
        sx={(theme) => ({
          display: "flex",
          flexDirection: "column",
          gap: theme.layoutSpacing.md,
        })}
      >
        {/* Section Header */}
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
            sx={{ fontWeight: 600 }}
          >
            PROJECT MANAGEMENT
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 650,
              letterSpacing: "-0.035em",
            }}
          >
            Keep your projects on track.
          </Typography>
        </Box>

        {/* Bento Layout */}
        <Box
          sx={(theme) => ({
            display: "flex",
            flexDirection: "column",
            gap: theme.layoutSpacing.sm,
          })}
        >
          {/* Bento Rows */}
          {[
            features.slice(0, 2),
            features.slice(2, 4),
          ].map((row, index) => (
            <Box
              key={index}
              sx={(theme) => ({
                display: "flex",

                flexDirection: {
                  xs: "column",
                  md: "row",
                },

                alignItems: "stretch",
                gap: theme.layoutSpacing.sm,
              })}
            >
              {row.map((feature) => (
                <BentoCard
                  key={feature.title}
                  feature={feature}
                />
              ))}
            </Box>
          ))}
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default ProjectManagement;