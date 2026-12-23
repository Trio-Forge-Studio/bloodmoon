// What the server and the clients say to each other. The Flamework variant gives these
// interfaces to Flamework's networking; the plain one to its own remotes. Either way the
// names and payloads are the same.
import { AbilityId, OfferId, QuestId, SlotKey } from "./ids";
import { EquipSlot } from "./items";
import { PlayerData } from "./player-data";
import { HitReport, AttackRequest } from "./combat";
import { EnemySnapshot } from "./enemies";
import { RoundPhase, RoundSummary } from "./rounds";
import { PurchaseResult, ShopRotation } from "./shop";
import { Notification } from "./notifications";
import { LeaderboardEntry, LeaderboardStat } from "./leaderboard";
import { SettingKey } from "./settings";
import { StatusEffectInfo } from "./abilities";

export interface ClientToServerEvents {
	attack(request: AttackRequest): void;
	useAbility(ability: AbilityId, target: Vector3): void;
	equip(key: SlotKey): void;
	unequip(slot: EquipSlot): void;
	useItem(key: SlotKey): void;
	dropItem(key: SlotKey, amount: number): void;
	trackQuest(quest: QuestId): void;
	changeSetting(key: SettingKey, value: unknown): void;
	ready(): void;
}

export interface ServerToClientEvents {
	dataLoaded(data: PlayerData): void;
	walletChanged(coins: number, gems: number): void;
	inventoryChanged(data: Pick<PlayerData, "inventory" | "equipment">): void;
	questsChanged(data: Pick<PlayerData, "quests" | "completedQuests">): void;
	levelChanged(level: number, experience: number): void;
	phaseChanged(phase: RoundPhase): void;
	roundEnded(summary: RoundSummary): void;
	hit(report: HitReport): void;
	enemiesChanged(enemies: ReadonlyArray<EnemySnapshot>): void;
	effectsChanged(userId: number, effects: ReadonlyArray<StatusEffectInfo>): void;
	notify(notification: Notification): void;
	rotationChanged(rotation: ShopRotation): void;
}

export interface ClientToServerFunctions {
	purchase(offer: OfferId): PurchaseResult;
	sell(key: SlotKey, amount: number): number | undefined;
	claimQuest(quest: QuestId): boolean;
	getLeaderboard(stat: LeaderboardStat): ReadonlyArray<LeaderboardEntry>;
	getRotation(): ShopRotation;
}

export interface ServerToClientFunctions {}
