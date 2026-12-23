declare const maybe: string | undefined;
declare const count: number | undefined;
declare const none: undefined;
declare const empty: void;
// ---
if (maybe === 1) print(1); // wording: the message
if (1 !== maybe) print(1); // wording: the message
if (maybe === count) print(1);
if (maybe === undefined || undefined === count || none === 1) print(1);
if (empty === 1) print(1); // wording: the message
if (empty === count) print(1);
switch (maybe) { case 1: print(1); } // wording: the message
switch (maybe) { case undefined: print(1); case count: print(2); }
switch (none) { case 1: print(1); }
{ const f = <T>(t: T) => t === 1; }
{ const f = <T extends string>(t: T) => t === "a"; }
{ const f = <T extends string>(t: T) => t === 1; } // wording: the message
{ const f = <T extends string | undefined>(t: T) => t === count; }
{ const f = <T, U>(t: T, u: U) => t === u; }
{ const f = <T extends string, U>(t: T, u: U) => t === u; }
{ const f = <T extends string, U extends string>(t: T, u: U) => t === u; }
{ const f = <T, U extends T>(t: T, u: U) => t === u; }
{ const f = <T, U extends T>(t: T, u: U): T => u; }
{ const f = <T, U extends T>(t: T, u: U): U => t; } // wording: the message
{ const f = <T, U extends T, V extends U>(t: T, v: V): T => v; }
{ const f = (s: string | undefined) => { s = undefined; if (s !== undefined) s = undefined; const n: undefined = s; return n; }; }
