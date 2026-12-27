// @ts-check
// Asks the site that was built, with its Worker, as Cloudflare would run them: `npm run build`, then `npm test`.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { convertV4MiniflareOptions, Miniflare } from "miniflare";
import { unstable_getMiniflareWorkerOptions as options } from "wrangler";
import { wantsMarkdown } from "./index.mjs";

const site = "https://bloodmoon-rbx.dev";
const chrome = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
/** @type {Miniflare} */
let cloudflare;

before(() => {
	const { workerOptions } = options("wrangler.jsonc");
	const modules = ["worker/index.mjs", "src/lib/markdown-path.mjs"].map((path) => ({ type: /** @type {const} */ ("ESModule"), path }));
	cloudflare = new Miniflare(convertV4MiniflareOptions({ workers: [{ ...workerOptions, name: "site", modulesRoot: ".", modules }] }));
});
after(() => cloudflare.dispose());

/** @param {string} url @param {string | undefined} [accept] @param {RequestInit} [init] */
async function ask(url, accept, init = {}) {
	const response = await cloudflare.dispatchFetch(new URL(url, site).href, { redirect: "manual", ...(/** @type {any} */ (init)), headers: { ...(accept && { accept }), ...(/** @type {any} */ (init.headers)) } });
	return { status: response.status, type: response.headers.get("content-type"), vary: response.headers.get("vary"), to: response.headers.get("location"), link: response.headers.get("link"), headers: response.headers, text: await response.text() };
}

test("which Accept asks for Markdown", () => {
	for (const yes of ["text/markdown", "text/markdown, text/html, */*", "text/markdown;q=1.0, text/html;q=0.9", "TEXT/Markdown ; Q=0.8, */*;q=0.1", "text/html;q=0.5,text/markdown;q=0.5", "text/markdown;charset=utf-8"]) assert(wantsMarkdown(yes), yes);
	for (const no of [null, "", "*/*", "text/*", "text/html", chrome, "text/markdown;q=0", "text/markdown;q=0.5, text/html", "text/markdown;q=0.5, */*;q=0.8", "text/markdown;q=high", "application/json", "text/plain"]) assert(!wantsMarkdown(no), String(no));
});

test("www leads to the same address without it", async () => {
	for (const [from, to] of [
		["https://www.bloodmoon-rbx.dev/", `${site}/`],
		["http://www.bloodmoon-rbx.dev/", `${site}/`],
		["https://www.bloodmoon-rbx.dev/docs/errors/?a=1&b=%20x", `${site}/docs/errors/?a=1&b=%20x`],
		["https://www.bloodmoon-rbx.dev/not/there?x", `${site}/not/there?x`],
		["https://www.bloodmoon-rbx.dev//example.com/", `${site}//example.com/`],
	]) {
		for (const accept of [chrome, "text/markdown"]) {
			for (const method of ["GET", "HEAD"]) {
				const r = await ask(from, accept, { method, headers: { "sec-fetch-mode": "navigate" } });
				assert.deepEqual([r.status, r.to], [301, to]);
			}
		}
	}
});

test("a page is HTML for browsers, search engines and all who do not ask", async () => {
	for (const accept of [chrome, "*/*", undefined, "text/html, text/markdown;q=0.9"]) {
		for (const path of ["/", "/docs/errors/"]) {
			const r = await ask(path, accept);
			assert.deepEqual([r.status, r.type, r.vary], [200, "text/html; charset=utf-8", "Accept"]);
			assert.match(r.text, /^<!doctype html>/i);
			assert(r.headers.get("etag"));
			assert.equal(r.headers.get("x-frame-options"), "DENY");
		}
	}
});

