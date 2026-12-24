import { Rarity, RarityStyle } from "../types/rarity";

export const RARITIES: ReadonlyMap<Rarity, RarityStyle> = new Map([
	[Rarity.Common, { name: "common", label: "Common", color: Color3.fromRGB(200, 200, 200), weight: 60, sellMultiplier: 1 }],
	[Rarity.Uncommon, { name: "uncommon", label: "Uncommon", color: Color3.fromRGB(90, 200, 110), weight: 25, sellMultiplier: 1.5 }],
	[Rarity.Rare, { name: "rare", label: "Rare", color: Color3.fromRGB(80, 140, 255), weight: 10, sellMultiplier: 2.5 }],
	[Rarity.Epic, { name: "epic", label: "Epic", color: Color3.fromRGB(170, 90, 240), weight: 4, sellMultiplier: 5 }],
	[Rarity.Legendary, { name: "legendary", label: "Legendary", color: Color3.fromRGB(255, 170, 40), weight: 1, sellMultiplier: 12 }],
]);

export function rarityStyle(rarity: Rarity): RarityStyle {
	const style = RARITIES.get(rarity);
	if (style === undefined) error(`No style for rarity ${rarity}`);
	return style;
}
