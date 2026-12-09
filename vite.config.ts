import {resolve} from "path";

import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import external from "@yelo/rollup-node-external";
import dts from "vite-plugin-dts";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [react(), dts({bundleTypes: true, exclude: ["**/*.stories.(ts|tsx)"]})],
  build: {
    sourcemap: true,
    lib: {
      // Could also be a dictionary or array of multiple entry points
      entry: resolve(import.meta.dirname, "src/lib/index.ts"),
      name: "Library name",
      // the proper extensions will be added
      fileName: "index",
    },
    rolldownOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: external(),
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          react: "React",
          "react/jsx-runtime": "jsxRuntime",
          "lodash/throttle.js": "lodash.throttle",
        },
      },
    },
  },
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
});
