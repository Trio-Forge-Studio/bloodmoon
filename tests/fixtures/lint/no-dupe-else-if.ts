// rules: no-dupe-else-if
declare const a: boolean;
declare const b: boolean;
declare const c: boolean;
declare const n: number;
declare const box: { f: (x: number) => boolean; a: boolean };
declare function use(x: number): void;

if (a) use(1); else if (a) use(2);
if (a) use(1); else if (b) use(2); else if (a) use(3); else if (b) use(4); else use(5);
if (a) use(1); else if ((a)) use(2);
if (n === 1) use(1); else if (n===1) use(2); else if (n === 2) use(3); else if (1 === n) use(4);
if (box.f( 1 )) use(1); else if (box . f(1 /* one */)) use(2);
if (a || b) use(1); else if (a) use(2); else if (b) use(3);
if (a) use(1); else if (a && b) use(2);
if (a && b) use(1); else if (a) use(2); else if (b) use(3);
if (a && b) use(1); else if (b && a) use(2);
if (a && b) use(1); else if (a && c && b) use(2);
if (a) use(1); else if (b) use(2); else if (a || b) use(3);
if (a) use(1); else if (b) use(2); else if (a || c) use(3); else if (c) use(4);
if (a) use(1); else if (b) use(2); else if ((a || b) && c) use(3);
if (a || b) use(1); else if ((b || a) && c) use(2);
if (a || (b && c)) use(1); else if (c && b) use(2);
if (a && (b || c)) use(1); else if ((c || b) && a) use(2);
if (a && (b || c)) use(1); else if (a && b) use(2);
if (a ?? b) use(1); else if (a ?? b) use(2); else if (b ?? a) use(3);
if (!a) use(1); else if (!a) use(2); else if (!(a)) use(3);
if (a) { use(1); } else { if (a) use(2); }
if (a) { if (a) use(1); else if (b) use(2); }
if (a) use(1);
if (a) use(2);
if (a) if (b) use(1); else if (b) use(2); else if (a) use(3);
if (a) use(1); else if (a === true) use(2); else if ((a) === true) use(3); else if (a) use(4); else if (a) use(5);
export {};
