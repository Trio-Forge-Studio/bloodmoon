import { Logger } from "../../shared/util/logger";

const log = new Logger("autosave");

export interface Flushable {
	flush(save: boolean): number;
}

/** Saves dirty sessions on an interval, and once more when the server closes. */
export class Autosaver {
	private running = false;
	private saves = 0;

	constructor(
		private readonly target: Flushable,
		private readonly interval: number,
	) {}

	start() {
		if (this.running) return;
		this.running = true;
		task.spawn(() => {
			while (this.running) {
				task.wait(this.interval);
				if (!this.running) break;
				this.saveNow("interval");
			}
		});
		game.BindToClose(() => {
			this.running = false;
			this.saveNow("close");
		});
	}

	saveNow(reason: string) {
		const [ok, written] = pcall(() => this.target.flush(true));
		if (!ok) {
			log.warn(`save (${reason}) failed:`, written);
			return 0;
		}
		this.saves++;
		if (written > 0) log.debug(`saved ${written} profiles (${reason}, #${this.saves})`);
		return written;
	}

	stop() {
		this.running = false;
	}
}
