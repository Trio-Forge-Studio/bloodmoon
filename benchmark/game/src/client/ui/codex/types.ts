import React from "@rbxts/react";

export interface CodexPage {
	readonly id: string;
	readonly title: string;
	readonly category: "bestiary" | "armory" | "regions" | "events";
	readonly order: number;
	readonly render: () => React.Element;
}
