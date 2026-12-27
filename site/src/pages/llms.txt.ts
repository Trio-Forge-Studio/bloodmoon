// The documentation as a list for language models: https://llmstxt.org
import type { APIRoute } from "astro";
import { markdownPath } from "../lib/markdown-path.mjs";
import { siteDescription, siteName } from "../lib/meta";
import { parts } from "../lib/parts";
import { npm, repo } from "../lib/site";
import { version } from "../lib/source";

export const GET: APIRoute = async ({ site }) => {
	const at = (path: string) => new URL(path, site).href;
	const lists = (await parts()).map(({ label, pages }) => `## ${label}\n\n${pages.map((p) => `- [${p.title}](${at(markdownPath(p.path)!)}): ${p.description}`).join("\n")}`);
	const text = `# ${siteName}

> ${siteDescription}

Bloodmoon is one program, \`bloodmoon\`, that builds, lints, formats, tests and packs Roblox games written in TypeScript. It is compatible
with roblox-ts projects: it writes the same Luau as roblox-ts@next. It is a prototype: not ready for production, and free under the
MIT license. These pages are about version ${version}. Install it with \`npm install --save-dev bloodmoon\`. It is not affiliated with
roblox-ts, Flamework or Roblox.

Each page below is Markdown. Without \`.md\` at the end, and with a slash in its place, it is the same page for a browser.

${lists.join("\n\n")}

## Elsewhere

- [Source code](${repo}): the program, its tests and its benchmark
- [Changelog](${repo}/blob/main/CHANGELOG.md): what is new in each version, and its known limits
- [npm](${npm}): the package
`;
	return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
