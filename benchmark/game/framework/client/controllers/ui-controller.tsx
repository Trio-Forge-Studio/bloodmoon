import { Controller, OnStart } from "@flamework/core";
import { Players } from "@rbxts/services";
import React from "@rbxts/react";
import { createRoot, Root } from "@rbxts/react-roblox";
import { App } from "../ui/app";
import { InputController } from "./input-controller";
import { openScreen, toggleScreen } from "../store/ui";

/** Mounts the interface, and opens and closes its screens from the keyboard. */
@Controller()
export class UiController implements OnStart {
	private root?: Root;

	constructor(private readonly input: InputController) {}

	onStart() {
		const playerGui = Players.LocalPlayer.WaitForChild("PlayerGui") as PlayerGui;
		const gui = new Instance("ScreenGui");
		gui.Name = "Lanternfall";
		gui.ResetOnSpawn = false;
		gui.IgnoreGuiInset = true;
		gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling;
		gui.Parent = playerGui;

		this.root = createRoot(gui);
		this.root.render(<App />);

		this.input.onAction("toggleInventory", () => toggleScreen("inventory"));
		this.input.onAction("toggleShop", () => toggleScreen("shop"));
		this.input.onAction("toggleQuests", () => toggleScreen("quests"));
		this.input.onAction("toggleSettings", () => toggleScreen("settings"));
		this.input.onAction("toggleLeaderboard", () => toggleScreen("leaderboard"));
		this.input.onAction("toggleCodex", () => toggleScreen("codex"));
		this.input.onAction("closeScreen", () => openScreen(undefined));
	}

	unmount() {
		this.root?.unmount();
		this.root = undefined;
	}
}
