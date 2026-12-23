// Identifiers are strings at run time. The brands keep one kind from going where another is
// wanted, so a quest id cannot be handed to the inventory by mistake.

export type ItemId = string & { readonly _itemId: never };
export type QuestId = string & { readonly _questId: never };
export type EnemyKindId = string & { readonly _enemyKindId: never };
export type AbilityId = string & { readonly _abilityId: never };
export type ArenaId = string & { readonly _arenaId: never };
export type OfferId = string & { readonly _offerId: never };
export type AchievementId = string & { readonly _achievementId: never };

/** One copy of an item in someone's inventory. Unique within that player's data. */
export type SlotKey = number & { readonly _slotKey: never };

export const itemId = (value: string) => value as ItemId;
export const questId = (value: string) => value as QuestId;
export const enemyKindId = (value: string) => value as EnemyKindId;
export const abilityId = (value: string) => value as AbilityId;
export const arenaId = (value: string) => value as ArenaId;
export const offerId = (value: string) => value as OfferId;
export const achievementId = (value: string) => value as AchievementId;
export const slotKey = (value: number) => value as SlotKey;
