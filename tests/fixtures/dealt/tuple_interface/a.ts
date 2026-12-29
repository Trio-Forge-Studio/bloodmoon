// An interface that extends a tuple of Luau: a call of read() gives two values.
export interface E extends LuaTuple<[number,string]> {}
export function read(): E { return $tuple(1, "x"); }
