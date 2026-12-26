// rules: react-hooks/rules-of-hooks
declare const a: boolean, b: boolean, c: boolean, d: boolean, list: number[], n: number;
declare function go(...args: unknown[]): boolean;
declare function useA(...args: unknown[]): boolean;
declare function useB(...args: unknown[]): boolean;
declare function useC(...args: unknown[]): boolean;
declare function useD(...args: unknown[]): boolean;
// Always, and in the same order.
function Plain() { useA(); const x = useB(useC()); useD(); return x; }
function Ends() { useA(); if (a) return 1; go(); return 2; }
function Asked() { if (useA()) go(); else go(); return useB() ? 1 : 2; }
function First() { return useA() && a; }
// Conditions.
function If() { if (a) useA(); else useB(); useC(); }
function Early() { useA(); if (a) return; useB(); go(); useC(); }
function EarlyTwice() { if (a) return useA(); if (b) return useB(); return useC(); }
function EarlyLast() { if (a) { useA(); return; } useB(); }
function And() { a && useA(); useB() && useC(); a || useA(); (a ?? b) && useD(); }
function Sides() { return a && b ? useA() : useB(); }
function Parts() { return a && useA() ? useB() : c || useC(); }
function Asks() { if (a && useA()) go(); if (useB() || useC()) go(); useD(); }
function Default(x = useA(), { y = useB() } = {} as { y?: boolean }) { return [x, y]; }
function Given() { let x: boolean | undefined; x ??= useA(); x ||= useB(); x &&= useC(); x = useD(); return x; }
function Chain(p: { f?: (x: unknown) => { g: unknown } }) { p.f?.(useA()); p.f?.(1).g; useB(); }
function Both() { if (a) go(); else go(); useA(); }
function Same() { if (a) { useA(); } else { useA(); } }
// Loops.
function While() { while (a) { useA(); } useB(); }
function WhileAsks() { while (useA()) go(); while (a && useB()) go(); while (useC() && a) go(); useD(); }
function Do() { do { useA(); if (a) useB(); } while (useC()); useD(); }
function For() { for (let i = useA() ? 0 : 1; useB(); useC()) { useD(); } }
function ForAll() { for (;;) { useA(); if (a) break; useB(); } useC(); }
function ForParts() { for (let i = 0; i < 3; i++) { if (a) useA(); else useB(); useC(); } useD(); }
function ForOf() { for (const x of useA() ? list : []) { useB(x); } useC(); }
function ForOfParts() { for (const x of list) { if (a) useA(); else if (b) useB(); else useC(); } }
function LoopReturns() { useA(); for (const x of list) { if (x) return; useB(); } useC(); }
function LoopReturnsAll() { for (const x of list) { useA(); return; } useB(); }
function LoopBreaks() { while (a) { useA(); if (b) break; useB(); } useC(); }
function LoopBreaksAll() { while (a) { useA(); break; } useB(); }
function LoopContinues() { while (a) { useA(); if (b) continue; useB(); if (c) continue; go(); } useC(); }
function LoopContinuesAll() { for (const x of list) { if (a) { useA(); continue; } useB(); continue; } useC(); }
function LoopBoth() { for (const x of list) { if (a) continue; if (b) break; if (c) return; useA(); } useB(); }
function Endless() { useA(); while (true) { useB(); } }
function EndlessReturns() { while (true) { if (a) return useA(); useB(); } }
function EndlessBreaks() { while (true) { useA(); if (a) break; } useB(); }
function Nested() { for (const x of list) { for (const y of list) { useA(); } useB(); } useC(); }
function NestedBreaks() { for (const x of list) { while (a) { if (b) break; useA(); } useB(); if (c) break; } useC(); }
function After() { if (a) { while (b) go(); } useA(); for (const x of list) go(); useB(); }
// `switch`.
function Switch() { switch (n) { case 1: useA(); break; case 2: useB(); break; default: useC(); } useD(); }
function Falls() { switch (n) { case 1: useA(); case 2: useB(); default: useC(); } useD(); }
function FallsOpen() { switch (n) { case 1: useA(); case 2: useB(); } useD(); }
function SwitchReturns() { switch (n) { case 1: return useA(); case 2: useB(); break; } useC(); }
function SwitchReturnsAll() { switch (n) { case 1: return useA(); default: return useB(); } }
function DefaultFirst() { switch (n) { default: useA(); case 1: useB(); break; case 2: useC(); } useD(); }
function DefaultOnly() { switch (useA() ? 1 : 2) { default: useB(); } useC(); }
function SwitchAsks() { switch (true) { case useA(): go(); break; case useB(): go(); } useC(); }
function SwitchInLoop() { for (const x of list) { switch (x) { case 1: useD(); case 2: break; default: useA(); } useB(); } useC(); }
function SwitchContinues() { for (const x of list) { switch (x) { case 1: useA(); continue; case 2: go(); } useB(); } useC(); }
// `try`.
function Try() { try { useA(); } catch { go(); } useB(); }
function TryLater() { try { go(); useA(); useB(); } catch { useC(); } useD(); }
function TryReturns() { try { useA(); return; } catch { useB(); } useC(); }
function CatchReturns() { try { useA(); go(); } catch { return useB(); } useC(); }
function CatchThrows() { try { useA(); go(); } catch (e) { useB(); throw e; } useC(); }
function TryThrows() { try { if (a) throw 1; useA(); } catch { useB(); } useC(); }
function Finally() { try { useA(); go(); } finally { useB(); } useC(); }
function FinallyReturns() { try { if (a) return; useA(); } finally { useB(); } useC(); }
function FinallyLeaves() { try { useA(); } finally { return; } }
function FinallyThrows() { try { useA(); go(); } finally { if (a) throw 1; useB(); } useC(); }
function All() { try { useA(); go(); } catch { useB(); return; } finally { useC(); } useD(); }
function TryInLoop() { for (const x of list) { try { useA(); } catch { continue; } finally { useB(); } useC(); } useD(); }
// `throw`.
function Throws() { useA(); throw 1; }
function ThrowsAll() { if (a) { useA(); throw 1; } else { useB(); throw 2; } }
function ThrowsEarly() { if (a) throw 1; useA(); if (b) { useB(); throw 2; } useC(); }
function ThrowsOrReturns() { useA(); if (a) throw 1; if (b) return; useB(); }
function ThrowsInLoop() { for (const x of list) { if (a) throw 1; useA(); } useB(); }
const Short = () => useA();
const ShortIf = () => a ? useA() : useB();
