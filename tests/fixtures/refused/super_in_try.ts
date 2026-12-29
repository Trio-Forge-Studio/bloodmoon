class A { m() {} }
// ---
class B extends A { constructor() { try { super(); } finally { } this.m(); } }
class B extends A { constructor() { try { super(); } finally { print(1); } this.m(); } }
class B extends A { constructor(b: boolean) { try { super(); } finally { if (b) print(1); } this.m(); } }
class B extends A { constructor() { try { super(); } catch (e) { throw e; } finally { print(1); } this.m(); } }
class B extends A { constructor() { try { super(); } catch (e) { print(e); } finally { print(1); } this.m(); } }
class B extends A { constructor() { try { super(); } finally { this.m(); } } }
class B extends A { constructor() { try { super(); } finally { this.m(); } this.m(); } }
class B extends A { constructor(b: boolean) { try { super(); } finally { if (b) this.m(); } this.m(); } }
class B extends A { constructor(b: boolean) { try { if (b) super(); } finally { print(1); } this.m(); } }
class B extends A { constructor(b: boolean) { try { if (b) super(); else super(); } finally { print(1); } this.m(); } }
class B extends A { constructor() { try { print(1); } finally { super(); } this.m(); } }
class B extends A { constructor() { try { try { super(); } finally { print(1); } } finally { print(2); } this.m(); } }
class B extends A { constructor() { try { super(); } finally { for (const i of [1]) print(i); } for (const i of [1]) this.m(); } }
class B extends A { constructor() { try { super(); } catch { return; } finally { print(1); } if (this.m) print(2); this.m(); } }
