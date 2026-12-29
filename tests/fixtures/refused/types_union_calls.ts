// Calling a union: one signature that suits every member.
export {};
declare const either: ((a: string) => void) | ((a: number) => void);
declare const longer: ((a: string) => void) | ((a: string, b: number) => void);
declare const optional: ((a: string, b?: number) => void) | ((a: string) => void);
declare const spread: ((...a: string[]) => number) | ((a: string, b: string) => string);
declare const generic: (<T>(a: T) => T) | ((a: string) => string);
declare const several: { (a: string): 1; (a: number): 2 } | { (a: number): 3; (a: string): 4 };
declare const clashing: { (a: string): 1; (a: number): 2 } | { (a: boolean): 3; (a: object): 4 };
declare const one: { (a: string): void; (a: number): void } | ((a: string) => void);
declare const methods: { m(a: string): void } | { m(a: number): void };
declare const built: (new (a: string) => object) | (new (a: number) => object);
declare const lists: string[] | number[];
declare const mixed: string | number[];
declare const maps: Map<string, number> | Map<string, string>;
declare const answers: (() => number) | (() => string);
// ---
either("a");
longer("a");
longer("a", 1);
optional("a", 1);
spread("a");
{ const v: string = spread("a", "b"); }
generic(1);
{ const v: number = generic("a"); }
{ const v: 2 = several(1); }
{ const v: 2 | 3 = several(1); }
clashing(1);
one(1);
one("a");
methods.m(1);
new built("a");
{ const v: number = built; }
lists.push(1);
lists.indexOf("a");
{ const v: Array<string> = lists.filter(x => x !== undefined); }
{ const v: string = lists.map(x => x)[0]; }
lists.forEach((x, i) => { const y: string = x; });
mixed.size();
maps.get("a");
maps.set("a", 1);
{ const v: string = answers(); }
{ function f<T extends (() => number) | (() => string)>(y: T) { const v: string = y(); } }
{ const v: () => boolean | undefined = () => { print(1); }; } // missed: TypeScript 7.1 takes it
{ const v: () => undefined = () => { print(1); }; }
{ const v: () => number | undefined = () => { return; }; } // missed: TypeScript 7.1 takes it
{ const v: () => Promise<number | undefined> = async () => {}; } // missed: TypeScript 7.1 takes it
[1].filter(x => { x > 1; }); // wording: as TypeScript 7.1 says it
