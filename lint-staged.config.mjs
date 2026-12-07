const config = {
  "*.{js,jsx,mjs,ts,tsx}": [
    "eslint --fix",
    "prettier --write",
    () => "npm test",
  ],
  "*.{json,md,css}": "prettier --write",
};

export default config;
