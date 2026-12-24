import React from "@rbxts/react";
import { Currency } from "../../../shared/types/shop";
import { abbreviate, withCommas } from "../../../shared/util/format";
import { THEME } from "../theme";
import { Text } from "./text";

const ICONS: { readonly [C in Currency]: { readonly glyph: string; readonly color: Color3 } } = {
	coins: { glyph: "◎", color: THEME.coins },
	gems: { glyph: "◆", color: THEME.gems },
};

export interface CurrencyLabelProps {
	currency: Currency;
	amount: number;
	/** Shows 12.3K rather than 12,345. */
	short?: boolean;
	/** Drawn in the danger color, as for a price the player cannot pay. */
	unaffordable?: boolean;
	order?: number;
}

export function CurrencyLabel({ currency, amount, short, unaffordable, order }: CurrencyLabelProps) {
	const icon = ICONS[currency];
	return (
		<frame BackgroundTransparency={1} AutomaticSize={Enum.AutomaticSize.XY} Size={UDim2.fromOffset(0, 20)} LayoutOrder={order}>
			<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 4)} VerticalAlignment={Enum.VerticalAlignment.Center} />
			<Text text={icon.glyph} color={icon.color} bold order={0} />
			<Text text={short ? abbreviate(amount) : withCommas(amount)} color={unaffordable ? THEME.danger : THEME.text} bold order={1} />
		</frame>
	);
}
