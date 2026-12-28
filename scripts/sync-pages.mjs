import { cpSync, readdirSync, writeFileSync } from "node:fs";

const output = new URL("../dist/", import.meta.url);
const repository = new URL("../", import.meta.url);
for (const name of readdirSync(output)) {
  cpSync(new URL(name, output), new URL(name, repository), { recursive: true });
}
writeFileSync(new URL(".nojekyll", repository), "");
