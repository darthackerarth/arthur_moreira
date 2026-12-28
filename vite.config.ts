import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const path = (relative: string) =>
  fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  root: path("./src"),
  base: "/arthur_moreira/",
  publicDir: path("./public"),
  build: { outDir: path("./dist"), emptyOutDir: true },
});
