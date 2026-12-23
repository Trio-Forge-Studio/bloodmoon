import { OnStart, Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import Signal from "@rbxts/goodsignal";
import { Events } from "../network";
import { GAME } from "../../shared/config/game";
import { PlayerData } from "../../shared/types/player-data";
import { SettingKey, Settings } from "../../shared/types/settings";
import { createDefaultData } from "../../shared/domain/data/defaults";
import { migrate } from "../../shared/domain/data/migrations";
import { createBackend, DataBackend } from "../data/profile-store";
import { SessionCache } from "../data/session";
import { Autosaver } from "../data/autosave";
import { isSameDay, DAY } from "../../shared/util/time";
import { Logger } from "../../shared/util/logger";
import { retry } from "../../shared/util/promise";

const log = new Logger("data");

/** Checks for each setting a client may change, so that a bad value never reaches saved data. */
const SETTING_CHECKS: { readonly [K in SettingKey]: (value: unknown) => value is Settings[K] } = {
	musicVolume: (v): v is number => typeIs(v, "number") && v >= 0 && v <= 1,
	effectsVolume: (v): v is number => typeIs(v, "number") && v >= 0 && v <= 1,
	cameraShake: (v): v is boolean => typeIs(v, "boolean"),
	damageNumbers: (v): v is boolean => typeIs(v, "boolean"),
	showTips: (v): v is boolean => typeIs(v, "boolean"),
	keybinds: (v): v is Settings["keybinds"] => {
		if (!typeIs(v, "table")) return false;
		for (const [action, key] of pairs(v)) if (!typeIs(action, "string") || !typeIs(key, "string")) return false;
		return true;
	},
};

/** Loads, keeps and saves every player's data, and tells each client what changed in theirs. */
@Service()
export class DataService implements OnStart {
	readonly loaded = new Signal<(player: Player, data: PlayerData) => void>();
	readonly changed = new Signal<(player: Player, data: PlayerData, previous: PlayerData) => void>();

	private readonly sessions = new SessionCache<PlayerData>();
	private backend?: DataBackend<PlayerData>;
	private autosaver?: Autosaver;

	onStart() {
		this.backend = createBackend(`PlayerData_v${GAME.dataVersion}`, createDefaultData());
		log.info(`storing data with ${this.backend.name}`);
		this.autosaver = new Autosaver(this.sessions, GAME.autosaveSeconds);
		this.autosaver.start();

		Players.PlayerAdded.Connect((player) => this.load(player));
		Players.PlayerRemoving.Connect((player) => this.release(player));
		for (const player of Players.GetPlayers()) task.spawn(() => this.load(player));

		Events.ready.connect((player) => {
			const data = this.get(player);
			if (data) Events.dataLoaded.fire(player, data);
		});
		Events.changeSetting.connect((player, key, value) => this.changeSetting(player, key, value));
		this.changed.Connect((player, data, previous) => this.replicate(player, data, previous));
	}

	get(player: Player): PlayerData | undefined {
		return this.sessions.get(player);
	}

	players(): Player[] {
		return this.sessions.active();
	}

	/** Replaces a player's data with what `change` makes of it. Nothing happens before it has loaded. */
	update(player: Player, change: (data: PlayerData) => PlayerData): PlayerData | undefined {
		const previous = this.sessions.get(player);
		if (!previous) return undefined;
		const updated = change(previous);
		if (updated === previous) return previous;
		this.sessions.set(player, updated);
		this.changed.Fire(player, updated, previous);
		return updated;
	}

	private async load(player: Player) {
		if (!this.backend || !this.sessions.begin(player)) return;
		const backend = this.backend;
		try {
			const handle = await retry(() => backend.open(player.UserId), 3, 1);
			const outcome = migrate(handle.read());
			if (outcome.kind === "migrated") log.info(`${player.Name}: data migrated from v${outcome.from}:`, outcome.steps.join("; "));
			if (outcome.kind === "reset") log.warn(`${player.Name}: data reset, ${outcome.reason}`);
			const data = this.welcome(outcome.data);
			if (!this.sessions.activate(player, handle, data)) {
				handle.release();
				return;
			}
			handle.onLost(() => {
				if (player.Parent) player.Kick("Your data was opened on another server.");
			});
			this.loaded.Fire(player, data);
			Events.dataLoaded.fire(player, data);
		} catch (problem) {
			log.error(`could not load ${player.Name}:`, problem);
			this.sessions.end(player);
			if (player.Parent) player.Kick("Your data could not be loaded. Please rejoin.");
		}
	}

	/** Counts a login: keeps the streak going if the last one was yesterday. */
	private welcome(data: PlayerData, at = os.time()): PlayerData {
		if (isSameDay(data.lastLogin, at)) return { ...data, lastLogin: at };
		const consecutive = isSameDay(data.lastLogin + DAY, at);
		return { ...data, lastLogin: at, loginStreak: consecutive ? data.loginStreak + 1 : 1 };
	}

	private release(player: Player) {
		const data = this.sessions.end(player);
		if (data) log.debug(`released ${player.Name} at level ${data.progression.level}`);
	}

	private changeSetting(player: Player, key: SettingKey, value: unknown) {
		const check = SETTING_CHECKS[key] as ((value: unknown) => boolean) | undefined;
		if (!check || !check(value)) return;
		this.update(player, (data) => ({ ...data, settings: { ...data.settings, [key]: value } }));
	}

	/** Sends only the parts that changed. Data is never changed in place, so comparing tables is enough. */
	private replicate(player: Player, data: PlayerData, previous: PlayerData) {
		if (data.wallet !== previous.wallet) Events.walletChanged.fire(player, data.wallet.coins, data.wallet.gems);
		if (data.inventory !== previous.inventory || data.equipment !== previous.equipment) {
			Events.inventoryChanged.fire(player, { inventory: data.inventory, equipment: data.equipment });
		}
		if (data.quests !== previous.quests || data.completedQuests !== previous.completedQuests) {
			Events.questsChanged.fire(player, { quests: data.quests, completedQuests: data.completedQuests });
		}
		if (data.progression !== previous.progression) {
			Events.levelChanged.fire(player, data.progression.level, data.progression.experience);
		}
	}
}
