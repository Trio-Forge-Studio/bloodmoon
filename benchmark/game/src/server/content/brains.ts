// Enemy kinds with a brain of their own. The generator replaces this file; the hand-written game
// has none, so every enemy gets the brain of its behaviour.
import { EnemyKindId } from "../../shared/types/ids";
import type { EnemyBrain } from "../enemies/brain";
import type { EnemyRecord } from "../enemies/enemy-record";

export type BrainFactory = (record: EnemyRecord) => EnemyBrain;

export const CUSTOM_BRAINS: ReadonlyMap<EnemyKindId, BrainFactory> = new Map();
