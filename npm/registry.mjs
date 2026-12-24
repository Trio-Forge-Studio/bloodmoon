// A registry of npm on this machine, which holds only the packages in a folder and asks no other:
// `const at = await serve("npm/out")`, then `npm install --registry ${at.url}`.
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";

/** Serves the `.tgz` files of `dir`. */
export async function serve(dir) {
	const packages = new Map();
	const server = http.createServer((ask, answer) => {
		const wanted = decodeURIComponent(ask.url.split("?")[0].slice(1));
		const file = path.join(dir, path.basename(wanted));
		if (wanted.endsWith(".tgz") && fs.existsSync(file)) return answer.end(fs.readFileSync(file));
		const found = packages.get(wanted);
		answer.statusCode = found === undefined ? 404 : 200;
		answer.setHeader("content-type", "application/json");
		answer.end(JSON.stringify(found ?? { error: "not found" }));
	});
	await new Promise(done => server.listen(0, "127.0.0.1", done));
	const url = `http://127.0.0.1:${server.address().port}/`;
	for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".tgz"))) {
		const bytes = fs.readFileSync(path.join(dir, file));
		const manifest = JSON.parse(execFileSync("tar", ["-xzOf", file, "package/package.json"], { cwd: dir, encoding: "utf8" }));
		const integrity = `sha512-${crypto.createHash("sha512").update(bytes).digest("base64")}`;
		const shasum = crypto.createHash("sha1").update(bytes).digest("hex");
		const version = { ...manifest, dist: { tarball: `${url}${file}`, integrity, shasum } };
		packages.set(manifest.name, { name: manifest.name, "dist-tags": { latest: manifest.version }, versions: { [manifest.version]: version } });
	}
	return { url, close: () => server.close() };
}
