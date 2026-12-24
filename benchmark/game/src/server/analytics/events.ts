import { ArenaId, EnemyKindId, OfferId } from "../../shared/types/ids";
import { RoundOutcome } from "../../shared/types/rounds";

interface Base {
	/** Seconds since the server started, so that events of one server sort without clock trouble. */
	readonly at: number;
}

export type AnalyticsEvent = Base &
	(
		| { readonly kind: "session_start"; readonly userId: number }
		| { readonly kind: "session_end"; readonly userId: number; readonly seconds: number }
		| { readonly kind: "kill"; readonly userId: number; readonly enemy: EnemyKindId }
		| { readonly kind: "purchase"; readonly userId: number; readonly coins: number; readonly offer?: OfferId }
		| { readonly kind: "level_up"; readonly userId: number; readonly level: number }
		| {
				readonly kind: "round_end";
				readonly arena: ArenaId;
				readonly outcome: RoundOutcome;
				readonly waves: number;
				readonly duration: number;
				readonly players: number;
		  }
	);

export type AnalyticsKind = AnalyticsEvent["kind"];

export type EventOf<K extends AnalyticsKind> = Extract<AnalyticsEvent, { kind: K }>;

/** Many kills of one kind in a batch become one line: the counts by enemy. */
export function summarise(events: ReadonlyArray<AnalyticsEvent>): Map<AnalyticsKind, number> {
	const counts = new Map<AnalyticsKind, number>();
	for (const { kind } of events) counts.set(kind, (counts.get(kind) ?? 0) + 1);
	return counts;
}

export function killsByEnemy(events: ReadonlyArray<AnalyticsEvent>): Map<EnemyKindId, number> {
	const counts = new Map<EnemyKindId, number>();
	for (const event of events) {
		if (event.kind === "kill") counts.set(event.enemy, (counts.get(event.enemy) ?? 0) + 1);
	}
	return counts;
}

export function ofKind<K extends AnalyticsKind>(events: ReadonlyArray<AnalyticsEvent>, kind: K): EventOf<K>[] {
	return events.filter((event): event is EventOf<K> => event.kind === kind);
}
