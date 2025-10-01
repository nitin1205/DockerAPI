import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import pluginjs from "@eslint/js";
import jest from "eslint-plugin-jest";

export default defineConfig([
  {
    ignores: ["dist/"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
  },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  tseslint.configs.recommended,
  pluginjs.configs.recommended,
  // ...tseslint.configs.recommended,
  {
    files: ["src/tests/**/*.{js, ts}"],
    ...jest.configs["flat/recommended"],
    rules: {
      ...jest.configs["flat/recommended"].rules,
      "jest/prefer-expect-assertions": "off",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "prettier/prettier": [
        "error",
        {
          endofLine: "auto",
        },
      ],
    },
  },
]);

// import globals from "globals";
// import tseslint from "typescript-eslint";

// export default defineConfig([
//   {
//     ignores: ["dist/"],
//   },
//   { files: ["src/**/*.{js,ts}"] },
//   { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
//   { languageOptions: { globals: globals.node } },
//   pluginjs.configs.recommended,
//   ...tseslint.configs.recommended,
//   {
//     files: ["src/tests/**/*.{js, ts}"],
//     ...jest.configs["flat/recommended"],
//     rules: {
//       ...jest.configs["flat/recommended"].rules,
//       "jest/prefer-expect-assertions": "off",
//     },
//   },
//   {
//     rules: {
//       "@typescript-eslint/no-unused-vars": "off",
//       "prettier/prettier": [
//         "error",
//         {
//           endofLine: "auto",
//         },
//       ],
//     },
//   },
//   eslintPluginPrettierRecommended,
// ]);
