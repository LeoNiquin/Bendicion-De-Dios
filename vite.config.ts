import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.WEB_PREVIEW === "true" ? "/Bendicion-De-Dios/" : "/",
  plugins: [react()],
  server: { host: "0.0.0.0" }
});