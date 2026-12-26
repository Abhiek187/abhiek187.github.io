import { defineConfig } from "eslint/config";
import eslint from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import hooksPlugin from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

// Preview: npx @eslint/config-inspector
export default defineConfig(
  {
    // Global ignores
    ignores: ["build/", "coverage/", "*.js"],
  },
  eslint.configs.recommended,
  // Use TS config only for TS files: https://stackoverflow.com/a/64488474
  ...tseslint.configs.recommendedTypeChecked.map((config) => ({
    ...config,
    files: ["**/*.ts", "**/*.tsx"],
  })),
  eslintReact.configs["recommended-typescript"],
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2020,
        ...globals.node,
      },
      parserOptions: {
        ecmaVersion: "latest",
        project: ["./tsconfig.json", "./tsconfig.node.json"],
        tsconfigRootDir: import.meta.dirname,
        sourceType: "module",
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
    plugins: {
      "react-hooks": hooksPlugin,
      "react-refresh": reactRefresh.plugin,
    },
    rules: {
      ...hooksPlugin.configs.recommended.rules,
    },
  }
);
