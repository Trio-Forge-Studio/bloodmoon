import { atom, computed } from "@rbxts/charm";
import { Notification } from "../../shared/types/notifications";
import { ShopRotation } from "../../shared/types/shop";
import { QuestId, SlotKey } from "../../shared/types/ids";

export type ScreenName = "inventory" | "shop" | "quests" | "settings" | "leaderboard" | "codex";

export const openScreen = atom<ScreenName | undefined>(undefined);

export const notifications = atom<ReadonlyArray<Notification>>([]);

export const rotation = atom<ShopRotation | undefined>(undefined);

export const selectedSlot = atom<SlotKey | undefined>(undefined);

export const trackedQuest = atom<QuestId | undefined>(undefined);

export const hoveredItem = atom<{ readonly key: SlotKey; readonly position: Vector2 } | undefined>(undefined);

export const inputMode = atom<"keyboard" | "gamepad" | "touch">("keyboard");

export const isAnyScreenOpen = computed(() => openScreen() !== undefined);

export function toggleScreen(screen: ScreenName) {
	openScreen((current) => (current === screen ? undefined : screen));
}

let nextNotificationId = 1;

export function pushNotification(notification: Omit<Notification, "id">): number {
	const id = nextNotificationId++;
	notifications((list) => [...list, { ...notification, id }]);
	return id;
}

export function dismissNotification(id: number) {
	notifications((list) => list.filter((n) => n.id !== id));
}
