// node packages/rojo/studio/test.mjs [TEXT]    the tests of the Studio plugin, in Lune, and whether the program has its Luau as it is now
import path from "node:path";
import { spawnSync } from "node:child_process";
import { lune } from "./lune.mjs";

const here = import.meta.dirname;
const run = (program, args) => {
	const done = spawnSync(program, args, { stdio: "inherit" });
	if (done.error) console.error(`cannot run ${program}: ${done.error.message}`);
	return done.status === 0;
};
const isCopied = run(process.execPath, [path.join(here, "copy.mjs"), "--check"]);
const isRight = run(lune(), ["run", path.join(here, "tests", "run"), ...process.argv.slice(2)]);
process.exit(isCopied && isRight ? 0 : 1);
