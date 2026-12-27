import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: ["vendor/**", "node_modules/**", "web/core/**", "web/modules/contrib/**", "web/themes/contrib/**", "dist/**"],
  },
  {
    files: ["src/**/*.{js,jsx}", "vite.config.js", "eslint.config.mjs"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { "no-unused-vars": "off" },
  },
]);
