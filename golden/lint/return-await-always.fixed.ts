// rules: @typescript-eslint/return-await ["always"]
declare const p: Promise<number>;
declare const loose: any;
declare const dark: unknown;
declare const a: boolean;
declare function make(): Promise<number>;
declare function log(...args: Array<unknown>): void;
async function b() { return await p; }
async function c() { return await p; }
async function d() { return await make(); }
async function e() { return 1; }
async function f() { return 1; }
async function g() { try { return p; } catch { return await p; } }
async function h() { try { return await p; } catch { return await p; } }
async function i() { try { return p; } catch (err) { return p; } finally { log(1); } }
async function j() { try { log(1); } finally { return await p; } }
async function k() { try { return a ? p : make(); } catch { return a ? await p : 1; } }
async function l() { try { return a && p; } catch { return await (p); } }
async function m() { try { return loose; } catch { return dark; } }
async function n() { return a ? await p : await make(); }
const o = async () => await p;
const q = async () => await p;
const r = async () => (await make());
const s = async () => { try { return (p); } catch { return (await p); } };
async function t() { try { return () => p; } catch { return async () => await p; } }
async function u() { return log(1), await p; }
async function v() { try { return new Promise<number>((done) => done(1)); } catch { return await (p as Promise<number>); } }
function w() { try { return p; } catch { return p; } }
export { b, c, d, e, f, g, h, i, j, k, l, m, n, o, q, r, s, t, u, v, w };
