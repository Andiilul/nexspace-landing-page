export const layoutSpacing = {
	xs: { xs: 0.5, sm: 0.5, md: 1, lg: 1 },
	sm: { xs: 1, sm: 1.5, md: 2, lg: 2 },
	md: { xs: 2, sm: 3, md: 4, lg: 6 },
	lg: { xs: 3, sm: 4, md: 6, lg: 8 },
	xl: { xs: 4, sm: 6, md: 8, lg: 12 },
	section: { xs: 6, sm: 8, md: 12, lg: 16 },
};

declare module "@mui/material/styles" {
	interface Theme {
		layoutSpacing: typeof layoutSpacing;
	}

	interface ThemeOptions {
		layoutSpacing?: typeof layoutSpacing;
	}
}
