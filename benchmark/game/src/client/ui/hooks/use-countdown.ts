import { useEffect, useState } from "@rbxts/react";

/** Seconds left until `deadline` (a `workspace:GetServerTimeNow()` time), updated every frame. */
export function useCountdown(deadline: number | undefined): number {
	const [left, setLeft] = useState(0);
	useEffect(() => {
		if (deadline === undefined) {
			setLeft(0);
			return;
		}
		let alive = true;
		task.spawn(() => {
			while (alive) {
				setLeft(math.max(0, math.ceil(deadline - Workspace.GetServerTimeNow())));
				task.wait(0.25);
			}
		});
		return () => {
			alive = false;
		};
	}, [deadline]);
	return left;
}

const Workspace = game.GetService("Workspace");
