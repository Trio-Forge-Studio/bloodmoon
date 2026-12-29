// The page in the Marketplace: its pictures come from the repository, so they have to be where README.md says.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const here = path.join(import.meta.dirname, "..");
const root = path.join(here, "../..");

test("the pictures of the page and the folder of the extension are where the package says", () => {
	const readme = fs.readFileSync(path.join(here, "README.md"), "utf8");
	const pictures = [...readme.matchAll(/https:\/\/raw\.githubusercontent\.com\/Trio-Forge-Studio\/bloodmoon\/HEAD\/([^)\s]+)/g)];
	assert.ok(pictures.length > 0);
	for (const [, file = ""] of pictures) assert.ok(fs.existsSync(path.join(root, file)), `README.md shows ${file}, which is not there`);
	const { repository } = JSON.parse(fs.readFileSync(path.join(here, "package.json"), "utf8"));
	assert.equal(path.join(root, repository.directory), here);
});
