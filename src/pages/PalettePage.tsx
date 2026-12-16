import { useState } from "react";
import { type PaletteMode } from "@mui/material";

import { styled, ThemeProvider, createTheme } from "@mui/material/styles";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

import { palette } from "@/theme/palette";

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/* =========================================================
   Themes
========================================================= */

const darkTheme = createTheme({
  palette: palette("dark"),
});

const lightTheme = createTheme({
  palette: palette("light"),
});

/* =========================================================
   Styled Components
========================================================= */

const PageContainer = styled("main")({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

const PaletteSection = styled("section")(({ theme }) => ({
  width: "100%",
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
  padding: theme.spacing(12, 4),

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(8, 2),
  },
}));

const SectionContent = styled(Box)({
  maxWidth: "1200px",
  width: "100%",
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: "48px",
});

const SectionHeader = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

const Eyebrow = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontSize: "12px",
  fontWeight: 600,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: "56px",
  fontWeight: 700,
  letterSpacing: "-0.04em",

  [theme.breakpoints.down("sm")]: {
    fontSize: "36px",
  },
}));

const SectionDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "16px",
  maxWidth: "600px",
  lineHeight: 1.7,
}));

const PaletteGroup = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
});

const GroupTitle = styled(Typography)(({ theme }) => ({
  fontSize: "20px",
  fontWeight: 600,
  paddingBottom: "12px",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const ColorGrid = styled(Box)({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "16px",
});

const ColorCard = styled("button")(({ theme }) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  padding: 0,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: "12px",
  overflow: "hidden",
  cursor: "pointer",
  textAlign: "left",
  fontFamily: "inherit",

  transition: "transform 200ms ease, border-color 200ms ease",

  "&:hover": {
    transform: "translateY(-3px)",
    borderColor: theme.palette.primary.main,
  },

  "&:active": {
    transform: "translateY(0)",
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: "3px",
  },
}));

const ColorPreview = styled(Box)({
  height: "110px",
  width: "100%",
  position: "relative",
  overflow: "hidden",

  // Checkerboard background for transparent colors
  backgroundColor: "#ffffff",
  backgroundImage: `
		conic-gradient(
			#d0d0d0 25%,
			#ffffff 0 50%,
			#d0d0d0 0 75%,
			#ffffff 0
		)
	`,
  backgroundSize: "16px 16px",
});

const ColorFill = styled(Box)({
  position: "absolute",
  inset: 0,
});

const ColorInformation = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px",
  width: "100%",
  padding: theme.spacing(2),
  borderTop: `1px solid ${theme.palette.divider}`,
}));

const ColorDetails = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  minWidth: 0,
});

const ColorName = styled(Typography)({
  fontSize: "14px",
  fontWeight: 600,
  overflowWrap: "anywhere",
});

const ColorValue = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontFamily: "monospace",
  fontSize: "12px",
  overflowWrap: "anywhere",
}));

const CopyIndicator = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.text.secondary,
  flexShrink: 0,
}));

const ColorGroupDescription = styled(Typography)(({ theme }) => ({
  fontSize: "14px",
  color: theme.palette.text.secondary,
}));

/* =========================================================
   Types
========================================================= */

interface ColorItem {
  name: string;
  value: string;
}

interface PaletteGroupItem {
  title: string;
  description: string;
  colors: ColorItem[];
}

interface ColorSwatchProps {
  name: string;
  value: string;
}

interface PaletteModeSectionProps {
  mode: PaletteMode;
}

/* =========================================================
   Palette Utilities
========================================================= */

const extractColors = (
  groupName: string,
  values: object = {},
): ColorItem[] => {
  return Object.entries(values)
    .filter((entry): entry is [string, string] => {
      return typeof entry[1] === "string";
    })
    .map(([key, value]) => ({
      name: `${groupName}.${key}`,
      value,
    }));
};

