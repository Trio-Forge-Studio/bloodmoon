// rules: @typescript-eslint/no-inferrable-types
// fixes differ: without its type a `const` is 2 and no `number`, and may not be compared with 1, and a `let` is `any`
const level: number = 2, debug: boolean = false, name: string = "a", low: number = -1, text: string = `a`, not: boolean = !debug;
export function one() { return level === 1 || debug === true || name === "b" || low === 1 || text === "b" || not === false; }
export const unknown: undefined = undefined, whole: string = `${level}`, mark: symbol = Symbol("a");
let nothing: undefined = undefined, none: null = null, some: number = 1;
export function two() { return [nothing, none, some, mark]; }
