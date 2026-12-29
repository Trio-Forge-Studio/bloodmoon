declare const never: never;
declare const mixed: number | string[];
declare let a: number, b: unknown;
// ---
const [x] = never;
const [] = never;
const [x, y] = never;
const [[x]] = never;
const [...x] = never;
const { x } = never;
const { x: [y] } = never;
[a] = never;
[a, b] = never;
({ a } = never);
function f([x]: never) { print(x); }
for (const [x, y] of [never]) print(x, y);
const [x] = undefined;
const [x, y] = 5;
const [] = 5;
const [x = 1] = 5;
[a] = 5;
const [x, y] = mixed;
const [x] = pcall(() => { throw "bad"; });
const [ok, why] = xpcall(() => { throw "bad"; }, (e) => tostring(e));
const [x] = new Instance("Part");
const [x] = new Vector3();
const [x] = Enum.KeyCode.A;
