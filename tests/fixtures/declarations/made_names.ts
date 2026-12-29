// Names that TypeScript makes up, beside others that are called the same.
function f() { return class { x = 1 }; }
const K_base = 1, K_base_1 = 2;
export class K extends f() { a = K_base; }
export namespace A { export class Q extends f() {} }
export namespace B { export class Q extends f() {} }
export const o = { W_base: 1, "V_base": 2 };
export class W extends f() {}
export class V extends f() {}
// U_base
export const s = "U_base" as string;
export class U extends f() {}
export class T extends f() { T_base2 = 1 }
export const p = o["S_base" as "V_base"];
export class S extends f() {}
const _default = 3;
export default 1 + 2;
export function g() {} g.if = 1; 
const g_if = 1; const _a = 2; export const z = _a + g_if;
