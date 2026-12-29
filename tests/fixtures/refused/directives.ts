declare const n: number;
// ---
// @ts-ignore⏎const x: string = n;
// @ts-expect-error⏎const x: string = n;
// @ts-expect-error⏎const x: number = n;
const x: string = n; // @ts-expect-error
///  @ts-ignore why⏎// more⏎⏎const x: string = n;
/* @ts-ignore */ const x: string = n;
/* a⏎ * @ts-ignore */⏎const x: string = n;
/* @ts-ignore⏎ */⏎const x: string = n;
// not @ts-ignore⏎const x: number = n;
const x = "// @ts-ignore";
// @ts-ignore⏎const y = 1;⏎const x: string = n;
// @ts-ignore⏎var y = n;
// @ts-nocheck⏎const x: number = n;
// @ts-ignore⏎const x: string = n +;
// @ts-ignore⏎n++ ++;
