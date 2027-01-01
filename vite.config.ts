import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const pythonCoreFiles = ["pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"];

function copyPythonCore() {
  return {
    name: "copy-python-core",
    config() {
      const source = new URL("./node_modules/pyodide/", import.meta.url);
      const target = new URL("./public/pyodide/", import.meta.url);
      mkdirSync(target, { recursive: true });
      for (const file of pythonCoreFiles) copyFileSync(new URL(file, source), new URL(file, target));
    },
  };
}

export default defineConfig({
  plugins: [react(), copyPythonCore()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  optimizeDeps: { exclude: ["pyodide"] },
  worker: { format: "es" },
});
