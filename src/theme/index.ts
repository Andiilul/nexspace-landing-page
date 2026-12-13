import { createTheme, type PaletteMode } from "@mui/material";
import { palette } from "./palette";

export const theme = (mode: PaletteMode) =>
	createTheme({
		palette: palette(mode),

		typography: {
			fontFamily: '"Inter", "Roboto", "Arial", sans-serif',
		},

		shape: {
			borderRadius: 12,
		},

		components: {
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
