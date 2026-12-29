// Lune in Studio's place, to try the trial itself: lune.luau runs Bloodmoon's plugin with its stand-in for Studio, and the witness.
import path from "node:path";
import { spawn } from "node:child_process";
import { sleep } from "../served.mjs";

export class LuneStudio {
	constructor(lune, witness, version) {
		this.version = version;
		this.lune = lune;
		this.witness = witness;
	}

	open(place) {
		const { port, token } = this.witness;
		this.said = "";
		this.process = spawn(this.lune, ["run", path.join(import.meta.dirname, "lune.luau"), place, String(port), token, this.version], { stdio: ["ignore", "pipe", "pipe"] });
		for (const out of [this.process.stdout, this.process.stderr]) out.on("data", d => (this.said += d));
		this.process.on("error", e => (this.failed = e.message));
		this.process.on("exit", code => {
			this.isOver = true;
			if (code) this.failed = this.said;
		});
	}

	end() {
		this.process?.kill("SIGKILL");
	}

	async stop() {
		if (!this.process || this.isOver) return;
		this.end();
		while (!this.isOver) await sleep(20);
	}
}
