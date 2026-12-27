// `super.x` where `x` is a static member of the class that is extended.
class S { static P = 1; static m() {} private static q = 1; i() {} }
// ---
class T extends S { t() { super.P; super.none; } }
class T extends S { t() { super.m(); super.q; super["P"]; super["none"]; } }
class T extends S { constructor() { super(); super.P; } x = super.P; get y() { return super.P; } z = () => super.P; }
class T extends S { t() { super.P = 2; super.P++; const { P } = super; } }
class M extends S {} class T extends M { t() { super.P; } }
class T extends S { static U = 1; t() { super.U; super.prototype; super.name; } static u() { super.i(); super.none; } }
abstract class A<V> { static W = 1; v!: V; } class T extends A<string> { t() { super.W; } }
class T extends S { t() { super.i(); } static u() { super.m(); } } new T().t();
class G { static get g() { return 1; } } class T extends G { t() { super.g; } }
