import { readFile, readdir, writeFile } from "node:fs/promises";
const buildId = (await readFile(".next/BUILD_ID", "utf8")).trim();
const files = (await readdir(".next/static", { recursive: true }))
  .filter((name) => /\.(css|js|woff2?)$/.test(name))
  .map((name) => "/_next/static/" + name.split(/[\\/]/).map(encodeURIComponent).join("/"))
  .sort();
files.push("/fonts/Roboto-Regular.ttf");
const code = await readFile("offline/worker.js", "utf8");
await writeFile("public/worker.js", [
  "const buildId = " + JSON.stringify(buildId) + ";",
  "const files = " + JSON.stringify(files) + ";",
  code,
].join("\n"));
