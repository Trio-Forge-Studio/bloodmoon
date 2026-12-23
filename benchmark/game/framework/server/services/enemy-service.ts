import { OnStart, OnTick, Service } from "@flamework/core";
import { Players, ServerStorage, Workspace } from "@rbxts/services";
import Signal from "@rbxts/goodsignal";
import { Events } from "../network";
import { GAME } from "../../shared/config/game";
import { getEnemy } from "../../shared/config/enemies";
import { EnemyKindId } from "../../shared/types/ids";
import { EnemySnapshot } from "../../shared/types/enemies";
import { DamageInfo } from "../../shared/types/combat";
import { StatusEffectName } from "../../shared/types/abilities";
import { AbilityCandidate } from "../../shared/domain/combat/ability";
import { ENEMY_ID_ATTRIBUTE, Tags } from "../../shared/tags";
import { Logger } from "../../shared/util/logger";
import { EnemyRecord } from "../enemies/enemy-record";
import { EnemyBrain } from "../enemies/brain";
import { createBrain } from "../enemies/registry";
import { collectTargets, pointOnCircle, targetsNear } from "../enemies/targeting";

const log = new Logger("enemies");

/** How often clients hear where the enemies are, at most. */
const BROADCAST_INTERVAL = 0.2;

/** Simulates every enemy as data, moves their models when they have one, and reports what they do. */
@Service()
export class EnemyService implements OnStart, OnTick {
	readonly died = new Signal<(id: number, kind: EnemyKindId, killer: Player | undefined) => void>();
	readonly damaged = new Signal<(id: number, amount: number, attacker: Player | undefined) => void>();
	readonly attacked = new Signal<(player: Player, info: DamageInfo, enemy: number) => void>();

	private readonly records = new Map<number, EnemyRecord>();
	private readonly brains = new Map<number, EnemyBrain>();
	private nextId = 1;
	private sinceThink = 0;
	private sinceBroadcast = 0;
	private dirty = false;
	private folder?: Folder;

	onStart() {
		const folder = new Instance("Folder");
		folder.Name = "Enemies";
		folder.Parent = Workspace;
		this.folder = folder;
	}

	onTick(dt: number) {
		this.sinceThink += dt;
		if (this.sinceThink >= GAME.enemyUpdateRate) {
			const step = this.sinceThink;
			this.sinceThink = 0;
			this.think(step);
		}
		this.sinceBroadcast += dt;
		if (this.dirty && this.sinceBroadcast >= BROADCAST_INTERVAL) {
			this.sinceBroadcast = 0;
			this.dirty = false;
			Events.enemiesChanged.broadcast(this.alive());
		}
	}

	/** Answers the new enemy's id, or 0 when there is no such enemy or too many are alive. */
	spawn(kind: EnemyKindId, position: Vector3, healthScale = 1): number {
		const definition = getEnemy(kind);
		if (!definition) {
			log.warn(`no enemy called ${kind}`);
			return 0;
		}
		if (this.records.size() >= GAME.maxEnemiesAlive) return 0;
		const id = this.nextId++;
		const record = new EnemyRecord(id, definition, position, healthScale);
		record.model = this.makeModel(record);
		this.records.set(id, record);
		this.brains.set(id, createBrain(record));
		this.dirty = true;
		return id;
	}

	/** Answers true when this killed it. */
	damage(id: number, info: DamageInfo, attacker?: Player): boolean {
		const record = this.records.get(id);
		if (!record || !record.isAlive()) return false;
		if (attacker) record.lastHitBy = attacker.UserId;
		const before = record.health;
		const killed = record.hurt(info.amount);
		this.damaged.Fire(id, before - record.health, attacker);
		this.dirty = true;
		if (killed) this.kill(record, attacker);
		return killed;
	}

	applyEffect(id: number, effect: StatusEffectName, source?: number) {
		return this.records.get(id)?.effects.apply(effect, source) ?? false;
	}

