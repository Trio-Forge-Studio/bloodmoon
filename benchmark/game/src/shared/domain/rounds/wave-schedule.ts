import { EnemyKindId } from "../../types/ids";
import { WaveDefinition } from "../../types/rounds";
import { PriorityQueue } from "../../util/priority-queue";

export interface SpawnEvent {
	/** Seconds after the wave began. */
	readonly at: number;
	readonly enemy: EnemyKindId;
	readonly index: number;
}

/** More players face more enemies: half as many again for each one after the first. */
export function scaledCount(count: number, players: number): number {
	return math.max(1, math.floor(count * (1 + 0.5 * math.max(0, players - 1))));
}

/** A wave's entries, laid out as one queue of spawns in time order. */
export class WaveSchedule {
	readonly total: number;
	readonly length: number;
	private readonly queue = new PriorityQueue<SpawnEvent>();

	constructor(
		readonly definition: WaveDefinition,
		players: number,
	) {
		let total = 0;
		let length = 0;
		for (const { enemy, count, interval, delay = 0 } of definition.entries) {
			const scaled = scaledCount(count, players);
			for (let i = 0; i < scaled; i++) {
				const at = delay + i * interval;
				this.queue.push({ at, enemy, index: total }, at);
				length = math.max(length, at);
				total++;
			}
		}
		this.total = total;
		this.length = length;
	}

	/** Takes every spawn that is due by `elapsed`. */
	due(elapsed: number): SpawnEvent[] {
		const ready = new Array<SpawnEvent>();
		while ((this.queue.peekPriority() ?? math.huge) <= elapsed) {
			const event = this.queue.pop();
			if (event === undefined) break;
			ready.push(event);
		}
		return ready;
	}

	pending() {
		return this.queue.size();
	}

	finished() {
		return this.queue.isEmpty();
	}

	/** Spawns per enemy kind, for the banner. */
	composition(): Map<EnemyKindId, number> {
		const counts = new Map<EnemyKindId, number>();
		for (const entry of this.definition.entries) counts.set(entry.enemy, (counts.get(entry.enemy) ?? 0) + entry.count);
		return counts;
	}
}
