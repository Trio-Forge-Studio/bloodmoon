import React from "@rbxts/react";
import { StatusEffectInfo } from "../../../shared/types/abilities";
import { STATUS_EFFECTS } from "../../../shared/config/status-effects";
import { THEME } from "../theme";
import { Corner } from "./corner";

export interface StatusIconsProps {
	effects: ReadonlyArray<StatusEffectInfo>;
	order?: number;
}

/** A square per status effect: its colour, its initial, its stacks, and a bar for the time left. */
export function StatusIcons({ effects, order }: StatusIconsProps) {
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 34)} LayoutOrder={order}>
			<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 4)} SortOrder={Enum.SortOrder.LayoutOrder} />
			{effects.map((effect, index) => {
				const config = STATUS_EFFECTS[effect.name];
				return (
					<frame key={effect.name} BackgroundColor3={config.color} Size={UDim2.fromOffset(30, 30)} LayoutOrder={index}>
						<Corner radius={new UDim(0, 6)} />
						<textlabel
							BackgroundTransparency={1}
							Size={UDim2.fromScale(1, 1)}
							FontFace={THEME.fontBold}
							Text={config.displayName.sub(1, 1)}
							TextColor3={THEME.background}
							TextSize={THEME.textSize.body}
						/>
						{effect.stacks > 1 && (
							<textlabel
								BackgroundTransparency={1}
								AnchorPoint={new Vector2(1, 1)}
								Position={UDim2.fromScale(1, 1)}
								Size={UDim2.fromOffset(14, 12)}
								FontFace={THEME.fontBold}
								Text={tostring(effect.stacks)}
								TextColor3={THEME.text}
								TextStrokeTransparency={0.3}
								TextSize={THEME.textSize.small - 2}
							/>
						)}
						<frame
							BackgroundColor3={THEME.background}
							BackgroundTransparency={0.3}
							BorderSizePixel={0}
							AnchorPoint={new Vector2(0, 1)}
							Position={UDim2.fromScale(0, 1)}
							Size={new UDim2(math.clamp(effect.duration / config.duration, 0, 1), 0, 0, 3)}
						/>
					</frame>
				);
			})}
		</frame>
	);
}
