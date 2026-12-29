// rules: @typescript-eslint/return-await ["never"]
declare const p: Promise<number>;
declare const loose: any;
declare const dark: unknown;
declare const a: boolean;
declare function make(): Promise<number>;
declare function log(...args: Array<unknown>): void;
async function b() { return p; }
async function c() { return p; }
async function d() { return make(); }
async function e() { return 1; }
async function f() { return 1; }
async function g() { try { return p; } catch { return p; } }
async function h() { try { return await p; } catch { return p; } }
async function i() { try { return p; } catch (err) { return p; } finally { log(1); } }
async function j() { try { log(1); } finally { return p; } }
async function k() { try { return a ? p : make(); } catch { return a ? p : 1; } }
async function l() { try { return a && p; } catch { return (p); } }
async function m() { try { return loose; } catch { return dark; } }
async function n() { return a ? p : make(); }
const o = async () => p;
const q = async () => p;
const r = async () => (make());
const s = async () => { try { return (p); } catch { return (p); } };
async function t() { try { return () => p; } catch { return async () => p; } }
async function u() { return log(1), await p; }
async function v() { try { return new Promise<number>((done) => done(1)); } catch { return p as Promise<number>; } }
function w() { try { return p; } catch { return p; } }
export { b, c, d, e, f, g, h, i, j, k, l, m, n, o, q, r, s, t, u, v, w };
