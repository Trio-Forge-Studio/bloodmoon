import { Players } from "@rbxts/services";

export interface TargetInfo {
	readonly player: Player;
	readonly position: Vector3;
	readonly health: number;
}

/** Every player with a living character, and where they stand. */
export function collectTargets(): TargetInfo[] {
	const targets = new Array<TargetInfo>();
	for (const player of Players.GetPlayers()) {
		const character = player.Character;
		const root = character?.FindFirstChild("HumanoidRootPart");
		const humanoid = character?.FindFirstChildOfClass("Humanoid");
		if (!root?.IsA("BasePart") || !humanoid || humanoid.Health <= 0) continue;
		targets.push({ player, position: root.Position, health: humanoid.Health });
	}
	return targets;
}

export function nearestTarget(position: Vector3, targets: ReadonlyArray<TargetInfo>, maxRange = math.huge) {
	let best: TargetInfo | undefined;
	let bestDistance = maxRange;
	for (const target of targets) {
		const distance = target.position.sub(position).Magnitude;
		if (distance < bestDistance) {
			best = target;
			bestDistance = distance;
		}
	}
	return best;
}

export function targetsNear(center: Vector3, radius: number, targets: ReadonlyArray<TargetInfo>) {
	return targets.filter((target) => target.position.sub(center).Magnitude <= radius);
}

/** `distance` along the ground from `from` toward `to`, without overshooting. */
export function stepToward(from: Vector3, to: Vector3, distance: number): Vector3 {
	const flat = new Vector3(to.X - from.X, 0, to.Z - from.Z);
	if (flat.Magnitude <= distance) return new Vector3(to.X, from.Y, to.Z);
	return from.add(flat.Unit.mul(distance));
}

export function stepAway(from: Vector3, threat: Vector3, distance: number): Vector3 {
	const flat = new Vector3(from.X - threat.X, 0, from.Z - threat.Z);
	if (flat.Magnitude < 1e-3) return from.add(new Vector3(distance, 0, 0));
	return from.add(flat.Unit.mul(distance));
}

export function pointOnCircle(center: Vector3, radius: number, angle: number): Vector3 {
	return center.add(new Vector3(math.cos(angle) * radius, 0, math.sin(angle) * radius));
}
