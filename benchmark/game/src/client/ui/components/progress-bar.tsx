import React, { useEffect, useMemo } from "@rbxts/react";
import { createSpring } from "@rbxts/ripple";
import { useBinding } from "@rbxts/react";
import { THEME } from "../theme";
import { Corner } from "./corner";
import { Text } from "./text";

export interface ProgressBarProps {
	value: number;
	max: number;
	color?: Color3;
	label?: string;
	size?: UDim2;
	order?: number;
}

export function ProgressBar(props: ProgressBarProps) {
	const fraction = props.max <= 0 ? 0 : math.clamp(props.value / props.max, 0, 1);
	const [fill, setFill] = useBinding(fraction);
	const spring = useMemo(() => createSpring(fraction, { tension: 180, friction: 24 }), []);

	useEffect(() => {
		const stop = spring.onChange((value) => setFill(value));
		spring.setGoal(fraction);
		spring.start();
		return () => {
			stop();
			spring.destroy();
		};
	}, []);

	useEffect(() => {
		spring.setGoal(fraction);
	}, [fraction]);

	return (
		<frame BackgroundColor3={THEME.background} Size={props.size ?? new UDim2(1, 0, 0, 18)} LayoutOrder={props.order}>
			<Corner />
			<frame BackgroundColor3={props.color ?? THEME.accent} Size={fill.map((f) => UDim2.fromScale(f, 1))}>
				<Corner />
			</frame>
			{props.label !== undefined && (
				<Text
					text={props.label}
					size="small"
					bold
					alignX={Enum.TextXAlignment.Center}
					anchor={new Vector2(0.5, 0.5)}
					position={UDim2.fromScale(0.5, 0.5)}
				/>
			)}
		</frame>
	);
}
