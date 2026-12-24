import { EnemyKindId } from "../../shared/types/ids";
import { WaveDefinition } from "../../shared/types/rounds";
import { WaveSchedule } from "../../shared/domain/rounds/wave-schedule";

export interface WaveHost {
	/** Answers the new enemy's id, or 0 when it could not be spawned. */
	readonly spawn: (kind: EnemyKindId, position: Vector3) => number;
	readonly spawnPosition: () => Vector3;
	readonly aliveEnemies: () => number;
	readonly maxAlive: () => number;
}

/** Plays one wave's schedule out, holding spawns back while too many enemies are alive. */
export class WaveRunner {
	private readonly schedule: WaveSchedule;
	private readonly held = new Array<EnemyKindId>();
	private elapsed = 0;
	private spawned = 0;

	constructor(
		readonly index: number,
		readonly definition: WaveDefinition,
		players: number,
		private readonly host: WaveHost,
	) {
		this.schedule = new WaveSchedule(definition, players);
	}

	update(dt: number) {
		this.elapsed += dt;
		for (const event of this.schedule.due(this.elapsed)) this.held.push(event.enemy);
		while (!this.held.isEmpty() && this.host.aliveEnemies() < this.host.maxAlive()) {
			const kind = this.held.shift()!;
			if (this.host.spawn(kind, this.host.spawnPosition()) !== 0) this.spawned++;
		}
	}

	/** Enemies of this wave not spawned yet. */
	waiting() {
		return this.schedule.pending() + this.held.size();
	}

	doneSpawning() {
		return this.schedule.finished() && this.held.isEmpty();
	}

	/** Gives up on what has not spawned yet. */
	abandon() {
		this.held.clear();
		this.schedule.due(math.huge);
	}

	total() {
		return this.schedule.total;
	}

	spawnedCount() {
		return this.spawned;
	}
}
