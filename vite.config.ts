import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // The browser build is small enough to inline tiny assets and keep requests low.
    assetsInlineLimit: 2048,
  },
});
