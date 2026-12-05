import { access, readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile("module.json", "utf8"));
const packageData = JSON.parse(await readFile("package.json", "utf8"));
const requiredFiles = [
  ...manifest.esmodules,
  ...manifest.styles,
  ...manifest.languages.map(({ path }) => path),
  manifest.license,
  manifest.readme
];

for (const file of requiredFiles) await access(file);

if (manifest.id !== "enhancedcombathud-essence20") {
  throw new Error("Unexpected module id");
}

if (!manifest.relationships.requires.some(({ id }) => id === "enhancedcombathud")) {
  throw new Error("Argon Core must be a required module");
}

if (!manifest.relationships.systems.some(({ id }) => id === "essence20")) {
  throw new Error("Essence20 must be the declared system");
}

if (manifest.version !== packageData.version) {
  throw new Error("module.json and package.json versions must match");
}

// Foundry checks `manifest` for updates, so it must always resolve to the
// newest release; `download` is that one version's package.
const releases = `${manifest.url}/releases`;
if (manifest.manifest !== `${releases}/latest/download/module.json`) {
  throw new Error("manifest must be the latest-release module.json URL");
}
if (manifest.download !== `${releases}/download/v${manifest.version}/module.zip`) {
  throw new Error("download must be module.zip under the current version tag");
}

console.log(`Validated ${manifest.id} ${manifest.version}`);
