declare const React: { createElement: (tag: unknown, props?: object, ...children: Array<unknown>) => undefined; Fragment: string };
declare class A { a: number; static c: number; }
declare const maybe: { n: number } | undefined;
declare const flag: boolean;
declare const text: string;
declare function Box(props: { q?: number }): undefined;
declare function Full(props: { n: string }): undefined;
// ---
const e = <Box {...A} />;
const e = <Box {...class {}} />;
const e = <Box {...maybe} />;
const e = <Box {...(flag && { n: 1 })} />;
const e = <Full {...maybe} />;
const e = <Full {...(flag && { n: 1 })} />;
const e = <Full {...(flag && { n: "a" })} />;
const e = <Full n="b" {...(flag && { n: 1 })} />;
const e = <Full {...(flag ? { n: 1 } : { n: "a" })} />;
const e = <Box {...flag} />;
const e = <Box {...text} />;
const e = <Box {...undefined} />;
const e = <Box q={1} {...text} />;
