import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // In development, proxy API requests to the Flask backend
    proxy: {
      "/activities": "http://127.0.0.1:5000",
      "/summary": "http://127.0.0.1:5000",
    },
  },
});
