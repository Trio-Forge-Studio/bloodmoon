import React, { useState } from "@rbxts/react";
import { THEME } from "../theme";
import { Corner, Stroke } from "./corner";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

export interface ButtonProps {
	text: string;
	onClick: () => void;
	variant?: ButtonVariant;
	size?: UDim2;
	disabled?: boolean;
	order?: number;
	icon?: string;
}

const COLORS: { readonly [V in ButtonVariant]: Color3 } = {
	primary: THEME.accent,
	secondary: THEME.surfaceRaised,
	danger: THEME.danger,
	ghost: THEME.surface,
};

export function Button(props: ButtonProps) {
	const [hovered, setHovered] = useState(false);
	const variant = props.variant ?? "primary";
	const base = COLORS[variant];
	const color = props.disabled ? THEME.border : hovered ? base.Lerp(new Color3(1, 1, 1), 0.15) : base;
	return (
		<textbutton
			AutoButtonColor={false}
			BackgroundColor3={color}
			BackgroundTransparency={variant === "ghost" ? 1 : 0}
			FontFace={THEME.fontBold}
			Text={props.text}
			TextSize={THEME.textSize.body}
			TextColor3={variant === "primary" ? THEME.background : THEME.text}
			Size={props.size ?? UDim2.fromOffset(140, 40)}
			LayoutOrder={props.order}
			Active={!props.disabled}
			Event={{
				Activated: () => {
					if (!props.disabled) props.onClick();
				},
				MouseEnter: () => setHovered(true),
				MouseLeave: () => setHovered(false),
			}}
		>
			<Corner />
			{variant !== "ghost" && <Stroke transparency={0.5} />}
		</textbutton>
	);
}
