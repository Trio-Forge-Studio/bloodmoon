declare const n: number;
// ---
// @ts-ignore⏎const x: string = n; // missed: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
// @ts-expect-error⏎const x: string = n; // missed: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
// @ts-expect-error⏎const x: number = n; // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
const x: string = n; // @ts-expect-error // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
///  @ts-ignore why⏎// more⏎⏎const x: string = n; // missed: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
/* @ts-ignore */ const x: string = n; // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
/* a⏎ * @ts-ignore */⏎const x: string = n; // missed: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
/* @ts-ignore⏎ */⏎const x: string = n;
// not @ts-ignore⏎const x: number = n;
const x = "// @ts-ignore";
// @ts-ignore⏎const y = 1;⏎const x: string = n; // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
// @ts-ignore⏎var y = n; // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
// @ts-nocheck⏎const x: number = n;
// @ts-ignore⏎const x: string = n +; // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
// @ts-ignore⏎n++ ++; // differs: Bloodmoon takes `@ts-ignore` and `@ts-expect-error`
