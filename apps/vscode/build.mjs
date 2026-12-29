// node build.mjs
//
// Bundles the extension into dist/extension.js, and copies the icon and the license from the repository. It stops when
// a package goes into the bundle that THIRD_PARTY_NOTICES.md does not name with its version.
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const here = import.meta.dirname;
const { metafile } = await build({
	absWorkingDir: here,
	entryPoints: ["src/extension.ts"],
	outfile: "dist/extension.js",
	bundle: true,
	platform: "node",
	format: "cjs",
	// What the oldest VS Code in package.json runs extensions with.
	target: "node20",
	external: ["vscode"],
	minifySyntax: true,
	minifyWhitespace: true,
	legalComments: "none",
	metafile: true,
	logLevel: "warning",
});

const notices = fs.readFileSync(path.join(here, "THIRD_PARTY_NOTICES.md"), "utf8");
const folders = new Set(Object.keys(metafile.inputs).flatMap(file => /^.*node_modules\/(?:@[^/]+\/)?[^/]+/.exec(file) ?? []));
const missing = [...folders]
	.map(folder => JSON.parse(fs.readFileSync(path.join(here, folder, "package.json"), "utf8")))
	.filter(({ name, version }) => !notices.includes(`## ${name} ${version}\n`));
if (missing.length > 0) {
	console.error(`build: THIRD_PARTY_NOTICES.md lacks ${missing.map(({ name, version }) => `${name} ${version}`).join(", ")}`);
	process.exit(1);
}

fs.copyFileSync(path.join(here, "../../docs/brand/icon-512.png"), path.join(here, "icon.png"));
fs.copyFileSync(path.join(here, "../../LICENSE"), path.join(here, "LICENSE"));
