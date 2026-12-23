import { access } from "node:fs/promises";
const required = ["index.html", "style.css", "app.js", "netlify.toml", "netlify/functions/status.mjs", "netlify/functions/generate.mjs"];
for (const file of required) await access(new URL(`../${file}`, import.meta.url));
console.log("Biology AI: build checks passed.");
