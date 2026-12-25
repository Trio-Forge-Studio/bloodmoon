// rules: @typescript-eslint/no-inferrable-types
// fixes differ: without its type a `const` is 2 and no `number`, and may not be compared with 1, and a `let` is `any`
const level = 2, debug = false, name = "a", low = -1, text = `a`, not = !debug;
export function one() { return level === 1 || debug === true || name === "b" || low === 1 || text === "b" || not === false; }
export const unknown = undefined, whole = `${level}`, mark = Symbol("a");
let nothing = undefined, none = null, some = 1;
export function two() { return [nothing, none, some, mark]; }
