// Run by `npm version`: copies the new package.json version into module.json
// and points its download at that version's release package.
import { readFile, writeFile } from "node:fs/promises";

const { version } = JSON.parse(await readFile("package.json", "utf8"));
const source = await readFile("module.json", "utf8");
const { url } = JSON.parse(source);

function setField(text, field, value) {
  const pattern = new RegExp(`^(  "${field}": )"[^"]*"`, "m");
  if (!pattern.test(text)) throw new Error(`module.json has no top-level ${field}`);
  return text.replace(pattern, `$1"${value}"`);
}

let updated = setField(source, "version", version);
updated = setField(updated, "download", `${url}/releases/download/v${version}/module.zip`);

JSON.parse(updated);
await writeFile("module.json", updated);
console.log(`module.json set to ${version}`);
