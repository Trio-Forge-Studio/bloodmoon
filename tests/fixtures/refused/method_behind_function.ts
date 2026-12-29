class Maid { private done = 0; Destroy() { this.done += 1; } plain() { print("plain"); } add(n: number) { return n; } twice = (n: number) => n * 2; }
interface Cleaner { Destroy: () => void }
const maid = new Maid();
// ---
const c: Cleaner = maid; c.Destroy(); // missed: roblox-ts calls the method without its object
const c: { add: (n: number) => number } = maid; print(c.add(1)); // missed: roblox-ts gives the method its argument as the object
const c: { twice(n: number): number } = maid; print(c.twice(1)); // missed: roblox-ts gives the function the object as its argument
const c: { plain: () => void } = maid; c.plain();
const c: Cleaner = { Destroy: () => maid.Destroy() }; c.Destroy();
const c: { Destroy(): void } = maid; c.Destroy();
const c = maid satisfies Cleaner; c.Destroy();
type C = Maid extends Cleaner ? 1 : 2; const c: C = 1; print(c);
let c: Cleaner | undefined; c = maid; c.Destroy(); // missed: roblox-ts calls the method without its object
function take(c: Cleaner) { c.Destroy(); } take(maid); // missed: roblox-ts calls the method without its object
function take<T extends Callback | Cleaner>(c: T) { if (!typeIs(c, "function")) (c as Cleaner).Destroy(); } take(maid); // missed: roblox-ts calls the method without its object
function take(c: Cleaner, n: string): void; function take(c: Maid, n: number): void; function take(c: unknown, n: unknown) {} take(maid, 1);
function take(c: Cleaner, n: string): void; function take(c: Maid, n: number): void; function take(c: unknown, n: unknown) {} take(maid, "a"); // missed: roblox-ts calls the method without its object
const all: Cleaner[] = []; all.push(maid); for (const c of all) c.Destroy(); // missed: roblox-ts calls the method without its object
const all = new Map<string, Cleaner>(); all.set("a", maid); // missed: roblox-ts calls the method without its object
const all: Cleaner[] = [maid]; all[0].Destroy(); // missed: roblox-ts calls the method without its object
function give(): Cleaner { return maid; } give().Destroy(); // missed: roblox-ts calls the method without its object
const give = (): Cleaner => maid; give().Destroy(); // missed: roblox-ts calls the method without its object
class Holds { held: Cleaner = maid; } new Holds().held.Destroy(); // missed: roblox-ts calls the method without its object
const deep: { near: { held: Cleaner } } = { near: { held: maid } }; deep.near.held.Destroy(); // missed: roblox-ts calls the method without its object
const each = (f: (m: Maid) => void) => f(maid); each((c: Cleaner) => c.Destroy()); // missed: roblox-ts calls the method without its object
declare const either: Maid | Cleaner; const c: Cleaner = either; c.Destroy();
declare const part: Instance; const c: Cleaner = part; print(c);
declare const loose: any; const c: Cleaner = loose; print(c);
function pass<T extends Maid>(m: T) { const c: { plain: () => void } = m; c.plain(); } pass(maid);
const held = { add(n: number) { return n; } }; const all: { [name: string]: (n: number) => number } = held; print(all.add(1)); // missed: roblox-ts gives the method its argument as the object
const held = { add() { return 1; } }; const all: { [name: string]: () => number } = held; print(all.add());
