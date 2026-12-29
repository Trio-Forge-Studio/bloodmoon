// @ts-check
// When a page last changed: the date of the last commit that touched its files. A clone without history, as
// GitHub Actions makes one, would give every page the date of today, so there it answers nothing.
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

// While building, this file lies in a bundle, so the folder of the site is the one that Astro runs in.
const site = path.basename(process.cwd()) === "site" ? process.cwd() : fileURLToPath(new URL("../../", import.meta.url));

/** What git answers, or nothing where it cannot. @param {string[]} args */
export function git(args) {
	try {
		return execFileSync("git", args, { cwd: site, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
	} catch {
		return "";
	}
}
const whole = git(["rev-parse", "--is-shallow-repository"]) === "false";

/** The files of the site that make the page at `pathname`. @param {string} pathname */
function files(pathname) {
	const page = /^\/docs\/([a-z0-9-]+)\/$/.exec(pathname)?.[1];
	if (page) return [`src/content/docs/docs/${page}.mdx`];
	if (pathname === "/") return ["src/pages/index.astro", "src/components/landing", "src/components/Speed.astro"];
	return [];
}

/** @param {string} pathname @returns {string | undefined} */
export function changed(pathname) {
	const of = files(pathname);
	return (whole && of.length > 0 && git(["log", "-1", "--format=%cI", "--", ...of])) || undefined;
}
