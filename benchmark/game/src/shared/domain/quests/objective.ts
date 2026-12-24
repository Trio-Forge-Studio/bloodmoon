import { EnemyKindId, ItemId } from "../../types/ids";
import { ObjectiveSpec, ObjectiveType } from "../../types/quests";
import { getEnemy } from "../../config/enemies";
import { getItem } from "../../config/items";
import { plural, withCommas } from "../../util/format";

/** Something that happened in the game that a quest may count. */
export type QuestEvent =
	| { readonly type: "defeat"; readonly enemy: EnemyKindId }
	| { readonly type: "collect"; readonly item: ItemId; readonly amount: number }
	| { readonly type: "survive"; readonly waves: number }
	| { readonly type: "spend"; readonly coins: number }
	| { readonly type: "equip"; readonly item: ItemId };

export type SpecOf<T extends ObjectiveType> = Extract<ObjectiveSpec, { type: T }>;

/** One goal of a quest. Progress is a number kept in the player's data, from 0 to `target()`. */
export abstract class Objective<S extends ObjectiveSpec = ObjectiveSpec> {
	constructor(readonly spec: S) {}

	abstract target(): number;

	abstract describe(): string;

	/** How much `event` moves this objective forward, from zero up. */
	protected abstract gain(event: QuestEvent): number;

	advance(progress: number, event: QuestEvent): number {
		if (this.isDone(progress)) return progress;
		return math.min(this.target(), progress + this.gain(event));
	}

	isDone(progress: number) {
		return progress >= this.target();
	}

	fraction(progress: number) {
		const target = this.target();
		return target <= 0 ? 1 : math.clamp(progress / target, 0, 1);
	}

	progressText(progress: number) {
		return `${withCommas(math.min(progress, this.target()))}/${withCommas(this.target())}`;
	}
}

export class DefeatObjective extends Objective<SpecOf<"defeat">> {
	target() {
		return this.spec.count;
	}

	describe() {
		const enemy = this.spec.enemy !== undefined ? getEnemy(this.spec.enemy) : undefined;
		return `Defeat ${plural(this.spec.count, enemy?.name ?? "enemy", enemy ? `${enemy.name}s` : "enemies")}`;
	}

	protected gain(event: QuestEvent) {
		if (event.type !== "defeat") return 0;
		return this.spec.enemy === undefined || this.spec.enemy === event.enemy ? 1 : 0;
	}
}

export class CollectObjective extends Objective<SpecOf<"collect">> {
	target() {
		return this.spec.count;
	}

	describe() {
		return `Collect ${this.spec.count} ${getItem(this.spec.item)?.name ?? this.spec.item}`;
	}

	protected gain(event: QuestEvent) {
		return event.type === "collect" && event.item === this.spec.item ? event.amount : 0;
	}
}

export class SurviveObjective extends Objective<SpecOf<"survive">> {
	target() {
		return this.spec.waves;
	}

	describe() {
		return `Survive ${plural(this.spec.waves, "wave")}`;
	}

	protected gain(event: QuestEvent) {
		return event.type === "survive" ? event.waves : 0;
	}
}

export class SpendObjective extends Objective<SpecOf<"spend">> {
	target() {
		return this.spec.coins;
	}

	describe() {
		return `Spend ${withCommas(this.spec.coins)} coins`;
	}

	protected gain(event: QuestEvent) {
		return event.type === "spend" ? event.coins : 0;
	}
}

/** Done once the item has been worn; there is nothing to count. */
export class EquipObjective extends Objective<SpecOf<"equip">> {
	target() {
		return 1;
	}

	describe() {
		return `Equip ${getItem(this.spec.item)?.name ?? this.spec.item}`;
	}

	protected gain(event: QuestEvent) {
		return event.type === "equip" && event.item === this.spec.item ? 1 : 0;
	}

	override progressText(progress: number) {
		return this.isDone(progress) ? "Done" : "Not yet";
	}
}
