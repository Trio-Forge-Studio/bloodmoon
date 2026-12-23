// node golden/fuzz/ask.mjs 'TEXT' ... : what roblox-ts and Bloodmoon make of each text.
import { compile } from "./oracle.mjs";
import { run } from "./bloodmoon.mjs";

const texts = process.argv.slice(2);
const theirs = compile(texts);
const ours = run(texts);
texts.forEach((text, i) => {
	const left = theirs[i].code ?? theirs[i].crash ?? theirs[i].problems.map(p => `${p.code} ${p.text}`).join("\n");
	const right = ours[i].code ?? ours[i].refused ?? ours[i].crash;
	console.log(`==== ${text}\n---- roblox-ts\n${left}\n---- Bloodmoon\n${left === right ? "the same" : right}`);
});
