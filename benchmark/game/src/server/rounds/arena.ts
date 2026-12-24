import { Lighting } from "@rbxts/services";
import { ArenaDefinition } from "../../shared/types/rounds";
import { ARENAS } from "../../shared/config/arenas";
import { Rng } from "../../shared/util/random";
import { WeightedTable } from "../../shared/util/weighted";
import { pointOnCircle } from "../enemies/targeting";

/** The places enemies may come from, as the spawn point components report them. */
export class SpawnPointSet {
	private readonly points = new Map<BasePart, number>();

	add(part: BasePart, weight = 1) {
		this.points.set(part, math.max(weight, 0.01));
	}

	remove(part: BasePart) {
		this.points.delete(part);
	}

	size() {
		return this.points.size();
	}

	/** A point to spawn at; a ring around the origin when the map has none. */
	pick(rng: Rng): Vector3 {
		const weighted = new WeightedTable<BasePart>();
		for (const [part, weight] of this.points) weighted.add(part, weight);
		const part = weighted.pick(rng);
		if (part) {
			const size = part.Size;
			const offset = new Vector3((rng.next() - 0.5) * size.X, size.Y / 2 + 3, (rng.next() - 0.5) * size.Z);
			return part.Position.add(offset);
		}
		return pointOnCircle(new Vector3(0, 3, 0), 60 + rng.next() * 20, rng.next() * math.pi * 2);
	}
}

export const spawnPoints = new SpawnPointSet();

/** The hardest arena that the median player is high enough for. */
export function chooseArena(levels: ReadonlyArray<number>): ArenaDefinition {
	const sorted = [...levels].sort((a, b) => a < b);
	const median = sorted.isEmpty() ? 1 : sorted[math.floor(sorted.size() / 2)];
	let best = ARENAS[0];
	for (const arena of ARENAS) {
		if (arena.minLevel <= median && arena.minLevel >= best.minLevel) best = arena;
	}
	return best;
}

export function applyLighting(arena: ArenaDefinition) {
	const { ambient, fogEnd } = arena.lighting;
	Lighting.Ambient = ambient;
	Lighting.OutdoorAmbient = ambient;
	Lighting.FogEnd = fogEnd;
	Lighting.FogColor = ambient.Lerp(new Color3(0, 0, 0), 0.4);
}
