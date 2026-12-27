declare const b: boolean;
declare const n: number | undefined;
declare let m: number | undefined;
// ---
function f() { return n ?? 1 ?? 2; }
function f() { return n ?? undefined ?? 2; }
function f() { return n ?? undefined ?? undefined ?? 2; }
function f() { return undefined ?? n ?? 2; }
function f() { return n ?? n ?? undefined; }
function f() { return n ?? (undefined ?? 2); }
function f() { return n ?? (b ? undefined : 1) ?? 2; }
function f() { return n ?? 1 ?? undefined ?? 2; }
function f() { return (n ?? 1) ?? 2; }
function f() { return (m = 1) ?? 2; }
function f() { return (m = undefined) ?? 2; }
function f() { return (m = n) ?? 2; }
function f() { return (m ??= 1) ?? 2; }
function f() { return (m ??= undefined) ?? 2; }
function f() { return (m ||= 1) ?? 2; }
function f() { return (b ? m ??= 1 : n ?? 1) ?? 2; }
function f() { return (b ? m = undefined : undefined) ?? 2; }
function f() { return (n, m = 1) ?? 2; }
