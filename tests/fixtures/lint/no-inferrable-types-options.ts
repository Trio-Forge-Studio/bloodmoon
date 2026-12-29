// rules: @typescript-eslint/no-inferrable-types [{ "ignoreParameters": true, "ignoreProperties": true }]
export let a: number = 1;
export function one(b: number = 1) {}
export class Two { c: number = 1; constructor(public d: number = 1) {} }
