import { OnStart, OnTick, Service } from "@flamework/core";
import { Players, Workspace } from "@rbxts/services";
import Signal from "@rbxts/goodsignal";
import { Events } from "../network";
import { EnemyService } from "./enemy-service";
import { ProgressionService } from "./progression-service";
import { DataService } from "./data-service";
import { NotificationService } from "./notification-service";
import { RoundPhase, RoundSummary } from "../../shared/types/rounds";
import { Rng } from "../../shared/util/random";
import { RoundDirector } from "../rounds/round-director";
import { spawnPoints } from "../rounds/arena";

/** Runs the rounds: turns the director's events into rewards, saved numbers and messages. */
@Service()
export class RoundService implements OnStart, OnTick {
	readonly waveCleared = new Signal<(wave: number, players: Player[]) => void>();
	readonly roundEnded = new Signal<(summary: RoundSummary) => void>();

	private readonly director: RoundDirector;
	private readonly rng = new Rng(os.time() + 1);

	constructor(
		private readonly enemies: EnemyService,
		private readonly progression: ProgressionService,
		private readonly data: DataService,
		private readonly notifications: NotificationService,
	) {
		this.director = new RoundDirector({
			players: () => Players.GetPlayers(),
			livingPlayers: () =>
				Players.GetPlayers().filter((player) => {
					const humanoid = player.Character?.FindFirstChildOfClass("Humanoid");
					return humanoid !== undefined && humanoid.Health > 0;
				}),
			levels: () => Players.GetPlayers().map((player) => this.progression.levelOf(player)),
			aliveEnemies: () => this.enemies.aliveCount(),
			spawn: (kind, position) => this.enemies.spawn(kind, position),
			spawnPosition: () => spawnPoints.pick(this.rng),
			clearEnemies: () => this.enemies.clear(),
			serverTime: () => Workspace.GetServerTimeNow(),
		});
	}

	onStart() {
		const director = this.director;
		director.events.on("phase", (phase) => Events.phaseChanged.broadcast(phase));
		director.events.on("waveStarted", (wave, definition) => {
			if (definition.isBossWave) this.notifications.notifyAll("warning", "Something is coming", `Wave ${wave}`, 6);
		});
		director.events.on("waveCleared", (wave) => this.onWaveCleared(wave));
		director.events.on("ended", (summary) => this.onEnded(summary));

		this.enemies.died.Connect((_, __, killer) => {
			if (killer) director.scoreboard.add(killer.UserId, "kills");
		});
		this.enemies.damaged.Connect((_, amount, attacker) => {
			if (attacker) director.scoreboard.add(attacker.UserId, "damageDealt", amount);
		});
		this.enemies.attacked.Connect((player, info) => director.scoreboard.add(player.UserId, "damageTaken", info.amount));
		this.progression.coinsEarned.Connect((player, amount) => director.scoreboard.add(player.UserId, "coinsEarned", amount));

		Events.ready.connect((player) => Events.phaseChanged.fire(player, director.phase()));
		for (const player of Players.GetPlayers()) this.watch(player);
		Players.PlayerAdded.Connect((player) => this.watch(player));
	}

	onTick(dt: number) {
		this.director.update(dt);
	}

	phase(): RoundPhase {
		return this.director.phase();
	}

	forceWave(wave: number) {
		this.director.forceWave(wave);
	}

	skipPhase() {
		this.director.skipPhase();
	}

	private watch(player: Player) {
		this.director.scoreboard.join(player.UserId);
		player.CharacterAdded.Connect((character) => {
			const humanoid = character.WaitForChild("Humanoid", 10);
			if (humanoid?.IsA("Humanoid")) {
				humanoid.Died.Connect(() => this.director.scoreboard.add(player.UserId, "deaths"));
			}
		});
	}

	private onWaveCleared(wave: number) {
		const players = Players.GetPlayers();
		const bonus = this.director.currentArena().waves[wave - 1]?.bonusCoins ?? 0;
		for (const player of players) {
			if (bonus > 0) this.progression.addCoins(player, bonus, "wave");
			this.data.update(player, (data) => ({
				...data,
				lifetime: { ...data.lifetime, wavesCleared: data.lifetime.wavesCleared + 1 },
			}));
		}
		this.notifications.notifyAll("success", `Wave ${wave} cleared`, bonus > 0 ? `+${bonus} coins` : undefined);
		this.waveCleared.Fire(wave, players);
	}

	private onEnded(summary: RoundSummary) {
		Events.roundEnded.broadcast(summary);
		if (summary.outcome === "victory") {
			for (const player of Players.GetPlayers()) {
				this.data.update(player, (data) => ({ ...data, lifetime: { ...data.lifetime, roundsWon: data.lifetime.roundsWon + 1 } }));
			}
		}
		const mvp = summary.players[0];
		if (mvp && summary.players.size() > 1) {
			const name = Players.GetPlayerByUserId(mvp.userId)?.DisplayName;
			if (name !== undefined) this.notifications.notifyAll("reward", "Most valuable", name);
		}
		this.roundEnded.Fire(summary);
	}
}
