export enum Rarity { Common, Rare, Epic = 10 }
export interface ItemInfo { readonly id: string; amount: number; rarity: Rarity; tags?: ReadonlySet<string> }
export interface PlayerData { coins: number; items: ItemInfo[]; settings: { music: boolean; volume: number }; spawn?: Vector3 }
export type Listener<T extends unknown[]> = (...args: T) => void;