const getPaletteGroups = (
  mode: PaletteMode,
): PaletteGroupItem[] => {
  const colors = palette(mode);

  return [
    {
      title: "Primary",
      description:
        "The signature accent colors of NexSpace.",
      colors: extractColors(
        "primary",
        colors.primary,
      ),
    },
    {
      title: "Secondary",
      description:
        "Complementary colors for additional emphasis.",
      colors: extractColors(
        "secondary",
        colors.secondary,
      ),
    },
    {
      title: "Background & Surface",
      description:
        "Foundation colors for layouts, panels, and surfaces.",
      colors: [
        ...extractColors(
          "background",
          colors.background,
        ),
        ...(colors.divider
          ? [
            {
              name: "divider",
              value: colors.divider,
            },
          ]
          : []),
      ],
    },
    {
      title: "Typography",
      description:
        "Text colors for different levels of visual hierarchy.",
      colors: extractColors(
        "text",
        colors.text,
      ),
    },
    {
      title: "Success",
      description:
        "Positive feedback and successful operations.",
      colors: extractColors(
        "success",
        colors.success,
      ),
    },
    {
      title: "Warning",
      description:
        "Warnings and situations requiring attention.",
      colors: extractColors(
        "warning",
        colors.warning,
      ),
    },
    {
      title: "Error",
      description:
        "Errors, destructive actions, and critical feedback.",
      colors: extractColors(
        "error",
        colors.error,
      ),
    },
    {
      title: "Information",
      description:
        "Informational messages and neutral feedback.",
      colors: extractColors(
        "info",
        colors.info,
      ),
    },
    {
      title: "Action States",
      description:
        "Interactive states including hover, selection, focus, and disabled.",
      colors: extractColors(
        "action",
        colors.action,
      ),
    },
    {
      title: "Common",
      description:
        "Universal colors shared across both appearance modes.",
      colors: extractColors(
        "common",
        colors.common,
      ),
    },
  ];
};

/* =========================================================
   Color Swatch
========================================================= */

const ColorSwatch = ({
  name,
  value,
}: ColorSwatchProps) => {
  const [status, setStatus] = useState<
    "idle" | "copied" | "error"
  >("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");

      window.setTimeout(() => {
        setStatus("idle");
      }, 1500);
    } catch {
      setStatus("error");
    }
  };

  return (
    <ColorCard
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${name}: ${value}`}
      title={`Copy ${value}`}
    >
      <ColorPreview>
        <ColorFill
          style={{
            backgroundColor: value,
          }}
        />
      </ColorPreview>

      <ColorInformation>
        <ColorDetails>
          <ColorName>
            {name}
          </ColorName>

          <ColorValue aria-live="polite">
            {status === "copied"
              ? "Copied!"
              : status === "error"
                ? "Copy unavailable"
                : value}
          </ColorValue>
        </ColorDetails>

        <CopyIndicator>
          {status === "copied" ? (
            <CheckRoundedIcon fontSize="small" />
          ) : (
            <ContentCopyRoundedIcon fontSize="small" />
          )}
        </CopyIndicator>
      </ColorInformation>
    </ColorCard>
  );
};

/* =========================================================
   Palette Mode Section
========================================================= */

const PaletteModeSection = ({
  mode,
}: PaletteModeSectionProps) => {
  const isDark = mode === "dark";
  const groups = getPaletteGroups(mode);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <PaletteSection id={`${mode}-palette`}>
        <SectionContent>
          <SectionHeader>
            <Eyebrow>
              NexSpace / Design System
            </Eyebrow>

            <SectionTitle>
              {isDark ? "Dark Mode" : "Light Mode"}
            </SectionTitle>

            <SectionDescription>
              {isDark
                ? "A calm, focused color system built around deep surfaces, soft contrast, and NexSpace's signature lime accent."
                : "A clean and refreshing color system with natural tones, bright surfaces, and comfortable readability."}
            </SectionDescription>

            <ColorGroupDescription>
              Click any color to copy its value.
            </ColorGroupDescription>
          </SectionHeader>

          {groups.map((group) => (
            <PaletteGroup key={group.title}>
              <GroupTitle>
                {group.title}
              </GroupTitle>

              <ColorGroupDescription>
                {group.description}
              </ColorGroupDescription>

              <ColorGrid>
                {group.colors.map((color) => (
                  <ColorSwatch
                    key={color.name}
                    name={color.name}
                    value={color.value}
                  />
                ))}
              </ColorGrid>
            </PaletteGroup>
          ))}
        </SectionContent>
      </PaletteSection>
    </ThemeProvider>
  );
};

/* =========================================================
   Palette Page
========================================================= */

const PalettePage = () => {
  return (
    <PageContainer>
      <PaletteModeSection mode="dark" />
      <PaletteModeSection mode="light" />
    </PageContainer>
  );
};

export default PalettePage;