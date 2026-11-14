import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    modulePreload: {
      polyfill: false,
    },
  },
  server: {
    host: true,
    allowedHosts: true,
    strictPort: false,
  },
});
