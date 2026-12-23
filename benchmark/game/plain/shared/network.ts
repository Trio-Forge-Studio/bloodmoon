// The checks the server makes of what clients send, written out by hand: what Flamework's
// transformer would generate from the types.
import { t } from "@rbxts/t";
import { ClientToServerEvents, ClientToServerFunctions, ServerToClientEvents } from "./types/network";
import { Validator, Validators } from "./remotes";

const args =
	(...checks: t.check<unknown>[]): Validator =>
	(values) => {
		if (values.size() > checks.size()) return false;
		for (let i = 0; i < checks.size(); i++) if (!checks[i](values[i])) return false;
		return true;
	};

const isSlotKey = t.intersection(t.integer, t.numberMin(0));
const isEquipSlot = t.literal("weapon", "head", "body", "trinket");
const isSettingKey = t.literal("musicVolume", "effectsVolume", "cameraShake", "damageNumbers", "showTips", "keybinds");
const isLeaderboardStat = t.literal("kills", "wavesCleared", "roundsWon", "level");

export const INCOMING_EVENTS: Validators<ClientToServerEvents> = {
	attack: args(t.interface({ direction: t.Vector3, origin: t.Vector3, sequence: t.number })),
	useAbility: args(t.string, t.Vector3),
	equip: args(isSlotKey),
	unequip: args(isEquipSlot),
	useItem: args(isSlotKey),
	dropItem: args(isSlotKey, t.integer),
	trackQuest: args(t.string),
	changeSetting: args(isSettingKey, t.any),
	ready: args(),
};

export const OUTGOING_EVENTS: ReadonlyArray<keyof ServerToClientEvents> = [
	"dataLoaded",
	"walletChanged",
	"inventoryChanged",
	"questsChanged",
	"levelChanged",
	"phaseChanged",
	"roundEnded",
	"hit",
	"enemiesChanged",
	"effectsChanged",
	"notify",
	"rotationChanged",
];

export const INCOMING_FUNCTIONS: Validators<ClientToServerFunctions> = {
	purchase: args(t.string),
	sell: args(isSlotKey, t.integer),
	claimQuest: args(t.string),
	getLeaderboard: args(isLeaderboardStat),
	getRotation: args(),
};
