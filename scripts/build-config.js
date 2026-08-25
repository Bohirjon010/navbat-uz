const { writeFileSync } = require("node:fs");
const { resolve } = require("node:path");

const url = (process.env.VITE_POCKETBASE_URL || "").replace(/\/$/, "");

if (process.env.VERCEL && !url) {
  throw new Error("VITE_POCKETBASE_URL Vercel Environment Variables ichida sozlanishi shart.");
}

if (process.env.VERCEL && !/^https:\/\//.test(url)) {
  throw new Error("Production PocketBase URL HTTPS bilan boshlanishi shart.");
}

const content = `window.POCKETBASE_URL = ${JSON.stringify(url)};\n`;
for (const file of ["pocket/config.js", "pocket/pb_public/config.js"]) {
  writeFileSync(resolve(__dirname, "..", file), content);
}
