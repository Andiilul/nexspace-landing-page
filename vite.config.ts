import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import { fileURLToPath } from "url";

// https://vite.dev/config/
export default defineConfig({
	devtools: {
		// Remove this `apply` property to enable devtools for build as well
		apply: "serve",
	},
	plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
			"@images": fileURLToPath(new URL("./src/assets/images", import.meta.url)),
			"@section": fileURLToPath(
				new URL("./src/components/sections", import.meta.url),
			),
			"@component": fileURLToPath(new URL("./src/components", import.meta.url)),
		},
	},
});
