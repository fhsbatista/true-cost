const path = require("path");

const buildEslintCommand = (filenames) =>
  `eslint --fix --max-warnings 0 ${filenames
    .map((f) => `"${path.relative(process.cwd(), f)}"`)
    .join(" ")}`;

module.exports = {
  "*.{js,jsx,mjs,cjs}": ["prettier --write", buildEslintCommand],
  "*.{json,css,md}": "prettier --write",
};
