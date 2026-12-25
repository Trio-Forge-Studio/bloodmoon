// A registry of npm on this machine, which holds only the packages in a folder and asks no other:
// `const at = await serve("npm/out")`, then `npm install --registry ${at.url}`. It also takes what
// `npm publish` sends, into its memory: `at.packages` is what it has, `at.trusted` what `npm trust`
// set, and `at.refuse(name)` says no to a package until `at.allow(name)`. After `at.hold(name)` it takes the
// package, but does not serve what it took until `at.show(name)`, as npm does for some minutes. With
// `at.holdFile(name)` it lists the package and only its files are missing, until `at.showFile(name)`: npm does that too.
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";

/** Serves the `.tgz` files of `dir`, or nothing at first. */
export async function serve(dir) {
	const packages = new Map();
	const sent = new Map();
	const trusted = new Map();
	const refused = new Set();
	const held = new Set();
	const without = new Set();
	const take = (name, { versions, "dist-tags": tags, _attachments }) => {
		const has = packages.get(name) ?? { name, "dist-tags": {}, versions: {} };
		const [version] = Object.keys(versions);
		if (refused.has(name) || Object.hasOwn(has.versions, version)) return 403;
		const file = `${name.replace("/", "-")}-${version}.tgz`;
		const bytes = Buffer.from(Object.values(_attachments)[0].data, "base64");
		sent.set(file, { name, bytes });
		has.versions[version] = { ...versions[version], dist: { ...versions[version].dist, tarball: url + file, shasum: crypto.createHash("sha1").update(bytes).digest("hex") } };
		has["dist-tags"] = { latest: version, ...has["dist-tags"], ...tags };
		packages.set(name, has);
		return 201;
	};
	const shown = name => (held.has(name) ? undefined : packages.get(name));
	/** Whom a package trusts to publish it: one, as with npm. */
	const trust = (name, [config]) => {
		if (!packages.has(name) || trusted.has(name)) return packages.has(name) ? 409 : 404;
		trusted.set(name, config);
		return 201;
	};
	const account = { "-/whoami": { username: "somebody" }, "-/npm/v1/user": { name: "somebody", email: "somebody@example.com", tfa: { pending: false, mode: "auth-and-writes" } } };
	const server = http.createServer((ask, answer) => {
		const wanted = decodeURIComponent(ask.url.split("?")[0].slice(1));
		const about = /^-\/package\/(.*)\/trust$/.exec(wanted)?.[1];
		if (ask.method === "PUT" || ask.method === "POST") {
			const parts = [];
			ask.on("data", part => parts.push(part));
			ask.on("end", () => {
				const body = JSON.parse(Buffer.concat(parts));
				answer.statusCode = about ? trust(about, body) : take(wanted, body);
				answer.end(JSON.stringify(about ? body : {}));
			});
			return;
		}
		if (sent.has(wanted) && !without.has(sent.get(wanted).name)) return answer.end(sent.get(wanted).bytes);
		const file = path.join(dir ?? "", path.basename(wanted));
		if (dir && wanted.endsWith(".tgz") && fs.existsSync(file)) return answer.end(fs.readFileSync(file));
		const cut = wanted.lastIndexOf("/");
		const found = account[wanted] ?? (about && trusted.has(about) ? [trusted.get(about)] : undefined) ?? shown(wanted) ?? shown(wanted.slice(0, cut))?.versions[wanted.slice(cut + 1)];
		answer.statusCode = found === undefined ? 404 : 200;
		answer.setHeader("content-type", "application/json");
		answer.end(JSON.stringify(found ?? { error: "not found" }));
	});
	await new Promise(done => server.listen(0, "127.0.0.1", done));
	const url = `http://127.0.0.1:${server.address().port}/`;
	for (const file of dir ? fs.readdirSync(dir).filter(f => f.endsWith(".tgz")) : []) {
		const bytes = fs.readFileSync(path.join(dir, file));
		const manifest = JSON.parse(execFileSync("tar", ["-xzOf", file, "package/package.json"], { cwd: dir, encoding: "utf8" }));
		const integrity = `sha512-${crypto.createHash("sha512").update(bytes).digest("base64")}`;
		const shasum = crypto.createHash("sha1").update(bytes).digest("hex");
		const version = { ...manifest, dist: { tarball: `${url}${file}`, integrity, shasum } };
		packages.set(manifest.name, { name: manifest.name, "dist-tags": { latest: manifest.version }, versions: { [manifest.version]: version } });
	}
	return { url, packages, trusted, refuse: name => refused.add(name), allow: name => refused.delete(name), hold: name => held.add(name), show: name => held.delete(name), holdFile: name => without.add(name), showFile: name => without.delete(name), close: () => server.close() };
}
