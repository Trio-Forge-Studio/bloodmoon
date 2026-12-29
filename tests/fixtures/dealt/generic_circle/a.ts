// Two generic interfaces that name each other. Which overload it is hangs on whether Group is asked first.
// known: how an argument counts is noted while it is still being found out
export interface Node<T> { value: T; group: Group<T> }
export interface Group<T> { parent: Node<T[]> }
declare const node: Node<"ok">;
export const wider: Node<string> = node;
