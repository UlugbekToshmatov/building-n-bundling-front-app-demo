import { defineConfig } from "vite";
import legacy from "@vitejs/plugin-legacy";

export default defineConfig({
  root: "src",

  build: {
    outDir: "../dist",
    emptyOutDir: true,
    sourcemap: true,
    // minify is "esbuild" by default — no need to set it explicitly
  },

  plugins: [
    // Handles ES5 transpilation — esbuild alone cannot do it
    legacy({
      targets: ["defaults", "ie 11"],
    }),
  ],
});