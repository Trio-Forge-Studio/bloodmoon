import { again, Far, made, some as here } from "./run_far";
import * as Names from "./run_far";

export const a = { [here]: 1 };
export const b = { [again]: 1 };
export const c = { [Names.some]: 1 };
export const d = made;
export const e = { ...made };
export const f = Far;
export const g = { ...new Far() };
export const h = { x: made };
export class Near extends Far {
	[again] = 2;
}
export const i = [new Near()];
