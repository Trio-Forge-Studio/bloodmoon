import React, { useEffect, useState } from "@rbxts/react";
import { Players } from "@rbxts/services";
import { THEME } from "../theme";
import { ProgressBar } from "./progress-bar";

/** The local character's health, followed through respawns. */
export function useHumanoidHealth(): LuaTuple<[health: number, maxHealth: number]> {
	const [state, setState] = useState({ health: 0, max: 100 });
	useEffect(() => {
		const connections = new Array<RBXScriptConnection>();
		const follow = (character: Model) => {
			const humanoid = character.WaitForChild("Humanoid", 10);
			if (!humanoid?.IsA("Humanoid")) return;
			const read = () => setState({ health: humanoid.Health, max: humanoid.MaxHealth });
			read();
			connections.push(humanoid.HealthChanged.Connect(read));
			connections.push(humanoid.GetPropertyChangedSignal("MaxHealth").Connect(read));
		};
		const player = Players.LocalPlayer;
		if (player.Character) task.spawn(follow, player.Character);
		connections.push(player.CharacterAdded.Connect(follow));
		return () => connections.forEach((connection) => connection.Disconnect());
	}, []);
	return $tuple(state.health, state.max);
}

export function HealthDisplay(props: { order?: number }) {
	const [health, max] = useHumanoidHealth();
	const low = max > 0 && health / max < 0.25;
	return (
		<ProgressBar
			value={health}
			max={max}
			color={low ? THEME.danger : THEME.success}
			label={`${math.ceil(health)} / ${math.ceil(max)}`}
			size={new UDim2(1, 0, 0, 22)}
			order={props.order}
		/>
	);
}
