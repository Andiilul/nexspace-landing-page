import type { PaletteMode, PaletteOptions } from "@mui/material";

export const palette = (mode: PaletteMode): PaletteOptions => {
  const isDark = mode === "dark";

  return {
    mode,

    common: {
      black: "#000000",
      white: "#FFFFFF",
    },

    tonalOffset: 0.2,
    contrastThreshold: 3,

    ...(isDark
      ? {
          primary: {
            main: "#C0ED82",
            light: "#D4F7A5",
            dark: "#82A058",
            contrastText: "#182112",
          },

          secondary: {
            main: "#BEA0F3",
            contrastText: "#0C0E12",
          },

          background: {
            default: "#0C0E12",
            paper: "#13161B",
          },

          text: {
            primary: "#E9EBEF",
            secondary: "#939EAE",
            disabled: "#8691A0",
          },

          divider: "#2B3038",

          success: {
            main: "#A3D9A5",
            contrastText: "#182112",
          },

          warning: {
            main: "#E6CF88",
            contrastText: "#182112",
          },

          error: {
            main: "#F0A0A0",
            contrastText: "#0C0E12",
          },

          info: {
            main: "#8BBBF4",
            contrastText: "#0C0E12",
          },

          action: {
            active: "#BDC5D0",
            hover: "rgba(255, 255, 255, 0.08)",
            hoverOpacity: 0.08,
            selected: "rgba(192, 237, 130, 0.16)",
            selectedOpacity: 0.16,
            focus: "rgba(157, 195, 105, 0.12)",
            focusOpacity: 0.12,
            disabled: "rgba(233, 235, 239, 0.3)",
            disabledOpacity: 0.3,
            disabledBackground: "rgba(233, 235, 239, 0.12)",
            activatedOpacity: 0.24,
          },
        }
      : {
          primary: {
            main: "#456D12",
            light: "#82A058",
            dark: "#34530C",
            contrastText: "#FFFFFF",
          },

          secondary: {
            main: "#7950AD",
            contrastText: "#FFFFFF",
          },

          background: {
            default: "#F3F6EF",
            paper: "#FFFFFF",
          },

          text: {
            primary: "#20242A",
            secondary: "#5D6570",
            disabled: "#666E79",
          },

          divider: "#CCD0D5",

          success: {
            main: "#28704B",
            contrastText: "#FFFFFF",
          },

          warning: {
            main: "#855B0D",
            contrastText: "#FFFFFF",
          },

          error: {
            main: "#B42332",
            contrastText: "#FFFFFF",
          },

          info: {
            main: "#285C9B",
            contrastText: "#FFFFFF",
          },

          action: {
            active: "#424954",
            hover: "rgba(32, 36, 42, 0.04)",
            hoverOpacity: 0.04,
            selected: "rgba(69, 109, 18, 0.08)",
            selectedOpacity: 0.08,
            focus: "rgba(69, 109, 18, 0.12)",
            focusOpacity: 0.12,
            disabled: "rgba(32, 36, 42, 0.26)",
            disabledOpacity: 0.26,
            disabledBackground: "rgba(32, 36, 42, 0.12)",
            activatedOpacity: 0.12,
          },
        }),
  };
};