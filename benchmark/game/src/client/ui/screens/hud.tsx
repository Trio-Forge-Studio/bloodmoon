import React from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { levelProgress, wallet } from "../../store/data";
import { myEffects, phase } from "../../store/round";
import { describePhase } from "../../../shared/domain/rounds/round-machine";
import { abbreviate } from "../../../shared/util/format";
import { THEME } from "../theme";
import { Corner, Padding } from "../components/corner";
import { HealthDisplay } from "../components/health-display";
import { ProgressBar } from "../components/progress-bar";
import { StatusIcons } from "../components/status-icons";
import { Text } from "../components/text";

function Currency(props: { amount: number; color: Color3; label: string; order: number }) {
	return (
		<frame BackgroundColor3={THEME.surface} BackgroundTransparency={0.2} Size={UDim2.fromOffset(120, 32)} LayoutOrder={props.order}>
			<Corner />
			<Padding x={10} y={4} />
			<Text text={`${props.label} ${abbreviate(props.amount)}`} color={props.color} bold />
		</frame>
	);
}

/** Health, experience and effects at the bottom left; money at the top right; the round at the top. */
export function Hud() {
	const level = useAtom(levelProgress);
	const money = useAtom(wallet);
	const effects = useAtom(myEffects);
	const current = useAtom(phase);
	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			<frame
				BackgroundTransparency={1}
				AnchorPoint={new Vector2(0, 1)}
				Position={new UDim2(0, 16, 1, -16)}
				Size={UDim2.fromOffset(280, 100)}
			>
				<uilistlayout Padding={new UDim(0, 6)} SortOrder={Enum.SortOrder.LayoutOrder} VerticalAlignment={Enum.VerticalAlignment.Bottom} />
				<StatusIcons effects={effects} order={0} />
				<HealthDisplay order={1} />
				<ProgressBar
					value={level.experience}
					max={level.needed}
					color={THEME.accent}
					label={`Level ${level.level}`}
					size={new UDim2(1, 0, 0, 14)}
					order={2}
				/>
			</frame>
			<frame BackgroundTransparency={1} AnchorPoint={new Vector2(1, 0)} Position={new UDim2(1, -16, 0, 16)} Size={UDim2.fromOffset(250, 32)}>
				<uilistlayout
					FillDirection={Enum.FillDirection.Horizontal}
					HorizontalAlignment={Enum.HorizontalAlignment.Right}
					Padding={new UDim(0, 8)}
					SortOrder={Enum.SortOrder.LayoutOrder}
				/>
				<Currency amount={money.coins} color={THEME.coins} label="Coins" order={0} />
				<Currency amount={money.gems} color={THEME.gems} label="Gems" order={1} />
			</frame>
			<Text
				text={describePhase(current)}
				size="title"
				bold
				alignX={Enum.TextXAlignment.Center}
				anchor={new Vector2(0.5, 0)}
				position={new UDim2(0.5, 0, 0, 16)}
			/>
		</frame>
	);
}
