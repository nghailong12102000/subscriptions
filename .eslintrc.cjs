/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  ignorePatterns: ["**/dist/**", "**/.next/**", "**/node_modules/**"],
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "unused-imports", "import", "prettier"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:import/recommended",
    "plugin:import/typescript",
    "plugin:prettier/recommended"
  ],
  rules: {
    "unused-imports/no-unused-imports": "warn",
    "import/order": [
      "warn",
      {
        "groups": [["builtin", "external"], ["internal"], ["parent", "sibling", "index"]],
        "alphabetize": { "order": "asc", "caseInsensitive": true },
        "newlines-between": "always"
      }
    ],
    "prettier/prettier": "warn"
  },
  overrides: [
    { "files": ["apps/web/**/*.{ts,tsx}"], "extends": ["next/core-web-vitals", "plugin:prettier/recommended"] },
    { "files": ["apps/api/**/*.ts"], "parserOptions": { "project": "apps/api/tsconfig.json" } }
  ]
};
