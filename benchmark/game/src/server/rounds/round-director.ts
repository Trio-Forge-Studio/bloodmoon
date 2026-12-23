import { EnemyKindId } from "../../shared/types/ids";
import { ArenaDefinition, RoundOutcome, RoundPhase, RoundSummary, WaveDefinition } from "../../shared/types/rounds";
import { GAME } from "../../shared/config/game";
import { ARENAS } from "../../shared/config/arenas";
import { createRoundMachine, RoundEvent } from "../../shared/domain/rounds/round-machine";
import { RoundScoreboard } from "../../shared/domain/rounds/scoring";
import { EventBus } from "../../shared/util/signal";
import { Logger } from "../../shared/util/logger";
import { applyLighting, chooseArena } from "./arena";
import { WaveRunner } from "./wave-runner";

export interface RoundHost {
	readonly players: () => ReadonlyArray<Player>;
	readonly livingPlayers: () => ReadonlyArray<Player>;
	readonly levels: () => ReadonlyArray<number>;
	readonly aliveEnemies: () => number;
	readonly spawn: (kind: EnemyKindId, position: Vector3) => number;
	readonly spawnPosition: () => Vector3;
	readonly clearEnemies: () => void;
	readonly serverTime: () => number;
}

export type DirectorEvents = {
	phase: [phase: RoundPhase];
	waveStarted: [wave: number, definition: WaveDefinition];
	waveCleared: [wave: number];
	ended: [summary: RoundSummary];
};

const log = new Logger("rounds");

/** Runs rounds from the lobby to the results, without knowing about the network or the services. */
export class RoundDirector {
	readonly events = new EventBus<DirectorEvents>();
	readonly scoreboard = new RoundScoreboard();
	private readonly machine = createRoundMachine();
	private current: RoundPhase = { name: "lobby", playersNeeded: GAME.minPlayersToStart };
	private arena: ArenaDefinition = ARENAS[0];
	private runner?: WaveRunner;
	private wave = 0;
	private startedAt = 0;

	constructor(private readonly host: RoundHost) {}

	phase(): RoundPhase {
		return this.current;
	}

	currentArena() {
		return this.arena;
	}

	update(dt: number) {
		const players = this.host.players();
		const now = this.host.serverTime();
		const current = this.current;
		switch (current.name) {
			case "lobby":
				if (players.size() >= current.playersNeeded) this.beginIntermission(now);
				break;
			case "intermission":
				if (players.isEmpty()) this.toLobby("abandon");
				else if (now >= current.endsAt) this.startWave(1, now);
				break;
			case "wave":
				this.updateWave(dt, now, players);
				break;
			case "breather":
				if (players.isEmpty()) this.finish("abandoned", now, "abandon");
				else if (now >= current.endsAt) this.startWave(current.wave + 1, now);
				break;
			case "results":
				if (now >= current.endsAt) this.toLobby("reset");
				break;
		}
	}

	/** Jumps to wave `wave`, from wherever the round is. For tests and admin commands. */
	forceWave(wave: number) {
		const now = this.host.serverTime();
		const target = math.clamp(wave, 1, this.arena.waves.size());
		switch (this.current.name) {
			case "lobby":
				this.beginIntermission(now);
				this.startWave(target, now);
				break;
			case "intermission":
			case "breather":
				this.startWave(target, now);
				break;
			case "wave":
				this.runner?.abandon();
				this.host.clearEnemies();
				this.runWave(target, now);
				break;
			case "results":
				log.warn("cannot force a wave while results are shown");
				break;
		}
	}

	/** Ends the current wait now; in a wave, removes what is left of it. */
	skipPhase() {
		const current = this.current;
		switch (current.name) {
			case "intermission":
			case "breather":
			case "results":
				this.setPhase({ ...current, endsAt: this.host.serverTime() });
				break;
			case "wave":
				this.runner?.abandon();
				this.host.clearEnemies();
				break;
			case "lobby":
				this.beginIntermission(this.host.serverTime());
				break;
		}
	}

	private beginIntermission(now: number) {
		if (!this.machine.send("start")) return;
		this.arena = chooseArena(this.host.levels());
		applyLighting(this.arena);
		this.scoreboard.reset();
		for (const player of this.host.players()) this.scoreboard.join(player.UserId);
		this.startedAt = now;
		this.setPhase({ name: "intermission", endsAt: now + GAME.intermissionSeconds });
	}

	private startWave(wave: number, now: number) {
		if (!this.machine.send("begin")) return;
		this.runWave(wave, now);
	}

	private runWave(wave: number, _now: number) {
		this.wave = wave;
		const definition = this.arena.waves[wave - 1];
		this.runner = new WaveRunner(wave, definition, this.host.players().size(), {
			spawn: (kind, position) => this.host.spawn(kind, position),
			spawnPosition: () => this.host.spawnPosition(),
			aliveEnemies: () => this.host.aliveEnemies(),
			maxAlive: () => GAME.maxEnemiesAlive,
		});
		this.events.emit("waveStarted", wave, definition);
		this.setPhase({ name: "wave", wave, enemiesLeft: this.runner.total() });
	}

	private updateWave(dt: number, now: number, players: ReadonlyArray<Player>) {
		const runner = this.runner;
		if (!runner) return;
		runner.update(dt);
		if (players.isEmpty()) return this.finish("abandoned", now, "abandon");
		if (this.host.livingPlayers().isEmpty()) return this.finish("defeat", now, "wipe");
		const left = runner.waiting() + this.host.aliveEnemies();
		if (left === 0 && runner.doneSpawning()) {
			this.events.emit("waveCleared", this.wave);
			if (this.wave >= this.arena.waves.size()) return this.finish("victory", now, "finish");
			this.machine.send("clear");
			this.setPhase({ name: "breather", wave: this.wave, endsAt: now + GAME.breatherSeconds });
			return;
		}
		const current = this.current;
		if (current.name === "wave" && current.enemiesLeft !== left) this.setPhase({ ...current, enemiesLeft: left });
	}

	private finish(outcome: RoundOutcome, now: number, event: RoundEvent) {
		if (!this.machine.send(event)) return;
		this.runner?.abandon();
		this.runner = undefined;
		this.host.clearEnemies();
		const cleared = outcome === "victory" ? this.wave : math.max(0, this.wave - 1);
		const summary: RoundSummary = {
			arena: this.arena.id,
			outcome,
			wavesCleared: cleared,
			duration: now - this.startedAt,
			players: this.scoreboard.snapshot(),
		};
		this.setPhase({ name: "results", outcome, endsAt: now + GAME.resultsSeconds });
		this.events.emit("ended", summary);
		log.info(`round ended: ${outcome} after ${cleared} waves in ${this.arena.name}`);
	}

	private toLobby(event: RoundEvent) {
		if (!this.machine.send(event)) return;
		this.wave = 0;
		this.host.clearEnemies();
		this.setPhase({ name: "lobby", playersNeeded: GAME.minPlayersToStart });
	}

	private setPhase(phase: RoundPhase) {
		this.current = phase;
		this.events.emit("phase", phase);
	}
}
