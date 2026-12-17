import {
  LayoutContainer,
  LayoutWrapper,
} from "@component/layouts/commonLayout";

import { useState } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";

import CheckRounded from "@mui/icons-material/CheckRounded";
import FolderOutlined from "@mui/icons-material/FolderOutlined";

import { alpha, useTheme } from "@mui/material/styles";
import {
  mockUiPalettes,
  mockUiThemeOptions,
  type MockUiColors,
  type MockUiThemeId,
} from "@/theme/mock-ui.palette";

const colorTransition = {
  transition:
    "background-color 300ms ease, color 300ms ease, border-color 300ms ease",

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
};

// Decorative text placeholder
const Placeholder = ({
  width,
  color,
  height = "6px",
  opacity = 0.18,
}: {
  width: string;
  color: string;
  height?: string;
  opacity?: number;
}) => (
  <Box
    sx={{
      width,
      height,
      opacity,
      flexShrink: 0,
      borderRadius: "4px",
      backgroundColor: color,
      ...colorTransition,
    }}
  />
);

// Main static workspace mockup
const WorkspacePreview = ({
  colors: c,
}: {
  colors: MockUiColors;
}) => {
  return (
    <Box
      aria-hidden="true"
      sx={{
        display: "flex",
        width: "100%",
        minWidth: 0,
        overflow: "hidden",

        borderRadius: "16px",
        border: `1px solid ${c.border}`,
        backgroundColor: c.canvas,

        pointerEvents: "none",
        userSelect: "none",

        ...colorTransition,
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,

          width: {
            xs: "42px",
            sm: "140px",
            md: "180px",
          },

          padding: {
            xs: "8px",
            sm: "16px",
          },

          gap: "24px",
          backgroundColor: c.sidebar,
          borderRight: `1px solid ${c.border}`,

          ...colorTransition,
        }}
      >
        <Typography
          sx={{
            color: c.text,
            fontSize: "22px",
            fontWeight: 600,
            letterSpacing: "-0.04em",

            display: {
              xs: "none",
              sm: "block",
            },
          }}
        >
          nexspace.
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px",
                borderRadius: "6px",

                backgroundColor:
                  index === 1
                    ? c.surfaceSelected
                    : "transparent",

                ...colorTransition,
              }}
            >
              <Box
                sx={{
                  width: "12px",
                  height: "12px",
                  flexShrink: 0,
                  borderRadius: "3px",

                  border: `1.5px solid ${index === 1 ? c.accent : c.textMuted
                    }`,

                  opacity: index === 1 ? 1 : 0.4,

                  ...colorTransition,
                }}
              />

              <Box
                sx={{
                  display: {
                    xs: "none",
                    sm: "block",
                  },
                }}
              >
                <Placeholder
                  width={index === 2 ? "48px" : "36px"}
                  color={
                    index === 1 ? c.accent : c.textMuted
                  }
                  opacity={index === 1 ? 0.8 : 0.3}
                />
              </Box>
            </Box>
          ))}
        </Box>

        {/* Decorative Sidebar Footer */}
        <Box
          sx={{
            marginTop: "auto",
            display: {
              xs: "none",
              sm: "flex",
            },
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <Placeholder
            width="80%"
            color={c.textMuted}
          />

          <Placeholder
            width="55%"
            color={c.textMuted}
          />
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
        }}
      >
        {/* Top Bar */}
        <Box
          sx={{
            padding: "14px 20px",
            borderBottom: `1px solid ${c.border}`,
            ...colorTransition,
          }}
        >
          <Placeholder
            width="100px"
            color={c.textMuted}
          />
        </Box>

        {/* Workspace Content */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",

            padding: {
              xs: "12px",
              sm: "24px",
              md: "32px",
            },

            gap: {
              xs: "12px",
              md: "24px",
            },
          }}
        >
          {/* Projects Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "18px",
                    sm: "24px",
                    md: "32px",
                  },
                  fontWeight: 600,
                  color: c.text,
                  letterSpacing: "-0.03em",
                  ...colorTransition,
                }}
              >
                Projects
              </Typography>

              <Placeholder
                width="100px"
                color={c.textMuted}
              />
            </Box>

            {/* Decorative Button */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,

                width: {
                  xs: "52px",
                  sm: "100px",
                },

                height: {
                  xs: "24px",
                  sm: "32px",
                },

                borderRadius: "6px",
                backgroundColor: c.accent,

                ...colorTransition,
              }}
            >
              <Placeholder
                width="55%"
                color={c.accentContrast}
                opacity={0.7}
                height="5px"
              />
            </Box>
          </Box>

          {/* Decorative Filters */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
              gap: "16px",
              paddingBottom: "12px",
              borderBottom: `1px solid ${c.borderMuted}`,
              ...colorTransition,
            }}
          >
            <Box
              sx={{
                flexShrink: 0,
                padding: "8px 12px",
                borderRadius: "5px",
                backgroundColor: c.surfaceSelected,
                ...colorTransition,
              }}
            >
              <Placeholder
                width="32px"
                color={c.accent}
                opacity={0.8}
                height="5px"
              />
            </Box>

            {[32, 48, 36, 42].map((width) => (
              <Placeholder
                key={width}
                width={`${width}px`}
                color={c.textMuted}
                height="5px"
              />
            ))}
          </Box>

          {/* Four Static Project Cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2, minmax(0, 1fr))",

              gap: {
                xs: "8px",
                md: "16px",
              },
            }}
          >
            {Array.from({ length: 4 }, (_, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,

                  padding: {
                    xs: "10px",
                    sm: "16px",
                    md: "20px",
                  },

                  gap: {
                    xs: "10px",
                    md: "16px",
                  },

                  borderRadius: "10px",
                  backgroundColor: c.surface,
                  border: `1px solid ${c.border}`,

                  ...colorTransition,
                }}
              >
                {/* Project Icon */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    width: {
                      xs: "24px",
                      md: "36px",
                    },

                    height: {
                      xs: "24px",
                      md: "36px",
                    },

                    borderRadius: "7px",
                    backgroundColor: c.accentSoft,
                    color: c.accent,

                    ...colorTransition,
                  }}
                >
                  <FolderOutlined
                    sx={{
                      fontSize: {
                        xs: "14px",
                        md: "20px",
                      },
                    }}
                  />
                </Box>

                {/* Placeholder Title */}
                <Placeholder
                  width={`${75 - index * 8}%`}
                  color={c.text}
                  height="8px"
                  opacity={0.65}
                />

                {/* Placeholder Description */}
                <Placeholder
                  width="85%"
                  color={c.textMuted}
                  height="5px"
                />

                {/* Card Footer */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    paddingTop: "10px",
                    borderTop: `1px solid ${c.borderMuted}`,
                    ...colorTransition,
                  }}
                >
                  <Placeholder
                    width="30%"
                    color={c.textMuted}
                    height="5px"
                  />

                  <Box
                    sx={{
                      padding: "5px",
                      width: "30%",
                      borderRadius: "4px",
                      backgroundColor: c.accentSoft,
                      ...colorTransition,
                    }}
                  >
                    <Placeholder
                      width="100%"
                      color={c.accent}
                      height="4px"
                      opacity={0.7}
                    />
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

