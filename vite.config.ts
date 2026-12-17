import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath } from "url";

// https://vite.dev/config/
export default defineConfig({
	devtools: false,
	server: {
		allowedHosts: true,
	},
	plugins: [react()],
	resolve: {
		alias: {
			"@sections": fileURLToPath(
				new URL("./src/components/sections", import.meta.url),
			),
			"@images": fileURLToPath(new URL("./src/assets/images", import.meta.url)),
			"@component": fileURLToPath(new URL("./src/components", import.meta.url)),
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
});
