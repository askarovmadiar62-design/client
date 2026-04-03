import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: ["client-and4.onrender.com"],
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "https://server-kt0q.onrender.com",
        changeOrigin: true,
      },
    },
  },
});
