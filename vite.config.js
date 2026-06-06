// vite.config.js
// Vite is the build tool / dev server. The React plugin enables JSX and Fast Refresh.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
