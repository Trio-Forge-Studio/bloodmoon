import React, { useState } from "@rbxts/react";
import { getItem } from "../../../shared/config/items";
import { rarityStyle } from "../../../shared/config/rarity";
import { ItemStack } from "../../../shared/types/items";
import { THEME } from "../theme";
import { Corner, Stroke } from "./corner";
import { Text } from "./text";
import { ItemTooltip } from "./item-tooltip";

export interface ItemSlotProps {
	stack?: ItemStack;
	equipped?: boolean;
	selected?: boolean;
	order?: number;
	onClick?: (stack: ItemStack) => void;
	onRightClick?: (stack: ItemStack) => void;
}

/** One cell of the inventory grid: the item's icon, its rarity as a border, its amount. */
export function ItemSlot({ stack, equipped, selected, order, onClick, onRightClick }: ItemSlotProps) {
	const [hovered, setHovered] = useState(false);
	const definition = stack && getItem(stack.item);
	const border = definition ? rarityStyle(definition.rarity).color : THEME.border;
	return (
		<imagebutton
			AutoButtonColor={false}
			BackgroundColor3={selected ? THEME.surfaceRaised : THEME.surface}
			Image={definition?.icon ?? ""}
			ScaleType={Enum.ScaleType.Fit}
			LayoutOrder={order}
			Event={{
				Activated: () => stack && onClick?.(stack),
				MouseButton2Click: () => stack && onRightClick?.(stack),
				MouseEnter: () => setHovered(true),
				MouseLeave: () => setHovered(false),
			}}
		>
			<Corner />
			<Stroke color={border} thickness={selected || hovered ? 2 : 1} />
			{definition && definition.icon === "rbxassetid://0" && (
				<Text
					text={definition.name.sub(1, 2)}
					bold
					color={border}
					alignX={Enum.TextXAlignment.Center}
					anchor={new Vector2(0.5, 0.5)}
					position={UDim2.fromScale(0.5, 0.5)}
				/>
			)}
			{stack && stack.amount > 1 && (
				<Text text={`x${stack.amount}`} size="small" bold anchor={new Vector2(1, 1)} position={new UDim2(1, -4, 1, -2)} />
			)}
			{equipped && <Text text="E" size="small" bold color={THEME.accent} position={UDim2.fromOffset(4, 2)} />}
			{hovered && definition && <ItemTooltip definition={definition} stack={stack} position={new UDim2(1, 8, 0, 0)} />}
		</imagebutton>
	);
}
