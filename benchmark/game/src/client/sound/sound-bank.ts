import { SoundService } from "@rbxts/services";

export type SoundGroupName = "Music" | "Effects" | "Interface";

/** The SoundGroup of `name` in SoundService, made the first time it is asked for. */
export function soundGroup(name: SoundGroupName): SoundGroup {
	const found = SoundService.FindFirstChild(name);
	if (found?.IsA("SoundGroup")) return found;
	const group = new Instance("SoundGroup");
	group.Name = name;
	group.Parent = SoundService;
	return group;
}

export interface SoundSpec {
	readonly id: string;
	readonly group: SoundGroupName;
	readonly volume?: number;
	readonly pitchVariance?: number;
	readonly looped?: boolean;
	/** How many may play at once; a new one past that stops the oldest. */
	readonly voices?: number;
}

/** Sounds by name, each with a few pooled Sound instances so that rapid hits overlap. */
export class SoundBank<N extends string> {
	private readonly pools = new Map<N, { sounds: Sound[]; turn: number; spec: SoundSpec }>();

	constructor(specs: { readonly [K in N]: SoundSpec }, parent: Instance = SoundService) {
		for (const [key, spec] of pairs(specs as unknown as { [name: string]: SoundSpec })) {
			const name = key as N;
			const sounds = new Array<Sound>();
			for (let i = 0; i < (spec.voices ?? 1); i++) {
				const sound = new Instance("Sound");
				sound.Name = `${name}_${i}`;
				sound.SoundId = spec.id;
				sound.Volume = spec.volume ?? 0.5;
				sound.Looped = spec.looped ?? false;
				sound.SoundGroup = soundGroup(spec.group);
				sound.Parent = parent;
				sounds.push(sound);
			}
			this.pools.set(name, { sounds, turn: 0, spec });
		}
	}

	play(name: N, pitch = 1) {
		const pool = this.pools.get(name);
		if (!pool) return;
		const sound = pool.sounds[pool.turn % pool.sounds.size()];
		pool.turn++;
		const variance = pool.spec.pitchVariance ?? 0;
		sound.PlaybackSpeed = pitch * (1 + (math.random() * 2 - 1) * variance);
		sound.TimePosition = 0;
		sound.Play();
	}

	stop(name: N) {
		this.pools.get(name)?.sounds.forEach((sound) => sound.Stop());
	}

	isPlaying(name: N) {
		return this.pools.get(name)?.sounds.some((sound) => sound.IsPlaying) ?? false;
	}

	destroy() {
		for (const [, pool] of this.pools) for (const sound of pool.sounds) sound.Destroy();
		this.pools.clear();
	}
}
