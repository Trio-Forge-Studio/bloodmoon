declare function print(...args: unknown[]): void;
class Base { m() { return 1; } static s() { return 2; } }
// ---
const d6 = { f() { return super.m(); } };
const d7 = { f() { super.toString; } };
const d8 = { f: function () { return super.m(); } };
const d9 = { f: () => super.m() };
const e1 = { get f() { return super.m(); } }; // differs: the message or its place
const e2 = { f() { return (() => super.m())(); } };
const e3 = { f() { super.m(); return 1; } };
const e4 = { f() { const x = super.m; } };
const e5 = { [super.m()]: 1 };
class E6 extends Base { constructor() { super.m(); super(); } }
class E7 extends Base { constructor(a = super.m()) { super(); } }
class E8 extends Base { constructor(a = () => super.m()) { super(); } }
class E9 extends Base { [super.m()]() {} }
class F1 extends Base { static x = super.s(); static { super.s(); } }
class F2 extends Base { m() { const o = { g() { return super.m(); } }; return o.g(); } }
class F3 extends Base { m() { function g() { return super.m(); } return 1; } }
class F4 extends Base { x = () => super.m(); }
class F5 extends Base { constructor() { const f = () => super(); f(); } }
class F6 extends Base { constructor() { super(); const f = () => super(); f(); } }
class F7 extends Base { constructor() { (() => super())(); } }
