import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // Disable the 'no-unused-vars' rule for TypeScript files
      "@typescript-eslint/no-unused-vars": "off",

      // Disable the 'no-explicit-any' rule
      "@typescript-eslint/no-explicit-any": "off",

      // Disable the 'react/no-unescaped-entities' rule for JSX
      "react/no-unescaped-entities": "off"
    }
  }

]);

export default eslintConfig;
