// rules: no-useless-catch
declare function use(...args: Array<unknown>): number;

try { use(1); } catch (e) { throw e; }
try { use(1); } catch (e) { throw e; } finally { use(2); }
try { use(1); } catch (e) { throw (e); }
try { use(1); } catch (e) { throw e; use(2); }
try { use(1); } catch (e) { use(2); throw e; }
try { use(1); } catch (e) { throw "x"; }
try { use(1); } catch (e) { throw e as string; }
try { use(1); } catch (e) { { throw e; } }
try { use(1); } catch (e: unknown) { throw e; }
try { use(1); } catch { throw "e"; }
try { use(1); } catch (e) {}
try { use(1); } finally { use(2); }
try { try { use(1); } catch (f) { throw f; } } catch (e) { throw e; }
try { use(1); } catch ({ message }) { throw message; }
