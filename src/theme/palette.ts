import type { PaletteMode, PaletteOptions } from "@mui/material";

export const palette = (mode: PaletteMode): PaletteOptions => ({
	mode,

	...(mode === "dark"
		? {
				primary: {
					main: "#C0ED82",
					light: "#D4F7A5",
					dark: "#82A058",
					contrastText: "#182112",
				},
				background: {
					default: "#0C0E12",
					paper: "#13161B",
				},
				text: {
					primary: "#E9EBEF",
					secondary: "#939EAE",
				},
				divider: "#2B3038",
				success: { main: "#A3D9A5" },
				warning: { main: "#E6CF88" },
				error: { main: "#F0A0A0" },
				info: { main: "#8BBBF4" },
			}
		: {
				primary: {
					main: "#456D12",
					light: "#82A058",
					dark: "#34530C",
					contrastText: "#FFFFFF",
				},
				background: {
					default: "#F3F6EF",
					paper: "#e9efe2",
				},
				text: {
					primary: "#20242A",
					secondary: "#5D6570",
				},
				divider: "#CCD0D5",
				success: { main: "#28704B" },
				warning: { main: "#855B0D" },
				error: { main: "#B42332" },
				info: { main: "#285C9B" },
			}),
});
