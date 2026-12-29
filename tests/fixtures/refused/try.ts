declare function use(x: unknown): void;
// ---
{ try { use(1); } catch (e: any) {} }
{ try { use(1); } catch (e: any) { use(1); } }
{ try { use(1); } catch (e: any) { use(e); } }
{ try { use(1); } catch (e: any) { const s: string = e; } }
{ try { use(1); } catch (e: any) { throw e; } }
{ try { use(1); } catch ({ message }: any) { use(1); } }
{ try { use(1); } catch ({ message }: any) { use(message); } }
{ try { use(1); } catch ({ message: m }: any) { const s: string = m; } }
{ try { use(1); } catch ({}: any) {} }
{ try { use(1); } catch ({ a: { b } }: any) {} }
{ try { use(1); } catch ({ message = "a" }: any) { use(1); } }
{ try { use(1); } catch ({ ...rest }: any) { use(1); } }
{ try { use(1); } catch (end) {} } // missed: roblox-ts crashes, and here it goes by another name
{ try { use(1); } catch (error) {} }
{ try { use(1); } catch (TS) {} }
{ try { use(1); } catch ({ message: self }: any) {} } // differs: `self` goes by another name in Luau
{ try { use(1); } catch (e) { throw e; } }
{ try { var x = 1; } catch {} }
