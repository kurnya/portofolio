import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { seoPlugin } from "./seo.js";

export default defineConfig({
  plugins: [react(), seoPlugin()],
  base: "/",
});