	positionOf(id: number): Vector3 | undefined {
		return this.records.get(id)?.position;
	}

	kindOf(id: number): EnemyKindId | undefined {
		return this.records.get(id)?.definition.id;
	}

	alive(): ReadonlyArray<EnemySnapshot> {
		const list = new Array<EnemySnapshot>();
		for (const [, record] of this.records) list.push(record.snapshot());
		return list;
	}

	aliveCount() {
		return this.records.size();
	}

	candidates(): AbilityCandidate[] {
		const list = new Array<AbilityCandidate>();
		for (const [id, record] of this.records) list.push({ id, position: record.position });
		return list;
	}

	/** The ids of the enemies within `radius` of `position`, nearest first. */
	nearest(position: Vector3, radius: number): number[] {
		const found = new Array<{ id: number; distance: number }>();
		for (const [id, record] of this.records) {
			const distance = record.position.sub(position).Magnitude;
			if (distance <= radius) found.push({ id, distance });
		}
		found.sort((a, b) => a.distance < b.distance);
		return found.map((entry) => entry.id);
	}

	/** Removes every enemy without a death, as when a round ends. */
	clear() {
		for (const [, record] of this.records) record.model?.Destroy();
		this.records.clear();
		this.brains.clear();
		this.dirty = true;
	}

	private think(dt: number) {
		const targets = collectTargets();
		const now = os.clock();
		const summons = new Array<{ kind: EnemyKindId; count: number; around: Vector3 }>();
		const dead = new Array<EnemyRecord>();
		for (const [id, record] of this.records) {
			record.effects.update(dt);
			if (!record.isAlive()) {
				dead.push(record);
				continue;
			}
			const brain = this.brains.get(id);
			if (!brain) continue;
			for (const intent of brain.think({ targets, now, dt, allies: this.records.size() })) {
				switch (intent.type) {
					case "move":
						record.moveTo(intent.to);
						this.dirty = true;
						break;
					case "attack": {
						const info: DamageInfo = { amount: intent.damage, kind: intent.kind, critical: false, source: -id };
						const hit = intent.area !== undefined ? targetsNear(record.position, intent.area + record.definition.attackRange, targets) : [];
						if (hit.isEmpty()) this.attacked.Fire(intent.target, info, id);
						else for (const target of hit) this.attacked.Fire(target.player, info, id);
						break;
					}
					case "summon":
						summons.push({ kind: intent.kind, count: intent.count, around: record.position });
						break;
					case "idle":
						break;
				}
			}
			record.model?.PivotTo(CFrame.lookAt(record.position, record.position.add(record.facing)));
		}
		for (const record of dead) {
			const killer = record.lastHitBy !== undefined ? Players.GetPlayerByUserId(record.lastHitBy) : undefined;
			this.kill(record, killer);
		}
		for (const { kind, count, around } of summons) {
			for (let i = 0; i < count; i++) this.spawn(kind, pointOnCircle(around, 8, (i / count) * math.pi * 2), 0.75);
		}
	}

	private kill(record: EnemyRecord, killer: Player | undefined) {
		if (!this.records.has(record.id)) return;
		this.records.delete(record.id);
		this.brains.delete(record.id);
		record.model?.Destroy();
		this.dirty = true;
		this.died.Fire(record.id, record.definition.id, killer);
	}

	private makeModel(record: EnemyRecord): Model | undefined {
		const template = ServerStorage.FindFirstChild("EnemyModels")?.FindFirstChild(record.definition.modelName);
		if (!template?.IsA("Model")) return undefined;
		const model = template.Clone();
		model.Name = `${record.definition.name} ${record.id}`;
		model.SetAttribute(ENEMY_ID_ATTRIBUTE, record.id);
		model.AddTag(Tags.Enemy);
		model.PivotTo(new CFrame(record.position));
		model.Parent = this.folder;
		return model;
	}
}
