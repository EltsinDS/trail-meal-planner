import hooks from "eslint-plugin-react-hooks";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import next from "@next/eslint-plugin-next";

export default defineConfig(
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    plugins: { "react-hooks": hooks, "@next/next": next },
    rules: { "react-hooks/rules-of-hooks": "error", "react-hooks/exhaustive-deps": "warn", ...next.configs.recommended.rules, ...next.configs["core-web-vitals"].rules },
  },
);
