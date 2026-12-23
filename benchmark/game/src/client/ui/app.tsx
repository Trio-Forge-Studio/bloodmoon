import React from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { openScreen } from "../store/ui";
import { Hud } from "./screens/hud";
import { RoundBanner } from "./screens/round-banner";
import { ResultsScreen } from "./screens/results-screen";
import { InventoryScreen } from "./screens/inventory-screen";
import { ShopScreen } from "./screens/shop-screen";
import { QuestLog } from "./screens/quest-log";
import { SettingsScreen } from "./screens/settings-screen";
import { LeaderboardScreen } from "./screens/leaderboard-screen";
import { Notifications } from "./screens/notifications";
import { DamageNumbers } from "./screens/damage-numbers";
import { CodexScreen } from "./screens/codex-screen";

export function App() {
	const screen = useAtom(openScreen);
	const close = () => openScreen(undefined);
	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			<Hud />
			<RoundBanner />
			<DamageNumbers />
			<ResultsScreen />
			{screen === "inventory" && <InventoryScreen onClose={close} />}
			{screen === "shop" && <ShopScreen onClose={close} />}
			{screen === "quests" && <QuestLog onClose={close} />}
			{screen === "settings" && <SettingsScreen onClose={close} />}
			{screen === "leaderboard" && <LeaderboardScreen onClose={close} />}
			{screen === "codex" && <CodexScreen onClose={close} />}
			<Notifications />
		</frame>
	);
}
