// A type made anew for each member of a union, where nothing but when it was made tells the new ones apart: each with the members
// declared in both orders, and with the one that comes last read first.
declare const React: { createElement: (tag: unknown, props?: object, ...children: Array<unknown>) => undefined; Fragment: string };
declare function Full(props: { n: string }): undefined;
// ---
interface B { n: string }⏎interface A { n: number }⏎declare const x: B | A;⏎const e: { n: string } = { ...x };
interface A { n: number }⏎interface B { n: string }⏎declare const x: A | B;⏎const e: { n: string } = { ...x };
interface A { n: string }⏎interface B { n: number }⏎declare const b: B;⏎declare const x: B | A;⏎const e: { n: string } = { ...x };
interface B { n: string }⏎interface A { n: number }⏎declare const x: B | A;⏎const e = <Full {...x} />;
interface A { n: number }⏎interface B { n: string }⏎declare const x: A | B;⏎const e = <Full {...x} />;
interface A { n: string }⏎interface B { n: number }⏎declare const b: B;⏎declare const x: B | A;⏎const e = <Full {...x} />;
interface D { m: string }⏎interface C { m: boolean }⏎interface B { n: string }⏎interface A { n: number }⏎declare const x: B | A;⏎declare const y: D | C;⏎const e: { n: string; m: string } = { ...x, ...y };
interface B { <T>(x: T): T; n: string }⏎interface A { <T>(x: T): T; n: number }⏎declare const f: B | A;⏎const e: { n: string } = f<string>;
interface A { <T>(x: T): T; n: number }⏎interface B { <T>(x: T): T; n: string }⏎declare const f: A | B;⏎const e: { n: string } = f<string>;
interface A { <T>(x: T): T; n: string }⏎interface B { <T>(x: T): T; n: number }⏎declare const b: B;⏎declare const f: B | A;⏎const e: { n: string } = f<string>;
interface B { (x: string): void; n: string }⏎interface A { (x: number): void; n: number }⏎declare const f: B | A | (<T>(x: T) => T);⏎f<string>;
interface A { (x: number): void; n: number }⏎interface B { (x: string): void; n: string }⏎declare const f: A | B | (<T>(x: T) => T);⏎f<string>;
interface A { (x: string): void; n: string }⏎interface B { (x: number): void; n: number }⏎declare const b: B;⏎declare const f: B | A | (<T>(x: T) => T);⏎f<string>;
interface B { n: string }⏎interface A { n: number }⏎declare const u: B | A;⏎const x = [{ a: { ...u } }, { a: { c: 2 } }];⏎x[0].a.nope;
interface A { n: number }⏎interface B { n: string }⏎declare const u: A | B;⏎const x = [{ a: { ...u } }, { a: { c: 2 } }];⏎x[0].a.nope;
interface A { n: string }⏎interface B { n: number }⏎declare const b: B;⏎declare const u: B | A;⏎const x = [{ a: { ...u } }, { a: { c: 2 } }];⏎x[0].a.nope;
interface B { n: string }⏎interface A { n: number }⏎declare const u: B | A;⏎let x = { ...u };⏎x.nope;
interface A { n: number }⏎interface B { n: string }⏎declare const u: A | B;⏎let x = { ...u };⏎x.nope;
interface A { n: string }⏎interface B { n: number }⏎declare const b: B;⏎declare const u: B | A;⏎let x = { ...u };⏎x.nope;
