import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";

import { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import LinearProgress from "@mui/material/LinearProgress";

import GitHub from "@mui/icons-material/GitHub";
import FolderOutlined from "@mui/icons-material/FolderOutlined";
import AccountTreeOutlined from "@mui/icons-material/AccountTreeOutlined";

import { alpha, useTheme } from "@mui/material/styles";
import { keyframes } from "@emotion/react";

const DURATION = 6000;
const INTERVAL = 50;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`;

const features = [
  {
    title: "GitHub Integration",
    description:
      "Explore your repositories, contributions, and GitHub activity.",
    icon: GitHub,
    image: "5.",
  },
  {
    title: "Local Directory",
    description:
      "Browse and access your local project files directly.",
    icon: FolderOutlined,
    image: "5.1 ",
  },
  {
    title: "Source Control",
    description:
      "Review changes, stage files, and create local Git commits.",
    icon: AccountTreeOutlined,
    image: "5.2 ",
  },
];

const DeveloperWorkspace = () => {
  const theme = useTheme();

  const [{ active, elapsed }, setCarousel] = useState({
    active: 0,
    elapsed: 0,
  });


  const progress = (elapsed / DURATION) * 100;
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCarousel((prev) => {
        const nextElapsed = prev.elapsed + INTERVAL;

        if (nextElapsed >= DURATION) {
          return {
            active: (prev.active + 1) % features.length,
            elapsed: 0,
          };
        }

        return {
          ...prev,
          elapsed: nextElapsed,
        };
      });
    }, INTERVAL);

    return () => window.clearInterval(timer);
  }, []);

  const handleSelect = (index: number) => {
    setCarousel({
      active: index,
      elapsed: 0,
    });
  };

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
          gap: theme.layoutSpacing.md,
        })}
      >
        {/* Header */}
        <Box>
          <Typography
            variant="body1"
            color="primary"
            sx={{ fontWeight: 600 }}
          >
            DEVELOPER WORKSPACE
          </Typography>

          <Typography variant="h2" sx={{ fontWeight: 600 }}>
            Built for developers.
          </Typography>
        </Box>

        {/* Feature Showcase */}
        <Box
          sx={(theme) => ({
            display: "flex",
            flexDirection: {
              xs: "column-reverse",
              lg: "row"
            },


            alignItems: "flex-start",
            gap: theme.layoutSpacing.md,
          })}
        >
          {/* Feature Cards */}
          <Box
            sx={(theme) => ({
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, 1fr)", // 3 kolom dengan lebar sama rata
                lg: "1fr",
              },
              flexDirection: "column",
              gap: theme.layoutSpacing.xs,
              width: {
                xs: "100%",
                lg: "max-content"
              }
            })}

          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const selected = active === index;

              return (
                <Card
                  key={feature.title}
                  variant="outlined"
                  sx={{
                    borderRadius: "12px",
                    overflow: "hidden",

                    borderColor: selected
                      ? "primary.main"
                      : "divider",

                    backgroundColor: selected
                      ? alpha(theme.palette.primary.main, 0.06)
                      : "background.paper",

                    transition:
                      "background-color 200ms, border-color 200ms",
                  }}
                >
                  <CardActionArea
                    onClick={() => handleSelect(index)}
                    aria-pressed={selected}
                  >
                    <CardContent
                      sx={(theme) => ({
                        display: "flex",
                        flexDirection: "column",
                        gap: theme.layoutSpacing.xs,
                        padding: theme.layoutSpacing.sm,
                      })}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <Icon
                          sx={{
                            fontSize: "24px",
                            color: selected
                              ? "primary.main"
                              : "text.secondary",
                          }}
                        />

                        <Typography
                          variant="body1"
                          sx={{
                            fontWeight: 600,
                            color: selected
                              ? "primary.main"
                              : "text.primary",
                          }}
                        >
                          {feature.title}
                        </Typography>
                      </Box>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ lineHeight: 1.7 }}
                      >
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </CardActionArea>

                  {/* Autoplay Progress */}
                  <LinearProgress
                    variant="determinate"
                    value={selected ? progress : 0}
                    aria-label={`${feature.title} autoplay progress`}
                    sx={{
                      height: "3px",

                      visibility: selected
                        ? "visible"
                        : "hidden",

                      backgroundColor: alpha(
                        theme.palette.primary.main,
                        0.08,
                      ),

                      "& .MuiLinearProgress-bar": {
                        transition:
                          selected && progress > 0
                            ? `transform ${INTERVAL}ms linear`
                            : "none",
                      },
                    }}
                  />
                </Card>
              );
            })}
          </Box>

          {/* Product Screenshot */}
          <Box
            sx={{
              width: "100%",
              aspectRatio: "16 / 9",
              overflow: "hidden",
              borderRadius: "12px",
              backgroundColor: "background.paper",
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Box
              key={`${active}-${theme.palette.mode}`}
              component="img"
              src={`/images/${features[active].image}${theme.palette.mode}.webp`}
              alt={`NexSpace ${features[active].title}`}
              draggable={false}
              loading="lazy"
              decoding="async"
              sx={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "contain",
                animation: `${fadeIn} 300ms ease-out`,

                "@media (prefers-reduced-motion: reduce)": {
                  animation: "none",
                },
              }}
            />
          </Box>
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default DeveloperWorkspace;