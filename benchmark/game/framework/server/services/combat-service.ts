import { OnStart, OnTick, Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import Signal from "@rbxts/goodsignal";
import { Events } from "../network";
import { DataService } from "./data-service";
import { InventoryService } from "./inventory-service";
import { ProgressionService } from "./progression-service";
import { EnemyService } from "./enemy-service";
import { getEnemy } from "../../shared/config/enemies";
import { DASH } from "../../shared/config/abilities";
import { AbilityId, EnemyKindId } from "../../shared/types/ids";
import { AttackRequest, DamageInfo, HitReport } from "../../shared/types/combat";
import { StatusEffectName } from "../../shared/types/abilities";
import { ConsumableEffect, WeaponDefinition } from "../../shared/types/items";
import { EffectContainer } from "../../shared/domain/combat/effect-container";
import { abilityOf } from "../../shared/domain/combat/ability";
import { kindOfTags, rollOutgoing } from "../../shared/domain/combat/damage";
import { targetsInReach } from "../../shared/domain/combat/hit-check";
import { Cooldowns } from "../../shared/util/cooldown";
import { Rng } from "../../shared/util/random";
import { createIncomingPipeline, createOutgoingPipeline } from "../combat/damage-pipeline";
import { HitValidator } from "../combat/hit-validator";
import { KillTracker } from "../combat/kill-tracker";

/** What a player hits with when nothing is equipped. */
const FISTS: Pick<WeaponDefinition, "damage" | "cooldown" | "range" | "weaponClass" | "tags"> = {
	damage: 5,
	cooldown: 0.45,
	range: 5,
	weaponClass: "blade",
	tags: [],
};

/** How many enemies one swing reaches, by weapon class. */
const CLEAVE: { readonly [C in WeaponDefinition["weaponClass"]]: number } = { blade: 2, hammer: 3, bow: 1, staff: 1 };

const SELF_EFFECTS = new Set<StatusEffectName>(["shielded", "hasted"]);
const SPAWN_PROTECTION = 3;

interface Combatant {
	health: number;
	maxHealth: number;
	dead: boolean;
	protectedUntil: number;
	readonly effects: EffectContainer;
	sentVersion: number;
}

/** Player health, attacks and abilities, and what each kill is worth. */
@Service()
export class CombatService implements OnStart, OnTick {
	readonly enemyKilled = new Signal<(player: Player, kind: EnemyKindId) => void>();
	readonly damageDealt = new Signal<(player: Player, amount: number) => void>();

	private readonly combatants = new Map<Player, Combatant>();
	private readonly validator = new HitValidator();
	private readonly kills = new KillTracker();
	private readonly abilityCooldowns = new Cooldowns<string>();
	private readonly rng = new Rng(os.time());
	private readonly incoming = createIncomingPipeline((player) => (this.combatants.get(player)?.protectedUntil ?? 0) > os.clock());
	private readonly outgoing = createOutgoingPipeline();

	constructor(
		private readonly data: DataService,
		private readonly inventory: InventoryService,
		private readonly progression: ProgressionService,
		private readonly enemies: EnemyService,
	) {}

	onStart() {
		for (const player of Players.GetPlayers()) this.track(player);
		Players.PlayerAdded.Connect((player) => this.track(player));
		Players.PlayerRemoving.Connect((player) => {
			this.combatants.delete(player);
			this.validator.forget(player);
			this.kills.forgetPlayer(player);
		});

		Events.attack.connect((player, request) => this.handleAttack(player, request));
		Events.useAbility.connect((player, ability, target) => this.handleAbility(player, ability, target));

		this.enemies.died.Connect((id, kind, killer) => this.onEnemyDied(id, kind, killer));
		this.enemies.attacked.Connect((player, info) => this.damagePlayer(player, info));
		this.inventory.consumed.Connect((player, effect) => this.onConsumed(player, effect));
	}

	onTick(dt: number) {
		for (const [player, combatant] of this.combatants) {
			combatant.effects.update(dt);
			const version = combatant.effects.currentVersion();
			if (version !== combatant.sentVersion) {
				combatant.sentVersion = version;
				Events.effectsChanged.broadcast(player.UserId, combatant.effects.snapshot());
			}
		}
	}

	damagePlayer(player: Player, info: DamageInfo) {
		const combatant = this.combatants.get(player);
		if (!combatant || combatant.dead) return;
		const result = this.incoming.run({
			player,
			info,
			amount: info.amount,
			defense: this.inventory.statsOf(player).defense,
			effects: combatant.effects,
		});
		if (!result) return;
		combatant.health = math.max(0, combatant.health - result.amount);
		const killed = combatant.health <= 0;
		this.syncHumanoid(player, combatant);
		this.report(player, {
			target: { type: "player", userId: player.UserId },
			damage: result.amount,
			critical: info.critical,
			position: this.rootOf(player)?.Position ?? Vector3.zero,
			killed,
		});
		if (killed) this.die(player, combatant);
	}

	healPlayer(player: Player, amount: number) {
		const combatant = this.combatants.get(player);
		if (!combatant || combatant.dead) return;
		combatant.health = math.min(combatant.maxHealth, combatant.health + amount);
		this.syncHumanoid(player, combatant);
	}

	applyEffect(player: Player, name: StatusEffectName) {
		return this.combatants.get(player)?.effects.apply(name, player.UserId) ?? false;
	}

	healthOf(player: Player): LuaTuple<[health: number, maxHealth: number]> {
		const combatant = this.combatants.get(player);
		return $tuple(combatant?.health ?? 0, combatant?.maxHealth ?? 0);
	}

	private track(player: Player) {
		const reset = (character: Model) => {
			const maxHealth = this.inventory.statsOf(player).maxHealth;
			const existing = this.combatants.get(player);
			existing?.effects.clear();
			const combatant: Combatant = existing ?? {
				health: maxHealth,
				maxHealth,
				dead: false,
				protectedUntil: 0,
				effects: new EffectContainer({ takeDamage: (info) => this.damagePlayer(player, info) }),
				sentVersion: -1,
			};
			combatant.health = maxHealth;
			combatant.maxHealth = maxHealth;
			combatant.dead = false;
			combatant.protectedUntil = os.clock() + SPAWN_PROTECTION;
			this.combatants.set(player, combatant);
			const humanoid = character.FindFirstChildOfClass("Humanoid") ?? (character.WaitForChild("Humanoid", 5) as Humanoid | undefined);
			if (humanoid) {
				humanoid.MaxHealth = maxHealth;
				humanoid.Health = maxHealth;
			}
		};
		if (player.Character) task.spawn(reset, player.Character);
		player.CharacterAdded.Connect(reset);
	}

	private handleAttack(player: Player, request: AttackRequest) {
		const combatant = this.combatants.get(player);
		const root = this.rootOf(player);
		if (!combatant || combatant.dead || !root || combatant.effects.preventsActions()) return;
		const weapon = this.inventory.weaponOf(player) ?? FISTS;
		const checked = this.validator.validate(player, request, weapon, root.Position);
		if (!checked.ok) return;
		const stats = this.inventory.statsOf(player);
		const kind = kindOfTags(weapon.tags);
		const reached = targetsInReach(root.Position, checked.value, weapon.range, this.enemies.candidates());
		for (let i = 0; i < math.min(CLEAVE[weapon.weaponClass], reached.size()); i++) {
			const { id, position } = reached[i];
			const rolled = rollOutgoing(this.rng, { base: weapon.damage, kind, source: player.UserId }, stats);
			const shaped = this.outgoing.run({
				attacker: player,
				target: id,
				info: rolled,
				distance: position.sub(root.Position).Magnitude,
				range: weapon.range,
			});
			if (shaped) this.hitEnemy(player, id, shaped.info);
		}
	}

	private handleAbility(player: Player, id: AbilityId, aim: Vector3) {
		const combatant = this.combatants.get(player);
		const root = this.rootOf(player);
		if (!combatant || combatant.dead || !root || combatant.effects.preventsActions()) return;
		const weapon = this.inventory.weaponOf(player);
		if (id !== DASH && weapon?.ability !== id) return;
		const ability = abilityOf(id);
		if (!ability) return;
		const definition = ability.definition;
		if (!this.abilityCooldowns.tryUse(`${player.UserId}:${id}`, definition.cooldown / 1.1)) return;

		const outcome = ability.cast({ origin: root.Position, aim, candidates: this.enemies.candidates() });
		if (outcome.movement && player.Character) {
			player.Character.PivotTo(player.Character.GetPivot().add(outcome.movement));
		}
		const effect = definition.appliesEffect;
		if (effect !== undefined && SELF_EFFECTS.has(effect)) combatant.effects.apply(effect, player.UserId);
		if (definition.power <= 0) return;
		const stats = this.inventory.statsOf(player);
		const base = weapon?.damage ?? FISTS.damage;
		for (const hit of outcome.hits) {
			const info = rollOutgoing(this.rng, { base, kind: kindOfTags(weapon?.tags), power: definition.power * hit.scale, source: player.UserId, ability: id }, stats);
			this.hitEnemy(player, hit.id, info, effect !== undefined && !SELF_EFFECTS.has(effect) ? effect : undefined);
		}
	}

	private hitEnemy(player: Player, id: number, info: DamageInfo, effect?: StatusEffectName) {
		const position = this.enemies.positionOf(id);
		if (!position) return;
		this.kills.record(id, player, info.amount);
		if (effect !== undefined) this.enemies.applyEffect(id, effect, player.UserId);
		const killed = this.enemies.damage(id, info, player);
		this.damageDealt.Fire(player, info.amount);
		this.report(undefined, { target: { type: "enemy", id }, damage: info.amount, critical: info.critical, position, killed, effect });
	}

	private onEnemyDied(id: number, kind: EnemyKindId, killer: Player | undefined) {
		const definition = getEnemy(kind);
		const shares = this.kills.settle(id, killer);
		if (!definition) return;
		const [minCoins, maxCoins] = definition.coins;
		for (const { player, share, killer: isKiller } of shares) {
			const portion = isKiller ? 1 : math.max(0.25, share);
			const coins = math.floor(this.rng.integer(minCoins, maxCoins) * portion);
			if (coins > 0) this.progression.addCoins(player, coins, "kill");
			this.progression.addExperience(player, math.max(1, math.floor(definition.experience * portion)), "kill");
		}
		if (!killer) return;
		const luck = this.inventory.statsOf(killer).luck;
		for (const entry of definition.loot) {
			if (this.rng.chance(math.min(1, entry.chance * (1 + luck * 0.01)))) {
				this.inventory.give(killer, entry.item, this.rng.integer(entry.min, entry.max));
			}
		}
		this.data.update(killer, (data) => ({ ...data, lifetime: { ...data.lifetime, kills: data.lifetime.kills + 1 } }));
		this.enemyKilled.Fire(killer, kind);
	}

	private onConsumed(player: Player, effect: ConsumableEffect) {
		const combatant = this.combatants.get(player);
		if (!combatant) return;
		switch (effect.type) {
			case "heal":
				this.healPlayer(player, effect.amount);
				break;
			case "cleanse":
				combatant.effects.cleanse();
				break;
			case "revive":
				if (combatant.dead) {
					combatant.dead = false;
					combatant.health = math.floor(combatant.maxHealth * effect.healthFraction);
					combatant.protectedUntil = os.clock() + SPAWN_PROTECTION;
					this.syncHumanoid(player, combatant);
				}
				break;
			case "buff":
				// The inventory keeps buffs: they show in statsOf.
				break;
		}
	}

	private die(player: Player, combatant: Combatant) {
		combatant.dead = true;
		combatant.effects.clear();
		this.data.update(player, (data) => ({ ...data, lifetime: { ...data.lifetime, deaths: data.lifetime.deaths + 1 } }));
	}

	private syncHumanoid(player: Player, combatant: Combatant) {
		const humanoid = player.Character?.FindFirstChildOfClass("Humanoid");
		if (!humanoid) return;
		humanoid.MaxHealth = combatant.maxHealth;
		humanoid.Health = combatant.health;
	}

	private report(onlyTo: Player | undefined, report: HitReport) {
		if (onlyTo) Events.hit.fire(onlyTo, report);
		else Events.hit.broadcast(report);
	}

	private rootOf(player: Player): BasePart | undefined {
		const root = player.Character?.FindFirstChild("HumanoidRootPart");
		return root?.IsA("BasePart") ? root : undefined;
	}
}
