class Kept { static readonly size = 1; constructor(readonly held: number) {} }
// ---
const k = { ...new Kept(2) }; k.held = 3; print(k);
const k = { ...new Kept(2) } as const; k.held = 3; print(k);
const k = new Kept(2); k.held = 3; print(k);
Kept.size = 1;
const k = { ...Kept }; k.size = 1; print(k);
const k = { ...Kept }; k.size = 2; print(k);
