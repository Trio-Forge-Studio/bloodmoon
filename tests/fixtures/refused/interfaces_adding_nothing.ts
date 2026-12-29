// An interface that adds nothing to the one type it extends is compared as that type, which may
// have an implicit index signature.
export {};
type Slot = "head" | "hand";
type Few = Partial<Record<Slot, number>>;
type Point = { x: number; y: number };
interface Bare extends Few {}
interface More extends Few { feet: number }
interface Twice extends Few {}
interface Twice { feet?: number }
interface Hidden extends Few {}
interface Hidden {}
interface Two extends Few, Point {}
interface Over extends Bare {}
interface OverMore extends More {}
interface Of<T> extends Partial<Record<Slot, T>> {}
interface OfNumber extends Of<number> {}
interface Plain { x: number }
interface OverPlain extends Plain {}
interface FromPoint extends Point {}
interface Both<T> { x: T }
interface OverBoth extends Both<number> {}
type Joined = Point & { z: number };
interface FromJoined extends Joined {}
type HalfJoined = Point & Plain;
interface FromHalf extends HalfJoined {}
type Call = { (): void; x: number };
interface FromCall extends Call {}
declare const Made: new () => { x: number };
class Kept extends Made {}
class Added extends Made { y = 1; }
declare class Above { x: number; }
class Below extends Above {}
declare class Static extends Made { static count: number; }
declare function mix<T extends new () => object>(base: T): T;
class Mixed extends mix(Made) {}
interface Self { me(): this }
interface OverSelf extends Self {}
interface Name { first: string }
interface OverOverPlain extends OverPlain {}
type Weak = { a?: number; b?: number };
interface FromWeak extends Weak {}
type Loose = { [name: string]: number | undefined };
type Tight = { [name: string]: number };
declare function loose(x: Loose): void;
declare function tight(x: Tight): void;
declare function guess<T>(x: { [name: string]: T }): T;
declare function deep(x: { a: { b: Tight } }): void;
declare const bare: Bare;
declare const point: FromPoint;
// ---
loose(bare);
tight(bare);
loose({} as More);
loose({} as Twice);
loose({} as Hidden);
loose({} as Two);
loose({} as Over);
loose({} as OverMore);
loose({} as Of<number>);
loose({} as OfNumber);
loose({} as Of<string>);
tight({} as Plain);
tight({} as OverPlain);
tight(point);
tight({} as OverBoth);
tight({} as FromJoined);
tight({} as FromHalf);
tight({} as FromCall);
tight(new Kept());
tight(new Added());
tight(new Below());
deep({ a: { b: point } });
deep({ a: { b: {} as OverPlain } });
{ const n: string = guess(point); }
{ const n: number = guess(point); }
{ const n: string = guess({ x: 1, y: 2 } as Point); }
{ const f: (x: Tight) => void = (x: FromPoint) => {}; } // wording: as TypeScript 7.1 says it
{ const f: (x: FromPoint) => Tight = (x) => x; }
{ const f: { [name: string]: string } = point; }
{ const f: FromPoint = {} as Tight; } // differs: as TypeScript 7.1 judges it
{ const l: Tight[] = [point]; }
{ const x = point as Tight; }
{ const x = ({} as Plain) as Tight; }
tight({} as Static);
tight({} as Mixed);
tight({} as OverSelf);
tight({} as OverOverPlain);
tight({} as FromPoint & { z: number });
loose({} as FromPoint | Bare);
loose({} as FromPoint | Plain);
{ const f: FromWeak = {} as Name; }
{ const f: Weak = {} as OverPlain; }
{ const f: Weak = point; }
{ const f: FromWeak = point; }
{ const f: FromPoint = { x: 1 }; } // differs: as TypeScript 7.1 judges it
{ const f: FromPoint = { x: 1, y: "2" }; }
{ const f: { p: string } = {} as FromPoint; } // differs: as TypeScript 7.1 judges it
{ const f: { x: string } = {} as OverPlain; }
{ class C { [name: string]: number; x = 1; } const f: C = point; }
{ function g<T>(t: T) { interface In extends Point {} tight({} as In); } }
{ function g<T>(t: T) { interface In { t: T } interface Out extends In {} tight({} as Out); } } // wording: a type declared in a function is written without the type parameters of that function
