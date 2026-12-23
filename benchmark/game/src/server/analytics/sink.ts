import { RingBuffer } from "../../shared/util/ring-buffer";
import { Logger } from "../../shared/util/logger";
import { AnalyticsEvent, killsByEnemy, summarise } from "./events";

/** Where analytics events end up. */
export abstract class AnalyticsSink {
	abstract write(batch: ReadonlyArray<AnalyticsEvent>): Promise<void>;

	close(): Promise<void> {
		return Promise.resolve();
	}
}

/** Keeps the last events in memory, for the debug panel and tests. */
export class MemorySink extends AnalyticsSink {
	private readonly recent: RingBuffer<AnalyticsEvent>;
	private written = 0;

	constructor(capacity = 500) {
		super();
		this.recent = new RingBuffer(capacity);
	}

	async write(batch: ReadonlyArray<AnalyticsEvent>) {
		for (const event of batch) this.recent.push(event);
		this.written += batch.size();
	}

	events() {
		return this.recent.toArray();
	}

	total() {
		return this.written;
	}
}

/** Prints one line per batch: how many of each kind. */
export class PrintSink extends AnalyticsSink {
	private readonly log = new Logger("analytics");

	async write(batch: ReadonlyArray<AnalyticsEvent>) {
		const parts = new Array<string>();
		for (const [kind, count] of summarise(batch)) parts.push(`${kind}=${count}`);
		const kills = killsByEnemy(batch);
		if (kills.size() > 0) {
			const byEnemy = new Array<string>();
			for (const [enemy, count] of kills) byEnemy.push(`${enemy}:${count}`);
			parts.push(`(${byEnemy.join(" ")})`);
		}
		this.log.debug(parts.join(" "));
	}
}

/** Sends to several sinks; one failing does not stop the others. */
export class FanoutSink extends AnalyticsSink {
	constructor(private readonly sinks: ReadonlyArray<AnalyticsSink>) {
		super();
	}

	async write(batch: ReadonlyArray<AnalyticsEvent>) {
		await Promise.allSettled(this.sinks.map((sink) => sink.write(batch)));
	}

	async close() {
		await Promise.allSettled(this.sinks.map((sink) => sink.close()));
	}
}

/**
 * Holds events until there are `maxBatch` of them or `interval` seconds have passed, then
 * writes them in one go. A write that fails puts its events back, up to `maxHeld`.
 */
export class BatchingSink {
	private buffer = new Array<AnalyticsEvent>();
	private flushing = false;
	private running = true;

	constructor(
		private readonly inner: AnalyticsSink,
		private readonly maxBatch = 100,
		private readonly interval = 30,
		private readonly maxHeld = 5000,
	) {
		task.spawn(() => {
			while (this.running) {
				task.wait(this.interval);
				this.flush();
			}
		});
	}

	push(event: AnalyticsEvent) {
		this.buffer.push(event);
		if (this.buffer.size() >= this.maxBatch) this.flush();
	}

	held() {
		return this.buffer.size();
	}

	flush(): Promise<void> {
		if (this.flushing || this.buffer.isEmpty()) return Promise.resolve();
		const batch = this.buffer;
		this.buffer = [];
		this.flushing = true;
		return this.inner
			.write(batch)
			.catch(() => {
				const kept = [...batch, ...this.buffer];
				while (kept.size() > this.maxHeld) kept.shift();
				this.buffer = kept;
			})
			.finally(() => {
				this.flushing = false;
			});
	}

	async close() {
		this.running = false;
		await this.flush();
		await this.inner.close();
	}
}
