import { type PaletteMode } from "@mui/material";
import { palette } from "./palette";
import { layoutSpacing } from "./spacing";

import { createTheme } from '@mui/material/styles';

const params = new URLSearchParams(window.location.search);
const urlMode = params.get("theme");

const breakpoints = {
	xs: 0,
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
};

const responsiveFontSize = (
	xs: number,
	sm: number,
	md: number,
	lg: number,
) => ({
	fontSize: `${xs / 16}rem`,

	[`@media (min-width: ${breakpoints.sm}px)`]: {
		fontSize: `${sm / 16}rem`,
	},

	[`@media (min-width: ${breakpoints.md}px)`]: {
		fontSize: `${md / 16}rem`,
	},

	[`@media (min-width: ${breakpoints.lg}px)`]: {
		fontSize: `${lg / 16}rem`,
	},
});

export const theme = (mode: PaletteMode) =>
	createTheme({
		palette: palette(
			urlMode === "dark" || urlMode === "light" ? urlMode : mode,
		),
			spacing: 8,
		layoutSpacing,

		typography: {
			fontFamily: '"Inter", "Roboto", "Arial", sans-serif',

			// Headings
			h1: {
				...responsiveFontSize(40, 48, 56, 72),
				fontWeight: 800,
				lineHeight: 1.1,
				letterSpacing: "-0.04em",
			},

			h2: {
				...responsiveFontSize(32, 36, 40, 56),
				fontWeight: 700,
				lineHeight: 1.15,
				letterSpacing: "-0.035em",
			},

			h3: {
				...responsiveFontSize(26, 28, 32, 40),
				fontWeight: 700,
				lineHeight: 1.2,
				letterSpacing: "-0.025em",
			},

			h4: {
				...responsiveFontSize(22, 24, 26, 32),
				fontWeight: 600,
				lineHeight: 1.3,
				letterSpacing: "-0.02em",
			},

			h5: {
				...responsiveFontSize(18, 20, 22, 24),
				fontWeight: 600,
				lineHeight: 1.4,
				letterSpacing: "-0.015em",
			},

			h6: {
				...responsiveFontSize(16, 18, 18, 20),
				fontWeight: 600,
				lineHeight: 1.4,
				letterSpacing: "-0.01em",
			},

			// Subtitles
			subtitle1: {
				...responsiveFontSize(16, 16, 18, 20),
				fontWeight: 500,
				lineHeight: 1.6,
				letterSpacing: "0",
			},

			subtitle2: {
				...responsiveFontSize(14, 14, 15, 16),
				fontWeight: 500,
				lineHeight: 1.5,
				letterSpacing: "0",
			},

			// Body
			body1: {
				...responsiveFontSize(14, 15, 16, 16),
				fontWeight: 400,
				lineHeight: 1.7,
				letterSpacing: "0",
			},

			body2: {
				...responsiveFontSize(12, 13, 14, 14),
				fontWeight: 400,
				lineHeight: 1.6,
				letterSpacing: "0",
			},

			// Supporting text
			button: {
				...responsiveFontSize(14, 14, 14, 16),
				fontWeight: 600,
				lineHeight: 1.5,
				letterSpacing: "0",
				textTransform: "none",
			},

			caption: {
				...responsiveFontSize(11, 12, 12, 12),
				fontWeight: 400,
				lineHeight: 1.5,
				letterSpacing: "0.01em",
			},

			overline: {
				...responsiveFontSize(10, 11, 12, 14),
				fontWeight: 600,
				lineHeight: 1.5,
				letterSpacing: "0.1em",
				textTransform: "uppercase",
			},
		},

		shape: {
			borderRadius: 12,
		},

		breakpoints: {
			values: breakpoints,
		},

		components: {
			MuiCssBaseline: {
				styleOverrides: (theme) => ({
					"::selection": {
						backgroundColor: theme.palette.primary.main,
						color: theme.palette.primary.contrastText,
					},
				}),
			},
			MuiAppBar: {
				defaultProps: {
					elevation: 0,
				},
				styleOverrides: {
					root: ({ theme }) => ({
						backgroundColor: theme.palette.background.paper,
						backgroundImage: "none",
						color: theme.palette.text.primary,
					}),
				},
			},

			MuiDrawer: {
				styleOverrides: {
					paper: ({ theme }) => ({
						backgroundColor: theme.palette.background.paper,
						backgroundImage: "none",
						color: theme.palette.text.primary,
					}),
				},
			},

			MuiButton: {
				styleOverrides: {
					root: {
						textTransform: "none",
						borderRadius: 4,
					},
				},
			},
		},
	});
