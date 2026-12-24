import { Players } from "@rbxts/services";
import { DamageInfo, DamageKind } from "../../shared/types/combat";
import { StatusEffectName } from "../../shared/types/abilities";
import { Cooldowns } from "../../shared/util/cooldown";

export interface HazardSettings {
	readonly damage: number;
	readonly kind: DamageKind;
	readonly interval: number;
	readonly effect?: StatusEffectName;
}

export type HazardHit = (player: Player, info: DamageInfo, effect: StatusEffectName | undefined) => void;

/** A part that hurts whoever touches it, at most once per `interval` each. */
export class HazardZone {
	private readonly cooldowns = new Cooldowns<Player>();
	private connection?: RBXScriptConnection;

	constructor(
		private readonly part: BasePart,
		private settings: HazardSettings,
		private readonly onHit: HazardHit,
	) {}

	start() {
		this.connection = this.part.Touched.Connect((hit) => {
			const player = Players.GetPlayerFromCharacter(hit.Parent);
			if (!player || !this.cooldowns.tryUse(player, this.settings.interval)) return;
			this.onHit(player, { amount: this.settings.damage, kind: this.settings.kind, critical: false }, this.settings.effect);
		});
	}

	configure(settings: Partial<HazardSettings>) {
		this.settings = { ...this.settings, ...settings };
	}

	destroy() {
		this.connection?.Disconnect();
		this.cooldowns.clear();
	}
}

const KINDS = new Set<string>(["physical", "fire", "frost", "poison", "true"]);

export function hazardKind(value: unknown): DamageKind {
	return typeIs(value, "string") && KINDS.has(value) ? (value as DamageKind) : "physical";
}
