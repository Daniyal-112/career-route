import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const shared = fileURLToPath(new URL("../shared", import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@shared": shared } },
  server: {
    // questions file lives in ../shared
    fs: { allow: [".", shared] },
    proxy: { "/api": "http://localhost:5000" },
  },
  build: { sourcemap: false },
});
