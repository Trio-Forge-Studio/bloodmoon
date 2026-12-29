// The bound of `useRoute` is an alias that asks for what `packets` is, and nothing did before.
useRoute("a", (_, player) => print(player));
type Net<T> = { value: T };
interface Pack<T extends Net<any>> { listen: (f: (data: T["value"], player?: Player) => void) => void }
type struct<T extends { [index: string]: Net<any> }> = Net<{ [K in keyof T]: T[K]["value"] }>;
declare function struct<T extends { [index: string]: Net<any> }>(s: T): struct<T>;
declare function define<T extends Net<any>>(p: { value: T }): Pack<T>;
declare function space<T extends { [name: string]: Pack<Net<any>> }>(f: () => T): { [K in keyof T]: T[K] };
declare const n: Net<number>;
const packets = space(() => { return { a: define({ value: struct({ x: struct({ y: n }) }) }) }; });
const routes = {} as { [key in keyof typeof packets]: (typeof packets)[key] };
type Listen<R extends keyof typeof routes> = Parameters<(typeof routes)[R]["listen"]>[0];
function useRoute<T extends keyof typeof routes>(route: T, callback: Listen<T>) {}
export const kept = routes;
