// `{ x = k }` in an assignment: roblox-ts looks for `x` where the default stands.
const from: { x?: number; y?: number; z?: number } = {};
export let x = 0;
const k = 2;
({ x = k } = from);
export let j = 3;
let y = 0;
({ y = j } = from);
let z = 1;
({ z = k } = from);
({ x = 5, y = k + 1, z = from.x ?? 4 } = from);
print(x, y, z);
