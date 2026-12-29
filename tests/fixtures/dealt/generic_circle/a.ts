// Two generic interfaces that name each other. Which overload it is does not hang on whether Group is asked first.
export interface Node<T> { value: T; group: Group<T> }
export interface Group<T> { parent: Node<T[]> }
declare const node: Node<"ok">;
export const wider: Node<string> = node;
