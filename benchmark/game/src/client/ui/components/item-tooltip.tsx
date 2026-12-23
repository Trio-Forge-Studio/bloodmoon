import React from "@rbxts/react";
import { rarityStyle } from "../../../shared/config/rarity";
import { ItemDefinition, ItemStack } from "../../../shared/types/items";
import { StatName } from "../../../shared/types/stats";
import { unitSellPrice } from "../../../shared/domain/economy/pricing";
import { requiredLevel } from "../../../shared/domain/inventory/equipment";
import { percentText } from "../../../shared/util/format";
import { THEME } from "../theme";
import { Corner, Padding, Stroke } from "./corner";
import { Text } from "./text";

const STAT_LABELS: { readonly [S in StatName]: string } = {
	maxHealth: "Health",
	attack: "Attack",
	defense: "Defense",
	speed: "Speed",
	critChance: "Crit chance",
	critDamage: "Crit damage",
	luck: "Luck",
};

const PERCENT_STATS = new Set<StatName>(["critChance", "critDamage"]);

function statLine(stat: StatName, amount: number) {
	const value = PERCENT_STATS.has(stat) ? percentText(amount) : tostring(amount);
	return `${amount >= 0 ? "+" : ""}${value} ${STAT_LABELS[stat]}`;
}

/** The lines below the name: what the item does, by kind. */
function detailLines(definition: ItemDefinition): string[] {
	switch (definition.kind) {
		case "weapon": {
			const lines = [`${definition.damage} damage, ${string.format("%.2f", definition.cooldown)}s`, `Range ${definition.range}`];
			for (const [stat, amount] of pairs(definition.stats)) lines.push(statLine(stat, amount));
			lines.push(`Requires level ${requiredLevel(definition)}`);
			return lines;
		}
		case "armor": {
			const lines = new Array<string>();
			for (const [stat, amount] of pairs(definition.stats)) lines.push(statLine(stat, amount));
			if (definition.setName !== undefined) lines.push(`${definition.setName} set`);
			return lines;
		}
		case "consumable": {
			const effect = definition.effect;
			const what =
				effect.type === "heal"
					? `Restores ${effect.amount} health`
					: effect.type === "buff"
						? `Boosts stats for ${effect.duration}s`
						: effect.type === "cleanse"
							? "Removes harmful effects"
							: `Revives with ${percentText(effect.healthFraction)} health`;
			return [what, `Cooldown ${definition.cooldown}s`];
		}
		case "material":
			return ["Crafting material"];
	}
}

export interface ItemTooltipProps {
	definition: ItemDefinition;
	stack?: ItemStack;
	position: UDim2;
}

export function ItemTooltip({ definition, stack, position }: ItemTooltipProps) {
	const style = rarityStyle(definition.rarity);
	const lines = detailLines(definition);
	const price = unitSellPrice(definition, stack?.quality);
	return (
		<frame
			BackgroundColor3={THEME.background}
			AutomaticSize={Enum.AutomaticSize.XY}
			Size={UDim2.fromOffset(220, 0)}
			Position={position}
			ZIndex={50}
		>
			<Corner />
			<Stroke color={style.color} thickness={2} />
			<Padding all={10} />
			<uilistlayout Padding={new UDim(0, 4)} SortOrder={Enum.SortOrder.LayoutOrder} />
			<Text text={definition.name} bold color={style.color} order={0} />
			<Text text={style.label} size="small" color={THEME.textMuted} order={1} />
			{lines.map((line, index) => (
				<Text key={`line${index}`} text={line} size="small" order={2 + index} />
			))}
			<Text text={definition.description} size="small" color={THEME.textMuted} wrap width={new UDim(0, 200)} order={100} />
			{stack?.quality !== undefined && <Text text={`Quality ${percentText(stack.quality)}`} size="small" order={101} />}
			{price > 0 && <Text text={`Sells for ${price}`} size="small" color={THEME.coins} order={102} />}
		</frame>
	);
}
