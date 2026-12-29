// A bound that is an empty mapped type: a value of T can be 0.
export type Options = Omit<{ id: number }, "id">;
export function keep(options: Options) { return options; }