// Miniature preview for theme selection
const ThemeThumbnail = ({
  colors: c,
}: {
  colors: MockUiColors;
}) => {
  return (
    <Box
      aria-hidden="true"
      sx={{
        display: "flex",
        aspectRatio: "2 / 1",

        padding: "6px",
        gap: "6px",

        overflow: "hidden",
        borderRadius: "6px",

        backgroundColor: c.canvas,
        border: `1px solid ${c.border}`,
      }}
    >
      {/* Mini Sidebar */}
      <Box
        sx={{
          width: "20%",
          flexShrink: 0,
          borderRadius: "3px",
          backgroundColor: c.sidebar,
        }}
      />

      {/* Mini Workspace */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
          gap: "5px",
        }}
      >
        <Box
          sx={{
            width: "60%",
            height: "5px",
            borderRadius: "4px",
            backgroundColor: c.accent,
          }}
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            flex: 1,
            gap: "4px",
          }}
        >
          {Array.from({ length: 4 }, (_, index) => (
            <Box
              key={index}
              sx={{
                borderRadius: "3px",
                backgroundColor: c.surface,
                border: `1px solid ${c.border}`,
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

const Personalization = () => {
  const theme = useTheme();

  const [activeTheme, setActiveTheme] = useState<MockUiThemeId>(
    () => (theme.palette.mode === "dark" ? "forest" : "sage"),
  );

  const selectedPalette = mockUiPalettes[activeTheme];
  return (
    <LayoutWrapper
      sx={(theme) => ({
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",
        background: `linear-gradient(
      to bottom,
      ${theme.palette.background.default} 0%,
      ${theme.palette.background.paper} 25%,
      ${theme.palette.background.paper} 70%,
      ${theme.palette.background.default} 100%
    )`,

        // Decorative dot pattern
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",

          backgroundImage: `radial-gradient(
        ${alpha(theme.palette.text.primary, 1)} 2px,
        transparent 1px
      )`,

          backgroundSize: "24px 24px",

          maskImage: `radial-gradient(
        ellipse at center,
        black 0%,
        transparent 75%
      )`,
        },
      })}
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
            PERSONALIZATION
          </Typography>

          <Typography
            variant="h2"
            sx={{ fontWeight: 650 }}
          >
            Make it yours.
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
          >
            Ten themes. One personal workspace.
          </Typography>
        </Box>

        {/* Main Workspace Preview */}
        <Box
          sx={(theme) => ({
            position: "relative",
            width: "100%",
            maxWidth: "1080px",

            borderRadius: "16px",

            boxShadow: `0 24px 64px ${alpha(
              theme.palette.common.black,
              theme.palette.mode === "dark" ? 0.25 : 0.08,
            )}`,
          })}
        >
          <WorkspacePreview colors={selectedPalette.colors} />
        </Box>

        {/* Theme Selector */}
        <Box
          sx={(theme) => ({
            display: "grid",
            width: "100%",
            maxWidth: "1080px",

            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(5, minmax(0, 1fr))",
            },

            gap: theme.layoutSpacing.xs,
          })}
        >
          {mockUiThemeOptions.map((item) => {
            const palette = mockUiPalettes[item.id];
            const selected = activeTheme === item.id;

            return (
              <Card
                key={item.id}
                variant="outlined"
                sx={(theme) => ({
                  borderRadius: "12px",

                  borderColor: selected
                    ? theme.palette.primary.main
                    : theme.palette.divider,

                  backgroundColor: selected
                    ? alpha(theme.palette.primary.main, 0.06)
                    : theme.palette.background.paper,

                  transition:
                    "background-color 200ms, border-color 200ms",
                })}
              >
                <CardActionArea
                  onClick={() => setActiveTheme(item.id)}
                  aria-label={`Preview ${item.name} theme`}
                  aria-pressed={selected}
                  sx={{
                    padding: {
                      xs: "10px",
                      md: "12px",
                    },
                    height: "100%",
                  }}
                >
                  {/* Theme Preview */}
                  <ThemeThumbnail colors={palette.colors} />

                  {/* Theme Label */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",

                      marginTop: "10px",
                      gap: "4px",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: selected ? 600 : 400,

                        color: selected
                          ? "primary.main"
                          : "text.primary",
                      }}
                    >
                      {item.name}
                    </Typography>

                    <CheckRounded
                      sx={{
                        fontSize: "16px",
                        flexShrink: 0,
                        color: "primary.main",
                        visibility: selected
                          ? "visible"
                          : "hidden",
                      }}
                    />
                  </Box>
                </CardActionArea>
              </Card>
            );
          })}
        </Box>

        {/* Selected Theme */}
        <Typography
          variant="caption"
          color="text.secondary"
          aria-live="polite"
          sx={{ textAlign: "center" }}
        >
          {selectedPalette.name} —{" "}
          {selectedPalette.mode === "dark" ? "Dark" : "Light"} theme
        </Typography>
      </LayoutContainer>
    </LayoutWrapper>
  );
};

export default Personalization;