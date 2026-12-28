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