test("a page is Markdown for who asks", async () => {
	const r = await ask("/docs/errors/?from=x", "text/markdown, text/html, */*");
	assert.deepEqual([r.status, r.type, r.vary], [200, "text/markdown; charset=utf-8", "Accept"]);
	assert.equal(r.link, `<${site}/docs/errors/>; rel="canonical"`);
	assert.equal(r.headers.get("content-location"), "/docs/errors.md");
	assert.equal(r.headers.get("x-content-type-options"), "nosniff");
	const file = await ask("/docs/errors.md");
	assert.deepEqual([file.status, file.type, file.link], [200, "text/markdown; charset=utf-8", r.link]);
	assert.equal(file.text, r.text);
	assert.match(r.text, /^# Error messages\n/);

	const home = await ask("/", "text/markdown");
	assert.deepEqual([home.status, home.type, home.link], [200, "text/markdown; charset=utf-8", `<${site}/>; rel="canonical"`]);
	assert.equal(home.text, (await ask("/llms.txt")).text);
});

test("each form is asked for again under its own tag", async () => {
	for (const accept of [chrome, "text/markdown"]) {
		const etag = String((await ask("/docs/errors/", accept)).headers.get("etag"));
		const again = await ask("/docs/errors/", accept, { headers: { "if-none-match": etag } });
		assert.deepEqual([again.status, again.vary, again.text], [304, "Accept", ""]);
		const other = await ask("/docs/errors/", accept === chrome ? "text/markdown" : chrome, { headers: { "if-none-match": etag } });
		assert.equal(other.status, 200);
	}
});

test("HEAD says what GET would, without the text", async () => {
	for (const accept of [chrome, "text/markdown"]) {
		for (const path of ["/", "/docs/errors/", "/docs/not-there/"]) {
			const [head, get] = [await ask(path, accept, { method: "HEAD" }), await ask(path, accept)];
			assert.deepEqual([head.status, head.type, head.vary, head.text], [get.status, get.type, get.vary, ""]);
		}
	}
});

test("without the slash at the end, one is led to it", async () => {
	for (const accept of [chrome, "text/markdown"]) {
		const r = await ask("/docs/errors?x=1", accept);
		assert.deepEqual([r.status, r.to], [307, "/docs/errors/?x=1"]);
	}
});

test("what is not there is a 404 in both forms", async () => {
	for (const path of ["/docs/not-there/", "/not-there", "/docs/a/b/c/", "/docs/not-there.md"]) {
		const html = await ask(path, chrome, { headers: { "sec-fetch-mode": "navigate" } });
		assert.deepEqual([html.status, html.type, html.vary], [404, "text/html; charset=utf-8", "Accept"]);
		const markdown = await ask(path, "text/markdown");
		assert.deepEqual([markdown.status, markdown.type, markdown.vary], [404, "text/markdown; charset=utf-8", "Accept"]);
		assert.match(markdown.text, /^# Page not found\n/);
	}
});

test("what a page loads never passes through the Worker, and files are what they were", async () => {
	const home = (await ask("/")).text;
	const hashed = [...home.matchAll(/\/_astro\/[\w.-]+/g)].map(([path]) => path);
	assert(hashed.length > 4);
	// Behind the Worker, www would lead away.
	for (const path of [...new Set(hashed), "/favicon.svg", "/favicon.ico", "/social-preview.png", "/og/lint.png", "/pagefind/pagefind.js", "/site.webmanifest"]) {
		assert.equal((await ask(`https://www.bloodmoon-rbx.dev${path}`)).status, 200, path);
	}
	assert.match(String((await ask(hashed[0])).headers.get("cache-control")), /immutable/);
	for (const path of ["/robots.txt", "/sitemap-index.xml", "/llms.txt"]) assert.equal((await ask(path, "text/markdown")).status, 200, path);
});

test("an error in the Worker gives the file as it is", async () => {
	const { default: worker } = await import("./index.mjs");
	const wrong = console.error;
	console.error = () => {};
	let calls = 0;
	const ASSETS = { fetch: async () => (calls++ ? new Response("the page") : Promise.reject(new Error("no"))) };
	const r = await worker.fetch(new Request(`${site}/docs/errors/`, { headers: { accept: "text/markdown" } }), { ASSETS });
	console.error = wrong;
	assert.equal(await r.text(), "the page");
});

test("a page that moved leads on, in both forms", async () => {
	for (const accept of [chrome, "text/markdown"]) {
		for (const path of ["/docs/rojo/?x=1", "/docs/rojo?x=1"]) {
			const r = await ask(path, accept);
			assert.deepEqual([r.status, r.to], [301, "/docs/studio/?x=1"]);
		}
	}
});
