import { OnStart, Service } from "@flamework/core";
import { Players, RunService } from "@rbxts/services";
import { CombatService } from "./combat-service";
import { RoundService } from "./round-service";
import { ShopService } from "./shop-service";
import { ProgressionService } from "./progression-service";
import { AnalyticsEvent } from "../analytics/events";
import { BatchingSink, FanoutSink, MemorySink, PrintSink } from "../analytics/sink";

type Unstamped = AnalyticsEvent extends infer E ? (E extends AnalyticsEvent ? Omit<E, "at"> : never) : never;

/** Records what happens in the game, in batches, for balancing and for the debug panel. */
@Service()
export class AnalyticsService implements OnStart {
	private readonly memory = new MemorySink(1000);
	private readonly sink = new BatchingSink(new FanoutSink([this.memory, new PrintSink()]), 200, RunService.IsStudio() ? 10 : 60);
	private readonly joinedAt = new Map<Player, number>();
	private readonly started = os.clock();

	constructor(
		private readonly combat: CombatService,
		private readonly rounds: RoundService,
		private readonly shop: ShopService,
		private readonly progression: ProgressionService,
	) {}

	onStart() {
		this.combat.enemyKilled.Connect((player, enemy) => this.record({ kind: "kill", userId: player.UserId, enemy }));
		this.shop.spent.Connect((player, coins) => this.record({ kind: "purchase", userId: player.UserId, coins }));
		this.progression.leveledUp.Connect((player, level) => this.record({ kind: "level_up", userId: player.UserId, level }));
		this.rounds.roundEnded.Connect(({ arena, outcome, wavesCleared, duration, players }) =>
			this.record({ kind: "round_end", arena, outcome, waves: wavesCleared, duration, players: players.size() }),
		);
		Players.PlayerAdded.Connect((player) => {
			this.joinedAt.set(player, os.clock());
			this.record({ kind: "session_start", userId: player.UserId });
		});
		Players.PlayerRemoving.Connect((player) => {
			const joined = this.joinedAt.get(player) ?? this.started;
			this.joinedAt.delete(player);
			this.record({ kind: "session_end", userId: player.UserId, seconds: os.clock() - joined });
		});
		game.BindToClose(() => {
			this.sink.close().await();
		});
	}

	record(event: Unstamped) {
		this.sink.push({ ...event, at: os.clock() - this.started } as AnalyticsEvent);
	}

	recent(): ReadonlyArray<AnalyticsEvent> {
		return this.memory.events();
	}
}
