import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import boundaries from "eslint-plugin-boundaries";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

const LAYERS = ["domain", "hooks", "components", "services", "shared"];

function forbid(fromType, forbiddenTypes, reason) {
  return {
    from: { element: { type: fromType } },
    disallow: { to: { element: { types: forbiddenTypes } } },
    message: `${reason} (${fromType} must not depend on ${forbiddenTypes.join(", ")})`,
  };
}

export default defineConfig(
  {
    ignores: [
      ".expo/**",
      "coverage/**",
      "dist/**",
      "eslint.config.mjs",
      "metro.config.js",
      "src/uniwind-types.d.ts",
      "vitest.config.mts",
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    rules: {
      "@typescript-eslint/ban-ts-comment": ["error", { "ts-ignore": "allow-with-description", minimumDescriptionLength: 10 }],
      complexity: ["error", 5],
      "max-depth": ["error", 3],
      "max-lines": ["error", { max: 200, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["error", { max: 20, skipBlankLines: true, skipComments: true }],
      "max-params": ["error", 3],
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXExpressionContainer CallExpression[callee.property.name='map']",
          message: "No .map in JSX: extract a list item component and render lists with FlashList.",
        },
        {
          selector: "JSXExpressionContainer ConditionalExpression ConditionalExpression",
          message: "No nested ternary in JSX: compute the variant in a hook or use a named component.",
        },
        {
          selector: "JSXExpressionContainer LogicalExpression LogicalExpression",
          message: "No chained logical expression in JSX: compute the condition in a hook.",
        },
      ],
    },
  },
  {
    files: ["src/features/*/domain/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["react", "react-native", "react-native/*", "expo", "expo-*", "@expo/*", "uniwind"],
              message: "Domain code is pure: it must not import React, React Native or Expo.",
            },
          ],
        },
      ],
    },
  },
  {
    plugins: { boundaries },
    settings: {
      "import/resolver": { node: { extensions: [".ts", ".tsx", ".js", ".jsx", ".json"] } },
      "boundaries/elements": [
        { type: "domain", pattern: "src/features/*/domain" },
        { type: "hooks", pattern: "src/features/*/hooks" },
        { type: "components", pattern: "src/features/*/components" },
        { type: "services", pattern: "src/features/*/services" },
        { type: "shared", pattern: "src/shared" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "allow",
          policies: [
            forbid("shared", LAYERS.filter((layer) => layer !== "shared"), "Shared code is feature-agnostic"),
            forbid("domain", ["hooks", "components", "services"], "Domain code is the innermost layer"),
            forbid("services", ["hooks", "components"], "Services do not know about the UI"),
            forbid("hooks", ["components"], "Hooks do not render components"),
            forbid("components", ["services"], "Components do not call services directly"),
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.test.{ts,tsx}"],
    rules: {
      "max-lines": "off",
      "max-lines-per-function": "off",
    },
  },
);
