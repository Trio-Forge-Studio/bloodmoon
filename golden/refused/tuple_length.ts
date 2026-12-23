// Each line reads `length` of a tuple, but for the last ones.
interface Named extends Array<number> {}
declare const pair: readonly [number, number];
declare const list: number[];
const key = "length";
let length = 0;
// ---
{ print(pair.length); }
{ print(pair["length"]); }
{ print(pair[key]); }
{ const { length } = pair; }
{ const { "length": n } = pair; }
{ const { ["length"]: n } = pair; }
{ const { [key]: n } = pair; }
{ ({ length } = pair); }
{ ({ "length": length } = pair); }
{ ({ [key]: length } = pair); }
{ ({ inner: { length } } = { inner: pair }); }
{ ([{ length }] = [pair]); }
{ interface P extends Array<number> { 0: number } const f = (v: P) => v.size(); }
{ const f = (v: [number] | [number, number]) => v.length; }
{ const f = <T extends readonly [number]>(v: T) => v.length; }
{ const f = (v: [number] & { tag?: string }) => v.length; }
{ const f = (v?: [number]) => v?.length; }
{ type P = [number, number]; interface N extends P {} const f = (v: N) => v.length; }
{ const [p, ...{ length }] = pair; }
{ print({ length: 1 }.length); }
{ const { length: n } = { length: 1 }; }
