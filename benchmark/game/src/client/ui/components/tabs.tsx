import React from "@rbxts/react";
import { Button } from "./button";

export interface TabsProps<T extends string> {
	tabs: ReadonlyArray<{ readonly id: T; readonly label: string }>;
	selected: T;
	onSelect: (id: T) => void;
	order?: number;
}

export function Tabs<T extends string>(props: TabsProps<T>) {
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 36)} LayoutOrder={props.order}>
			<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 6)} SortOrder={Enum.SortOrder.LayoutOrder} />
			{props.tabs.map((tab, index) => (
				<Button
					key={tab.id}
					text={tab.label}
					order={index}
					size={UDim2.fromOffset(110, 34)}
					variant={tab.id === props.selected ? "primary" : "secondary"}
					onClick={() => props.onSelect(tab.id)}
				/>
			))}
		</frame>
	);
}
