declare const n: number;
// ---
// @ts-ignore⏎const x: string = n;
// @ts-expect-error⏎const x: string = n;
// @ts-expect-error⏎const x: number = n;
const x: string = n; // @ts-expect-error // differs: the message or its place
///  @ts-ignore why⏎// more⏎⏎const x: string = n;
/* @ts-ignore */ const x: string = n; // differs: the message or its place
/* a⏎ * @ts-ignore */⏎const x: string = n;
/* @ts-ignore⏎ */⏎const x: string = n; // differs: the message or its place
// not @ts-ignore⏎const x: number = n;
const x = "// @ts-ignore";
// @ts-ignore⏎const y = 1;⏎const x: string = n; // differs: the message or its place
// @ts-ignore⏎var y = n;
// @ts-nocheck⏎const x: number = n;
